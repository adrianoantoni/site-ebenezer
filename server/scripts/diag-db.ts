import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function check() {
    try {
        console.log('Testing DB connection...');
        await prisma.$connect();
        console.log('✅ DB Connected');

        console.log('Checking ContactMessage table...');
        const messages = await prisma.contactMessage.findMany({ take: 1 });
        console.log('✅ ContactMessage table accessible. Found:', messages.length);

        console.log('Checking Leaders table...');
        const leaders = await prisma.leader.findMany({ take: 1 });
        console.log('✅ Leader table accessible. Found:', leaders.length);

    } catch (error) {
        console.error('❌ DB Error:', error);
    } finally {
        await prisma.$disconnect();
    }
}

check();
