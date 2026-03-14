import { Router } from 'express';
import { getAlbums, createAlbum, updateAlbum, deleteAlbum } from './gallery.controller.js';
import { authenticateToken } from '../../middleware/auth.middleware.js';

const router = Router();

router.get('/', getAlbums);
router.post('/', authenticateToken, createAlbum);
router.put('/:id', authenticateToken, updateAlbum);
router.delete('/:id', authenticateToken, deleteAlbum);

export default router;
