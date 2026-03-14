import prisma from './src/prisma.js';

async function checkRegistrations() {
    try {
        const registrations = await prisma.eventRegistration.findMany({
            include: {
                event: true
            }
        });
        console.log(`Encontradas ${registrations.length} inscrições.`);
        console.log(JSON.stringify(registrations, null, 2));
    } catch (error) {
        console.error('Erro ao buscar inscrições:', error);
    } finally {
        await prisma.$disconnect();
    }
}

checkRegistrations();
