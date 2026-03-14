import { Router } from 'express';
import { getNotifications, getActiveNotifications, createNotification, updateNotification, deleteNotification } from './notifications.controller.js';
import { authenticateToken } from '../../middleware/auth.middleware.js';

const router = Router();

router.get('/', authenticateToken, getNotifications);
router.get('/active', getActiveNotifications);
router.post('/', authenticateToken, createNotification);
router.patch('/:id', authenticateToken, updateNotification);
router.delete('/:id', authenticateToken, deleteNotification);

export default router;
