import dotenv from 'dotenv';
import { resolve } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Get the directory name of the current module
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load .env from project root (two levels up from server/src)
dotenv.config({ path: resolve(__dirname, '../../.env') });

// DEBUG: Verify SMTP credentials are loaded
console.log('🔧 [DEBUG] Environment Variables Loaded:');
if (!process.env.JWT_SECRET) {
    console.error('❌ FATAL Error: JWT_SECRET is not defined in .env');
    process.exit(1);
}
console.log('  SMTP_HOST:', process.env.SMTP_HOST || '❌ NOT SET');
console.log('  SMTP_PORT:', process.env.SMTP_PORT || '❌ NOT SET');
console.log('  SMTP_USER:', process.env.SMTP_USER || '❌ NOT SET');
console.log('  SMTP_PASS:', process.env.SMTP_PASS ? '✅ SET' : '❌ NOT SET');

// Restart trigger
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import authRoutes from './modules/auth/auth.routes.js';
import userRoutes from './modules/users/users.routes.js';
import postRoutes from './modules/posts/posts.routes.js';
import eventRoutes from './modules/events/events.routes.js';
import ministryRoutes from './modules/ministries/ministries.routes.js';
import commentRoutes from './modules/comments/comments.routes.js';
import leaderRoutes from './modules/leaders/leaders.routes.js';
import messageRoutes from './modules/messages/messages.routes.js';
import registrationRoutes from './modules/registrations/registrations.routes.js';
import statsRoutes from './modules/stats/stats.routes.js';
import notificationRoutes from './modules/notifications/notifications.routes.js';
import settingsRoutes from './modules/settings/settings.routes.js';
import galleryRoutes from './modules/gallery/gallery.routes.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Security: Helmet (Headers)
app.use(helmet({
    crossOriginResourcePolicy: false, // Allow loading images from different origins
}));

// Security: CORS (Restrict Origins)
const allowedOrigins = [
    'http://localhost:5173', 
    'http://127.0.0.1:5173', 
    'https://site-ebenezer.vercel.app',
    'https://ecclesia-modern-church.vercel.app'
];
app.use(cors({
    origin: (origin, callback) => {
        if (!origin) return callback(null, true);
        // Check regex for any vercel preview deployments if needed, or exact match
        if (allowedOrigins.includes(origin) || origin.endsWith('.vercel.app')) {
            return callback(null, true);
        }
        const msg = 'The CORS policy for this site does not allow access from the specified Origin.';
        return callback(new Error(msg), false);
    },
    credentials: true,
}));

// Security: Rate Limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: { message: 'Muitas requisições deste IP, tente novamente em 15 minutos.' }
});
app.use(limiter);

app.use(express.json({ limit: '10mb' })); // Reduced limit as per audit
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/ministries', ministryRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/leaders', leaderRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/registrations', registrationRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/gallery', galleryRoutes);

// Basic Health Check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date() });
});

app.use((req, res) => {
    console.log(`404 Hit: ${req.method} ${req.originalUrl}`);
    res.status(404).json({ message: 'Route not found', path: req.originalUrl });
});

if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
}

export default app;
