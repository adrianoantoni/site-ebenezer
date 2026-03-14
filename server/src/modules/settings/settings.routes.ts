import { Router } from 'express';
import { getSettings, updateSettings } from './settings.controller.js';
// We might want admin protection middleware here for updates
// import { authenticateToken, authorizeRole } from '../../middleware/auth.middleware.js';

const router = Router();

router.get('/', getSettings);
router.put('/', updateSettings); // Add auth middleware later, or now if available

export default router;
