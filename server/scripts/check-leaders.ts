import dotenv from 'dotenv';
import path from 'path';
import { PrismaClient } from '@prisma/client';

dotenv.config({ path: path.join(process.cwd(), '.env') });

const prisma = new PrismaClient();

async function main() {
    const leaders = await prisma.leader.findMany();
    console.log('Total Leaders in DB:', leaders.length);

    if (leaders.length === 0) {
        console.log('No leaders found. Adding sample leaders...');
        await prisma.leader.createMany({
            data: [
                {
                    name: 'Pr. Adriano Ns',
                    role: 'Pastor Presidente',
                    imageUrl: 'https://images.unsplash.com/photo-1544168190-79c17527004f?auto=format&fit=crop&q=80&w=400&h=500'
                },
                {
                    name: 'Pra. Maria Ns',
                    role: 'Pastora Auxiliar',
                    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=500'
                },
                {
                    name: 'Pr. Manuel Andre',
                    role: 'Líder de Louvor',
                    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=500'
                }
            ]
        });
        console.log('Sample leaders added!');
    } else {
        leaders.forEach(l => console.log(`- ${l.id}: ${l.name} (${l.role})`));
    }
}

main()
    .catch(e => console.error(e))
    .finally(() => prisma.$disconnect());
