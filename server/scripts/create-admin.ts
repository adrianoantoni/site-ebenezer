
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import path from 'path';

// Load .env from project root. Running from root via 'npx tsx ...'
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const prisma = new PrismaClient();

async function main() {
    const email = 'adrianonzuzinzuzi@gmail.com';
    const password = 'ChangeMe123!'; // Initial password
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.upsert({
        where: { email },
        update: {
            role: 'admin', // Ensure they are admin if they exist
        },
        create: {
            email,
            name: 'Adriano Ns',
            password: hashedPassword,
            role: 'admin',
        },
    });

    console.log(`User ${user.email} created/updated with role ${user.role}.`);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
