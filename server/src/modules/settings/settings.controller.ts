import { Request, Response } from 'express';
import prisma from '../../prisma.js';

// Default settings if database is empty
const DEFAULT_SETTINGS = {
    name: 'Ecclesia',
    email: 'contato@ecclesia.com',
    phone: '(00) 0000-0000',
    address: 'Seu endereço aqui',
    logoUrl: '',
    heroImageUrl: '',
    history: '',
    mission: '',
    vision: '',
    subtitle: 'Igreja Cristã',
    adminSuffix: 'ADMIN'
};

export const getSettings = async (req: Request, res: Response) => {
    try {
        // Fetch settings (singleton)
        let settings = await prisma.siteSettings.findFirst();

        // Fetch service times
        const serviceTimes = await prisma.serviceTime.findMany({
            orderBy: { createdAt: 'asc' } // or whatever order preference
        });

        // Fetch leaders (pastors/members)
        // Note: The frontend expects 'leaders' in SiteSettings.
        // We need to fetch from Leader model.
        const leaders = await prisma.leader.findMany({
            orderBy: { priority: 'asc' }
        });

        if (!settings) {
            // Return defaults structure if not found (or optionally create it)
            return res.json({
                ...DEFAULT_SETTINGS,
                serviceTimes: [
                    { id: 'legacy-1', day: 'Domingo', time: '09:00', description: 'Culto Matutino' },
                    { id: 'legacy-2', day: 'Domingo', time: '19:00', description: 'Culto de Celebração' },
                    { id: 'legacy-3', day: 'Quarta-feira', time: '20:00', description: 'Estudo Bíblico' }
                ],
                leaders: []
            });
        }

        res.json({
            ...settings,
            serviceTimes,
            leaders
        });
    } catch (error) {
        console.error('Error fetching settings:', error);
        res.status(500).json({ message: 'Error fetching settings' });
    }
};

export const updateSettings = async (req: Request, res: Response) => {
    try {
        const { serviceTimes, leaders, ...settingsData } = req.body;

        // Perform updates in a transaction to ensure consistency
        await prisma.$transaction(async (tx) => {
            // 1. Update Site Settings (Upsert ensures we have one record)
            const existing = await tx.siteSettings.findFirst();

            if (existing) {
                await tx.siteSettings.update({
                    where: { id: existing.id },
                    data: {
                        name: settingsData.name,
                        email: settingsData.email,
                        phone: settingsData.phone,
                        address: settingsData.address,
                        logoUrl: settingsData.logoUrl,
                        heroImageUrl: settingsData.heroImageUrl,
                        history: settingsData.history,
                        mission: settingsData.mission,
                        vision: settingsData.vision,
                        subtitle: settingsData.subtitle,
                        adminSuffix: settingsData.adminSuffix,
                    }
                });
            } else {
                await tx.siteSettings.create({
                    data: {
                        name: settingsData.name || DEFAULT_SETTINGS.name,
                        email: settingsData.email || DEFAULT_SETTINGS.email,
                        phone: settingsData.phone || DEFAULT_SETTINGS.phone,
                        address: settingsData.address || DEFAULT_SETTINGS.address,
                        logoUrl: settingsData.logoUrl || '',
                        heroImageUrl: settingsData.heroImageUrl || '',
                        history: settingsData.history || '',
                        mission: settingsData.mission || '',
                        vision: settingsData.vision || '',
                        subtitle: settingsData.subtitle || DEFAULT_SETTINGS.subtitle,
                        adminSuffix: settingsData.adminSuffix || DEFAULT_SETTINGS.adminSuffix,
                    }
                });
            }

            // 2. Update Service Times
            // Strategy: Delete all and recreate. 
            // Simple and effective for small lists like this.
            if (Array.isArray(serviceTimes)) {
                await tx.serviceTime.deleteMany();
                if (serviceTimes.length > 0) {
                    await tx.serviceTime.createMany({
                        data: serviceTimes.map((st: any) => ({
                            day: st.day,
                            time: st.time,
                            description: st.description
                        }))
                    });
                }
            }

            // 3. Leaders might be handled separately or here.
            // The frontend 'updateSiteSettings' sends everything.
            // CAUTION: The Leaders management in Admin usually has its own CRUD (AdminLeaders).
            // However, useApp().updateSiteSettings might payload EVERYTHING.
            // Let's check if the frontend actually sends 'leaders' here.
            // AdminSettings.tsx uses formData state which includes siteSettings.
            // siteSettings includes leaders.
            // If we blindly replace leaders here, we might lose specifics if not careful.
            // But usually, AdminSettings.tsx ONLY edits: info, scheduled service times.
            // AdminLeaders.tsx edits leaders.
            // We should arguably IGNORE leaders here to avoid overwriting them with potentially stale data 
            // if AdminSettings doesn't manage them actively (it doesn't have UI for it).
            // Looking at AdminSettings.tsx, it DOES NOT seem to have UI for Leaders.
            // So we should SKIP updating leaders here to be safe.
        });

        res.json({ message: 'Settings updated successfully' });
    } catch (error) {
        console.error('Error updating settings:', error);
        res.status(500).json({ message: 'Error updating settings' });
    }
};
