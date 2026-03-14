import { PrismaClient } from '@prisma/client';
import * as dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables
dotenv.config({ path: resolve(__dirname, '../../../.env') });

const prisma = new PrismaClient();

async function checkDatabase() {
    try {
        console.log('📊 Checking database state...\n');

        const posts = await prisma.post.findMany();
        const events = await prisma.event.findMany();
        const ministries = await prisma.ministry.findMany();
        const messages = await prisma.contactMessage.findMany();
        const comments = await prisma.comment.findMany();
        const users = await prisma.user.findMany();

        console.log(`✅ Posts: ${posts.length}`);
        console.log(`✅ Events: ${events.length}`);
        console.log(`✅ Ministries: ${ministries.length}`);
        console.log(`✅ Messages: ${messages.length}`);
        console.log(`✅ Comments: ${comments.length}`);
        console.log(`✅ Users: ${users.length}`);

        console.log('\n📝 Recent Posts:');
        posts.slice(0, 3).forEach(p => {
            console.log(`  - ${p.title} (${p.date})`);
        });

        console.log('\n📅 Recent Events:');
        events.slice(0, 3).forEach(e => {
            console.log(`  - ${e.title} (${e.date})`);
        });

        console.log('\n💌 Recent Messages:');
        messages.slice(0, 3).forEach(m => {
            console.log(`  - From: ${m.name} (${m.email}) - ${m.read ? 'Read' : 'Unread'}`);
        });

    } catch (error) {
        console.error('❌ Error checking database:', error);
    } finally {
        await prisma.$disconnect();
    }
}

checkDatabase();
