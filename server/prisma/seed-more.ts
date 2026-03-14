import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Seeding MORE content...');

    // 1. More Posts (Already seeded)
    // console.log('Creating Posts...');
    // await prisma.post.createMany({ ... });

    // 2. More Events (Already seeded)
    // console.log('Creating Events...');

    // 3. More Ministries (Already seeded)
    // console.log('Creating Ministries...');

    // 4. Leaders
    console.log('Creating Leaders...');
    try {
        await prisma.leader.createMany({
            data: [
                {
                    name: 'Pr. Carlos Silva',
                    role: 'Pastor Presidente',
                    imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400'
                },
                {
                    name: 'Pra. Elena Silva',
                    role: 'Pastora Senior',
                    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400'
                },
                {
                    name: 'Lucas Mendes',
                    role: 'Pastor de Juventude',
                    imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400'
                }
            ]
        });
    } catch (e) {
        console.warn('Leader table might not exist or verify failed?', e);
    }

    console.log('✅ Content seeded successfully!');
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
