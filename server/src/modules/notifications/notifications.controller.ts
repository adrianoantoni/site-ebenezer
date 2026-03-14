import { Request, Response } from 'express';
import prisma from '../../prisma.js';

export const getNotifications = async (req: Request, res: Response) => {
    try {
        const notifications = await prisma.globalNotification.findMany({
            orderBy: { createdAt: 'desc' }
        });
        res.json(notifications);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar notificações', error });
    }
};

export const getActiveNotifications = async (req: Request, res: Response) => {
    try {
        const notifications = await prisma.globalNotification.findMany({
            where: { active: true },
            orderBy: { createdAt: 'desc' }
        });
        res.json(notifications);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar notificações ativas', error });
    }
};

export const createNotification = async (req: Request, res: Response) => {
    try {
        const notification = await prisma.globalNotification.create({
            data: req.body
        });
        res.status(201).json(notification);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao criar notificação', error });
    }
};

export const updateNotification = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const notification = await prisma.globalNotification.update({
            where: { id },
            data: req.body
        });
        res.json(notification);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao atualizar notificação', error });
    }
};

export const deleteNotification = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        await prisma.globalNotification.delete({ where: { id } });
        res.json({ message: 'Notificação removida' });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao remover notificação', error });
    }
};
