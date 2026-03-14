import { Request, Response } from 'express';
import prisma from '../../prisma.js';

export const getAlbums = async (req: Request, res: Response) => {
    try {
        const albums = await prisma.galleryAlbum.findMany({
            include: { images: true },
            orderBy: { createdAt: 'desc' }
        });
        res.json(albums);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar álbuns', error });
    }
};

export const createAlbum = async (req: Request, res: Response) => {
    try {
        const { title, description, images } = req.body;
        const album = await prisma.galleryAlbum.create({
            data: {
                title,
                description,
                images: {
                    create: images ? images.map((img: any) => ({
                        imageUrl: img.imageUrl,
                        type: img.type || 'image'
                    })) : []
                }
            },
            include: { images: true }
        });
        res.status(201).json(album);
    } catch (error: any) {
        res.status(500).json({ message: 'Erro ao criar álbum', error: error.message });
    }
};

export const updateAlbum = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { title, description, images } = req.body;

        // If images are provided, we replace the existing ones
        if (images) {
            await prisma.galleryImage.deleteMany({ where: { albumId: id } });
        }

        const album = await prisma.galleryAlbum.update({
            where: { id },
            data: {
                title,
                description,
                images: images ? {
                    create: images.map((img: any) => ({
                        imageUrl: img.imageUrl,
                        type: img.type || 'image'
                    }))
                } : undefined
            },
            include: { images: true }
        });
        res.json(album);
    } catch (error: any) {
        res.status(500).json({ message: 'Erro ao atualizar álbum', error: error.message });
    }
};

export const deleteAlbum = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        await prisma.galleryAlbum.delete({ where: { id } });
        res.json({ message: 'Álbum removido' });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao remover álbum', error });
    }
};
