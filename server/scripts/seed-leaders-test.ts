import dotenv from 'dotenv';
import path from 'path';
import { PrismaClient } from '@prisma/client';

dotenv.config({ path: path.join(process.cwd(), '.env') });

const prisma = new PrismaClient();

async function main() {
    console.log('Cleaning up existing leaders for test data...');
    await prisma.leader.deleteMany({});

    console.log('Adding Pastors (Top Section)...');
    await prisma.leader.createMany({
        data: [
            {
                name: 'Pr. Carlos Silva',
                role: 'Pastor Presidente',
                type: 'pastor',
                priority: 1,
                imageUrl: 'https://images.unsplash.com/photo-1544168190-79c17527004f?auto=format&fit=crop&q=80&w=400&h=500'
            },
            {
                name: 'Pra. Elena Mendes',
                role: 'Pastora Administrativa',
                type: 'pastor',
                priority: 2,
                imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=500'
            },
            {
                name: 'Pr. Lucas Ferreira',
                role: 'Pastor de Família',
                type: 'pastor',
                priority: 3,
                imageUrl: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=400&h=500'
            },
            {
                name: 'Pr. Marcos Oliveira',
                role: 'Pastor de Missões',
                type: 'pastor',
                priority: 4,
                imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=500'
            }
        ] as any
    });

    console.log('Adding Members/Leadership (Carousel Section)...');
    await prisma.leader.createMany({
        data: [
            {
                name: 'João Baptista',
                role: 'Líder de Louvor',
                type: 'member',
                priority: 1,
                imageUrl: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=400&h=500'
            },
            {
                name: 'Sarah Lima',
                role: 'Líder de Kids',
                type: 'member',
                priority: 2,
                imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400&h=500'
            },
            {
                name: 'Pedro Santos',
                role: 'Líder de Jovens',
                type: 'member',
                priority: 3,
                imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400&h=500'
            },
            {
                name: 'Ana Costa',
                role: 'Líder de Mulheres',
                type: 'member',
                priority: 4,
                imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400&h=500'
            },
            {
                name: 'Miguel Rocha',
                role: 'Diácono Responsável',
                type: 'member',
                priority: 5,
                imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400&h=500'
            },
            {
                name: 'Isabela Nunes',
                role: 'Coordenadora de Eventos',
                type: 'member',
                priority: 6,
                imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400&h=500'
            },
            {
                name: 'Ricardo Alves',
                role: 'Líder de Mídia',
                type: 'member',
                priority: 7,
                imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400&h=500'
            },
            {
                name: 'Fernanda Souza',
                role: 'Líder de Intercessão',
                type: 'member',
                priority: 8,
                imageUrl: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=400&h=500'
            }
        ] as any
    });

    console.log('Test data seeded successfully!');
}

main()
    .catch(e => console.error(e))
    .finally(() => prisma.$disconnect());
