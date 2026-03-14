import { Request, Response } from 'express';
import prisma from '../../prisma.js';

export const getMinistries = async (req: Request, res: Response) => {
    try {
        const ministries = await prisma.ministry.findMany();
        res.json(ministries);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar ministérios', error });
    }
};

export const createMinistry = async (req: Request, res: Response) => {
    try {
        const ministry = await prisma.ministry.create({ data: req.body });
        res.status(201).json(ministry);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao criar ministério', error });
    }
};

export const updateMinistry = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const ministry = await prisma.ministry.update({ where: { id }, data: req.body });
        res.json(ministry);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao atualizar ministério', error });
    }
};

export const deleteMinistry = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        await prisma.ministry.delete({ where: { id } });
        res.json({ message: 'Ministério removido' });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao remover ministério', error });
    }
};
