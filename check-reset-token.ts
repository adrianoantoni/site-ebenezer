import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function checkResetToken() {
    try {
        const user = await prisma.user.findUnique({
            where: { email: 'adrianonzuzinzuzi@gmail.com' },
            select: {
                id: true,
                name: true,
                email: true,
                resetToken: true,
                resetTokenExpiry: true
            }
        });

        if (!user) {
            console.log('❌ User not found');
            return;
        }

        console.log('✅ User found:');
        console.log('  Name:', user.name);
        console.log('  Email:', user.email);
        console.log('  Reset Token:', user.resetToken || 'NOT SET');
        console.log('  Token Expiry:', user.resetTokenExpiry || 'NOT SET');

        if (user.resetToken && user.resetTokenExpiry) {
            const now = new Date();
            const isExpired = now > user.resetTokenExpiry;
            console.log('  Token Status:', isExpired ? '❌ EXPIRED' : '✅ VALID');
            console.log('  Current Time:', now.toISOString());
        }
    } catch (error) {
        console.error('Error:', error);
    } finally {
        await prisma.$disconnect();
    }
}

checkResetToken();
