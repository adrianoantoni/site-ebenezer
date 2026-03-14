import dotenv from 'dotenv';
import path from 'path';
import { PrismaClient } from '@prisma/client';

dotenv.config({ path: path.join(process.cwd(), '.env') });

const prisma = new PrismaClient();

async function main() {
    const users = await prisma.user.findMany();
    console.log('Total Users in DB:', users.length);
    users.forEach(u => console.log(`- ${u.id}: ${u.name} (${u.email}) [${u.role}]`));
}

main()
    .catch(e => console.error(e))
    .finally(() => prisma.$disconnect());
