
import { Request, Response } from 'express';
import prisma from '../../prisma.js';

export const getComments = async (req: Request, res: Response) => {
    try {
        const { postId } = req.query;
        const where: any = postId ? { postId: String(postId) } : {};
        // Fetch all comments flat to allow frontend to build the tree (handling infinite depth)
        const comments = await prisma.comment.findMany({
            where,
            orderBy: { date: 'asc' } // Changed to 'date' to match schema field name (was createdAt in prev code, but seed uses 'date')
        });
        res.json(comments);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar comentários', error });
    }
};

export const createComment = async (req: Request, res: Response) => {
    try {
        const { postId, author, content, parentId } = req.body;
        const comment = await prisma.comment.create({
            data: {
                postId,
                author,
                content,
                parentId: parentId || null,
                date: new Date().toISOString()
            }
        });
        res.status(201).json(comment);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao criar comentário', error });
    }
};

export const deleteComment = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        await prisma.comment.delete({ where: { id } });
        res.json({ message: 'Comentário removido' });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao remover comentário', error });
    }
};

export const toggleReaction = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { type } = req.body; // 'like' or 'love'

        // Find comment to ensure existence
        const comment = await prisma.comment.findUnique({ where: { id } });
        if (!comment) return res.status(404).json({ message: 'Comentário não encontrado' });

        // Since we don't track per-user reactions in this simple schema, we just increment.
        // A more advanced implementation would require a CommentReaction table.
        const data: any = {};
        if (type === 'like') {
            data.likes = { increment: 1 };
        } else if (type === 'love') {
            data.loves = { increment: 1 };
        }

        const updated = await prisma.comment.update({
            where: { id },
            data
        });

        res.json(updated);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao reagir ao comentário', error });
    }
};

export const listCommetns = async (req: Request, res: Response) => {
    try {
        const comments = await prisma.comment.findMany({
            orderBy: { createdAt: 'desc' }
        });
        res.json(comments);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar comentários', error });
    }
}
