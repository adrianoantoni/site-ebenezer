import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    console.log('Seeding database...');

    // 1. Users
    const password = await bcrypt.hash('admin123', 10);
    const adminEmail = 'admin@ecclesia.com';

    const admin = await prisma.user.upsert({
        where: { email: adminEmail },
        update: {},
        create: {
            name: 'Administrador Principal',
            email: adminEmail,
            password,
            role: 'admin'
        }
    });
    console.log({ admin });

    // 2. Posts
    await prisma.post.createMany({
        data: [
            {
                title: 'A Importância da Comunidade',
                excerpt: 'Descubra como viver em comunhão fortalece a fé e o espírito.',
                content: 'Viver em comunidade é um dos pilares da fé cristã. Quando nos reunimos, não apenas compartilhamos momentos, mas fortalecemos uns aos outros.',
                author: 'Pastor João',
                date: '2023-10-15',
                imageUrl: 'https://picsum.photos/seed/church1/800/400',
                tags: ['Fé', 'Comunidade'],
                likes: 12,
                loves: 4
            },
            {
                title: 'Retiro de Jovens 2023',
                excerpt: 'Um final de semana transformador para a nossa juventude.',
                content: 'O retiro deste ano foi incrível. Tivemos mais de 50 jovens reunidos para adorar e aprender mais sobre a palavra.',
                author: 'Líder Marcos',
                date: '2023-09-20',
                imageUrl: 'https://picsum.photos/seed/youth/800/400',
                tags: ['Jovens', 'Eventos'],
                likes: 25,
                loves: 10
            }
        ]
    });

    // 3. Events
    await prisma.event.createMany({
        data: [
            {
                title: 'Culto de Celebração',
                description: 'Venha celebrar conosco neste domingo especial.',
                date: '2023-11-05',
                time: '19:00',
                location: 'Templo Principal',
                imageUrl: 'https://picsum.photos/seed/worship/600/400',
                likes: 10,
                loves: 5
            },
            {
                title: 'Bazar Beneficente',
                description: 'Toda a renda será revertida para as obras sociais.',
                date: '2023-11-12',
                time: '09:00',
                location: 'Salão Social',
                imageUrl: 'https://picsum.photos/seed/charity/600/400',
                likes: 5,
                loves: 2
            }
        ]
    });

    // 4. Ministries
    await prisma.ministry.createMany({
        data: [
            {
                name: 'Ministério Infantil',
                description: 'Cuidando dos pequenos com amor.',
                leader: 'Tia Ana',
                leaderRole: 'Coordenadora',
                imageUrl: 'https://picsum.photos/seed/kids/400/300'
            },
            {
                name: 'Juventude (Jovens+)',
                description: 'Um espaço vibrante para jovens crescerem.',
                leader: 'Marcos Oliveira',
                leaderRole: 'Líder de Jovens',
                imageUrl: 'https://picsum.photos/seed/youth/400/300'
            }
        ]
    });

    // 5. Settings
    // Ensure only one settings record exists
    const existingSettings = await prisma.siteSettings.findFirst();
    if (!existingSettings) {
        await prisma.siteSettings.create({
            data: {
                name: 'Ecclesia',
                logoUrl: '',
                heroImageUrl: 'https://picsum.photos/seed/church-hero/1920/1080',
                email: 'contato@ecclesia.com',
                phone: '(11) 99999-9999',
                address: 'Rua das Flores, 123 - Centro, Lisboa - PT',
                history: 'Fundada em 1990...',
                mission: 'Transformar vidas...',
                vision: 'Ser uma igreja relevante...'
            }
        });
    }

    console.log('Database seeded successfully');
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
