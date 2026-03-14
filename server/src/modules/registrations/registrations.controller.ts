import { Request, Response } from 'express';
import prisma from '../../prisma.js';

export const createRegistration = async (req: Request, res: Response) => {
    try {
        const { eventId, name, phone, email, guardianName, depositCode, paymentProofUrl } = req.body;

        // Verify event exists and is excursion
        const event = await prisma.event.findUnique({ where: { id: eventId } });
        if (!event || event.type !== 'excursion') {
            return res.status(400).json({ message: 'Evento inválido para inscrição' });
        }

        const registration = await prisma.eventRegistration.create({
            data: {
                eventId,
                name,
                phone,
                email,
                guardianName,
                depositCode,
                paymentProofUrl,
                status: 'pending'
            }
        });

        res.status(201).json(registration);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao realizar inscrição', error });
    }
};

export const getRegistrationsByEvent = async (req: Request, res: Response) => {
    try {
        const { eventId } = req.params;
        const registrations = await prisma.eventRegistration.findMany({
            where: { eventId },
            orderBy: { createdAt: 'desc' }
        });
        res.json(registrations);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar inscrições', error });
    }
};

export const updateRegistrationStatus = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { status } = req.body; // approved, rejected, pending

        const updated = await prisma.eventRegistration.update({
            where: { id },
            data: { status }
        });

        res.json(updated);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao atualizar status da inscrição', error });
    }
};

export const deleteRegistration = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        await prisma.eventRegistration.delete({ where: { id } });
        res.json({ message: 'Inscrição removida' });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao remover inscrição', error });
    }
};
