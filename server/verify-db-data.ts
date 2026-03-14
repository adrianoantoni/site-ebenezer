import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';
import { resolve } from 'path';

dotenv.config({ path: resolve(process.cwd(), '.env') });

const prisma = new PrismaClient();

async function verifyData() {
    console.log('--- Verifying Database Content ---');

    try {
        const serviceTimes = await prisma.serviceTime.findMany();
        console.log(`Found ${serviceTimes.length} service times.`);

        if (serviceTimes.length > 0) {
            console.log('Listing Service Times:');
            serviceTimes.forEach(st => {
                console.log(`- [${st.day} ${st.time}] ${st.description} (ID: ${st.id})`);
            });
        } else {
            console.log('Result: The ServiceTime table is EMPTY.');
        }

        const settings = await prisma.siteSettings.findFirst();
        console.log('\n--- Site Settings ---');
        if (settings) {
            console.log('Settings found:', settings.name);
        } else {
            console.log('No SiteSettings found.');
        }

        const ministries = await prisma.ministry.findMany();
        console.log(`\nFound ${ministries.length} ministries.`);
        if (ministries.length > 0) {
            ministries.forEach(m => console.log(`- ${m.name}`));
        } else {
            console.log('Result: The Ministry table is EMPTY. (This is likely why they don\'t show in frontend)');
        }

    } catch (error) {
        console.error('Error querying database:', error);
    } finally {
        await prisma.$disconnect();
    }
}

verifyData();
