import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Iniciando seed para teste de excursão...');

    // 1. Criar um evento do tipo excursão
    const excursion = await prisma.event.create({
        data: {
            title: 'Excursão de Retiro Espiritual 2026',
            description: 'Um final de semana de profunda reflexão, oração e comunhão nas montanhas. O valor inclui transporte, hospedagem e alimentação completa. Não perca esta oportunidade de renovar suas forças espirituais.',
            date: '2026-06-15',
            time: '07:00',
            location: 'Serra da Mantiqueira - Ponto de Encontro: Templo Central',
            imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2070',
            type: 'excursion',
            maxCapacity: 45,
            likes: 15,
            loves: 8,
        },
    });

    console.log(`✅ Evento criado: ${excursion.title} (${excursion.id})`);

    // 2. Criar 5 inscritos de teste
    const testParticipants = [
        {
            name: 'Carlos Oliveira',
            phone: '(11) 98765-4321',
            email: 'carlos@email.com',
            depositCode: 'DEP-1001-XYZ',
            paymentProofUrl: 'https://placehold.co/600x400/png?text=Comprovativo+Carlos',
            status: 'approved',
        },
        {
            name: 'Mariana Santos',
            phone: '(11) 91234-5678',
            email: 'mariana.s@email.com',
            guardianName: 'José Santos (Pai)',
            depositCode: 'DEP-1002-ABC',
            paymentProofUrl: 'https://placehold.co/600x400/png?text=Comprovativo+Mariana',
            status: 'pending',
        },
        {
            name: 'Ricardo Souza',
            phone: '(21) 97777-8888',
            email: 'ricardo.souza@email.com',
            depositCode: 'DEP-1003-RRR',
            paymentProofUrl: 'https://placehold.co/600x400/png?text=Comprovativo+Ricardo',
            status: 'pending',
        },
        {
            name: 'Beatriz Lima',
            phone: '(31) 96666-5555',
            depositCode: 'DEP-1004-BBB',
            paymentProofUrl: 'https://placehold.co/600x400/png?text=Comprovativo+Beatriz',
            status: 'approved',
        },
        {
            name: 'Fernando Costa',
            phone: '(41) 94444-3333',
            email: 'fernando.costa@email.com',
            depositCode: 'DEP-1005-FFF',
            paymentProofUrl: 'https://placehold.co/600x400/png?text=Comprovativo+Fernando',
            status: 'rejected',
        },
    ];

    for (const part of testParticipants) {
        const reg = await prisma.eventRegistration.create({
            data: {
                ...part,
                eventId: excursion.id,
            },
        });
        console.log(`👤 Inscrito: ${reg.name} - Status: ${reg.status}`);
    }

    console.log('✨ Seed finalizado com sucesso!');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
