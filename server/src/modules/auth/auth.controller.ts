import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import prisma from '../../prisma.js';
import { sendEmail } from '../../services/email.service.js';
import { sendSMS } from '../../services/sms.service.js';

export const login = async (req: Request, res: Response) => {
    try {
        const JWT_SECRET = process.env.JWT_SECRET;
        if (!JWT_SECRET) throw new Error('JWT_SECRET not defined');

        const { email, password } = req.body;
        const user = await prisma.user.findUnique({ where: { email } });

        if (!user) {
            return res.status(401).json({ message: 'Credenciais inválidas' });
        }

        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            return res.status(401).json({ message: 'Credenciais inválidas' });
        }

        const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1d' });

        res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao realizar login', error });
    }
};

export const register = async (req: Request, res: Response) => {
    try {
        const { name, email, password, role } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                role: role || 'user'
            }
        });

        res.status(201).json({ message: 'Usuário criado com sucesso', user: { id: user.id, email: user.email } });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao criar usuário', error });
    }
};

export const forgotPassword = async (req: Request, res: Response) => {
    try {
        const { identifier } = req.body; // email or phone

        let user;
        let isEmail = true;

        if (!identifier) {
            return res.status(400).json({ message: 'Email ou telefone é obrigatório' });
        }

        if (identifier.includes('@')) {
            user = await prisma.user.findUnique({ where: { email: identifier } });
        } else {
            isEmail = false;
            // Remove non-numeric chars for phone search if needed, but assuming exact match for now
            // Or ideally store normalized phones.
            user = await prisma.user.findFirst({ where: { phone: identifier } });
        }

        if (!user) {
            return res.status(404).json({ message: 'Usuário não encontrado' });
        }

        // Generate 6-digit code
        const resetToken = Math.floor(100000 + Math.random() * 900000).toString();
        const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 hour

        await prisma.user.update({
            where: { id: user.id },
            data: {
                resetToken,
                resetTokenExpiry
            }
        });

        // Send recovery message
        if (isEmail) {
            const message = `
                <div style="font-family: Arial, sans-serif; color: #333;">
                    <h1 style="color: #2563eb;">Recuperação de Senha</h1>
                    <p>Você solicitou a redefinição de sua senha.</p>
                    <p>Seu código de verificação é:</p>
                    <div style="background-color: #f1f5f9; padding: 20px; font-size: 32px; font-weight: bold; letter-spacing: 5px; text-align: center; border-radius: 8px; margin: 20px 0;">
                        ${resetToken}
                    </div>
                    <p>Este código expira em 1 hora.</p>
                    <p>Se você não solicitou isso, ignore este email.</p>
                </div>
            `;
            await sendEmail(user.email, 'Código de Recuperação - Ecclesia', message);
        } else {
            const message = `Ecclesia: Seu código de recuperação é: ${resetToken}. Válido por 1 hora.`;
            if (user.phone) {
                await sendSMS(user.phone, message);
            } else {
                return res.status(400).json({ message: 'Usuário não possui telefone cadastrado' });
            }
        }

        res.json({ message: 'Código de recuperação enviado com sucesso' });
    } catch (error) {
        console.error('Forgot password error:', error);
        res.status(500).json({ message: 'Erro ao processar solicitação', error });
    }
};

export const resetPassword = async (req: Request, res: Response) => {
    try {
        const { token, newPassword } = req.body;

        const user = await prisma.user.findFirst({
            where: {
                resetToken: token,
                resetTokenExpiry: {
                    gt: new Date()
                }
            }
        });

        if (!user) {
            return res.status(400).json({ message: 'Token inválido ou expirado' });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        await prisma.user.update({
            where: { id: user.id },
            data: {
                password: hashedPassword,
                resetToken: null,
                resetTokenExpiry: null
            }
        });

        res.json({ message: 'Senha redefinida com sucesso' });
    } catch (error) {
        console.error('Reset password error:', error);
        res.status(500).json({ message: 'Erro ao redefinir senha', error });
    }
};
