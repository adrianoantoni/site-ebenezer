import { Request, Response } from 'express';
import prisma from '../../prisma.js';

export const incrementVisit = async (req: Request, res: Response) => {
    try {
        const today = new Date().toISOString().split('T')[0];
        const visit = await prisma.dailyVisit.upsert({
            where: { date: today },
            update: { count: { increment: 1 } },
            create: { date: today, count: 1 }
        });
        res.json(visit);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao registrar visita', error });
    }
};

export const getStats = async (req: Request, res: Response) => {
    try {
        const today = new Date();
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(today.getDate() - 30);

        const dailyVisits = await prisma.dailyVisit.findMany({
            where: {
                createdAt: { gte: thirtyDaysAgo }
            },
            orderBy: { date: 'asc' }, // Order by asc for charts
            take: 30
        });

        // Fetch User Growth (Last 30 days)
        const recentUsers = await prisma.user.findMany({
            where: { createdAt: { gte: thirtyDaysAgo } },
            select: { createdAt: true }
        });

        // Fetch Registration Growth (Last 30 days)
        const recentRegistrations = await prisma.eventRegistration.findMany({
            where: { createdAt: { gte: thirtyDaysAgo } },
            select: { createdAt: true }
        });

        // Helper to group by date
        const groupByDate = (items: { createdAt: Date }[]) => {
            const groups: Record<string, number> = {};
            items.forEach(item => {
                const date = item.createdAt.toISOString().split('T')[0];
                groups[date] = (groups[date] || 0) + 1;
            });
            return groups;
        };

        const userGrowth = groupByDate(recentUsers);
        const registrationGrowth = groupByDate(recentRegistrations);

        // Merge all dates from visits, users, and registrations to have a unified timeline if needed
        // For now, sending separate arrays or letting frontend handle it.
        // Let's send structured arrays for Recharts: [{ date: '...', count: 1 }]

        const formatForChart = (groups: Record<string, number>) => {
            return Object.keys(groups).map(date => ({ date, count: groups[date] })).sort((a, b) => a.date.localeCompare(b.date));
        };

        const totalUsers = await prisma.user.count();
        const totalEvents = await prisma.event.count();
        const totalRegistrations = await prisma.eventRegistration.count();
        const totalPosts = await prisma.post.count();

        res.json({
            dailyVisits, // Already has date/count
            userGrowth: formatForChart(userGrowth),
            registrationGrowth: formatForChart(registrationGrowth),
            totals: {
                users: totalUsers,
                events: totalEvents,
                registrations: totalRegistrations,
                posts: totalPosts
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar estatísticas', error });
    }
};
