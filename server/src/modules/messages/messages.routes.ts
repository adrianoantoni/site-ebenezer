
import { Router } from 'express';
import { getMessages, createMessage, markAsRead, deleteMessage } from './messages.controller.js';
import { authenticateToken } from '../../middleware/auth.middleware.js';

const router = Router();

router.get('/', authenticateToken, getMessages);
router.post('/', createMessage); // Public contact form
router.put('/:id/read', authenticateToken, markAsRead);
router.delete('/:id', authenticateToken, deleteMessage);

export default router;
