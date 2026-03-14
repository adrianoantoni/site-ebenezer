import { Request, Response } from 'express';
import prisma from '../../prisma.js';
import * as util from 'util';

export const getLeaders = async (req: Request, res: Response) => {
    try {
        const leaders = await prisma.leader.findMany();
        res.json(leaders);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar líderes', error });
    }
};

export const createLeader = async (req: Request, res: Response) => {
    try {
        const { name, role, type, priority, imageUrl, bio } = req.body;

        const data: any = {
            name,
            role,
            type: type || 'pastor',
            imageUrl: imageUrl || '',
            bio: bio || ''
        };

        if (priority !== undefined) {
            const parsedPriority = parseInt(priority);
            if (!isNaN(parsedPriority)) {
                data.priority = parsedPriority;
            }
        }

        console.log('Creating leader with data:', data);

        const leader = await prisma.leader.create({
            data
        });
        res.status(201).json(leader);
    } catch (error: any) {
        console.error('Error creating leader:', error);
        res.status(500).json({
            message: 'Erro ao criar líder',
            error: error.message || String(error)
        });
    }
};

export const updateLeader = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        // Explicitly extract allowed fields to prevent "Unknown argument" errors from Prisma
        const { name, role, type, priority, imageUrl, bio } = req.body;

        const data: any = {};
        if (name !== undefined) data.name = name;
        if (role !== undefined) data.role = role;
        if (type !== undefined) data.type = type;
        if (imageUrl !== undefined) data.imageUrl = imageUrl;
        if (bio !== undefined) data.bio = bio;

        // Ensure priority is a valid number if present
        if (priority !== undefined) {
            const parsedPriority = parseInt(priority);
            if (!isNaN(parsedPriority)) {
                data.priority = parsedPriority;
            }
        }

        console.log('Updating leader:', id, 'with allowed data:', data);

        const leader = await prisma.leader.update({
            where: { id },
            data
        });
        res.json(leader);
    } catch (error: any) {
        console.error('Error updating leader (FULL):', util.inspect(error, { showHidden: false, depth: null, colors: true }));
        res.status(500).json({
            message: 'Erro ao atualizar líder',
            error: error.message || String(error)
        });
    }
};

export const deleteLeader = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        await prisma.leader.delete({ where: { id } });
        res.json({ message: 'Líder removido' });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao remover líder', error });
    }
};
