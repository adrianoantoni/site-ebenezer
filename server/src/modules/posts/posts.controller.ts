import { Request, Response } from 'express';
import prisma from '../../prisma.js';

export const getPosts = async (req: Request, res: Response) => {
    try {
        const posts = await prisma.post.findMany({ orderBy: { createdAt: 'desc' } });
        res.json(posts);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar publicações', error });
    }
};

export const createPost = async (req: Request, res: Response) => {
    try {
        const post = await prisma.post.create({ data: req.body });
        res.status(201).json(post);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao criar publicação', error });
    }
};

export const toggleReaction = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { type } = req.body; // 'like' or 'love'

        // Simple increment logic. In a real app with User-Post relation, we'd toggle.
        // For this schema, we just increment.
        const updateData = type === 'love' ? { loves: { increment: 1 } } : { likes: { increment: 1 } };

        const post = await prisma.post.update({
            where: { id },
            data: updateData
        });
        res.json(post);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao reagir', error });
    }
};


export const updatePost = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const post = await prisma.post.update({ where: { id }, data: req.body });
        res.json(post);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao atualizar publicação', error });
    }
};

export const deletePost = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        await prisma.post.delete({ where: { id } });
        res.json({ message: 'Publicação removida' });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao remover publicação', error });
    }
};
