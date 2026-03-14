import { Router } from 'express';
import { createRegistration, getRegistrationsByEvent, updateRegistrationStatus, deleteRegistration } from './registrations.controller.js';
import { authenticateToken } from '../../middleware/auth.middleware.js';

const router = Router();

router.post('/', createRegistration); // Public registration
router.get('/event/:eventId', authenticateToken, getRegistrationsByEvent);
router.patch('/:id/status', authenticateToken, updateRegistrationStatus);
router.delete('/:id', authenticateToken, deleteRegistration);

export default router;
