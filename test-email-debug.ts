import 'dotenv/config';
import { sendEmail } from './server/src/services/email.service.js';

async function main() {
    console.log('Testing email service with configs:');
    console.log('HOST:', process.env.SMTP_HOST);
    console.log('USER:', process.env.SMTP_USER);
    console.log('PASS:', process.env.SMTP_PASS ? '****' : 'MISSING');

    try {
        await sendEmail('adrianonzuzinzuzi@gmail.com', 'Test Email', '<h1>Test</h1><p>This is a test.</p>');
        console.log('Email sent successfully');
    } catch (error) {
        console.error('Failed to send email:', error);
    }
}

main();
