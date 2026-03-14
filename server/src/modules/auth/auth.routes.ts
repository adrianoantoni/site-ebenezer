import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { login, register, forgotPassword, resetPassword } from './auth.controller.js';

const router = Router();

// Stricter limiter for auth routes (brute-force protection)
const authLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    max: 3, // 3 attempts per minute
    message: { message: 'Muitas tentativas de login. Tente novamente em 1 minuto.' }
});

router.post('/login', authLimiter, login);
router.post('/register', register); // Register might not need strict limit in dev, but good for prod
router.post('/forgot-password', authLimiter, forgotPassword);
router.post('/reset-password', resetPassword);

export default router;
