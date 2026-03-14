
import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Load .env
dotenv.config({ path: path.resolve(process.cwd(), '.env') });


const prisma = new PrismaClient();

async function main() {
    console.log('Starting reproduction test...');

    // 1. Create a leader
    console.log('Creating leader...');
    const leader = await prisma.leader.create({
        data: {
            name: 'Test Leader',
            role: 'Test Role',
            type: 'pastor',
            imageUrl: 'http://test.com/image.jpg',
            priority: 1,
            bio: 'Initial bio'
        }
    });
    console.log('Created leader:', leader.id);

    // 2. Update the leader
    console.log('Updating leader...');
    try {
        const updated = await prisma.leader.update({
            where: { id: leader.id },
            data: {
                bio: 'Updated bio',
                priority: 2
            }
        });
        console.log('Updated leader successfully:', updated);
    } catch (e) {
        console.error('Failed to update leader:', e);
    }

    // 3. Cleanup
    console.log('Cleaning up...');
    await prisma.leader.delete({ where: { id: leader.id } });
    console.log('Cleanup done.');
}

main()
    .catch((e) => console.error(e))
    .finally(async () => {
        await prisma.$disconnect();
    });
