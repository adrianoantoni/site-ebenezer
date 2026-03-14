
import { Request, Response } from 'express';
import prisma from '../../prisma.js';

export const getMessages = async (req: Request, res: Response) => {
    try {
        const messages = await prisma.contactMessage.findMany({
            orderBy: { createdAt: 'desc' }
        });
        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar mensagens', error });
    }
};

export const createMessage = async (req: Request, res: Response) => {
    try {
        const { name, email, message } = req.body;
        const newMessage = await prisma.contactMessage.create({
            data: {
                name,
                email,
                message,
                date: new Date().toISOString()
            }
        });
        res.status(201).json(newMessage);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao enviar mensagem', error });
    }
};

export const markAsRead = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const updated = await prisma.contactMessage.update({
            where: { id },
            data: { read: true }
        });
        res.json(updated);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao atualizar mensagem', error });
    }
};

export const deleteMessage = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        await prisma.contactMessage.delete({ where: { id } });
        res.json({ message: 'Mensagem removida' });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao remover mensagem', error });
    }
};
