import { Request, Response } from 'express';
import prisma from '../../prisma.js';
import { Prisma } from '@prisma/client';

export const getEvents = async (req: Request, res: Response) => {
    try {
        const events = await prisma.event.findMany({
            include: {
                registrations: true
            },
            orderBy: { date: 'desc' }
        } as any);
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar eventos', error });
    }
};

export const createEvent = async (req: Request, res: Response) => {
    try {
        const event = await prisma.event.create({ data: req.body });
        res.status(201).json(event);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao criar evento', error });
    }
};

export const toggleReaction = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { type } = req.body;
        const updateData = type === 'love' ? { loves: { increment: 1 } } : { likes: { increment: 1 } };

        const event = await prisma.event.update({
            where: { id },
            data: updateData
        });
        res.json(event);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao reagir', error });
    }
};

export const updateEvent = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const event = await prisma.event.update({ where: { id }, data: req.body });
        res.json(event);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao atualizar evento', error });
    }
};

export const deleteEvent = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        await prisma.event.delete({ where: { id } });
        res.json({ message: 'Evento removido' });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao remover evento', error });
    }
};
