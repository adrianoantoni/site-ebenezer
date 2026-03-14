import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

async function main() {
    console.log('Testing Email Configuration...');
    console.log(`Host: ${process.env.SMTP_HOST}`);
    console.log(`Port: ${process.env.SMTP_PORT}`);
    console.log(`User: ${process.env.SMTP_USER}`);

    // Mask password for log
    const pass = process.env.SMTP_PASS || '';
    const maskedPass = pass.length > 4 ? pass.substring(0, 4) + '****' : '****';
    console.log(`Pass: ${maskedPass}`);

    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || '587'),
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
        }
    });

    try {
        const info = await transporter.sendMail({
            from: '"Test Script" <test@example.com>',
            to: 'test@example.com', // Valid email structure required
            subject: 'Test Email from Script',
            text: 'If you see this, Mailtrap is working!',
            html: '<p>If you see this, <b>Mailtrap is working!</b></p>'
        });

        console.log('✅ Email sent successfully!');
        console.log('Message ID:', info.messageId);
    } catch (error) {
        console.error('❌ Error sending email:', error);
    }
}

main();
