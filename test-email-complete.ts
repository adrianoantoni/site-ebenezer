// Test script to verify email sending with all debugging info
import dotenv from 'dotenv';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment from root
dotenv.config({ path: resolve(__dirname, '.env') });

console.log('='.repeat(60));
console.log('EMAIL SENDING TEST');
console.log('='.repeat(60));
console.log('\n📧 SMTP Configuration:');
console.log('  SMTP_HOST:', process.env.SMTP_HOST || '❌ NOT SET');
console.log('  SMTP_PORT:', process.env.SMTP_PORT || '❌ NOT SET');
console.log('  SMTP_USER:', process.env.SMTP_USER || '❌ NOT SET');
console.log('  SMTP_PASS:', process.env.SMTP_PASS ? '✅ SET' : '❌ NOT SET');
console.log('\n');

async function testEmailSending() {
    try {
        if (!process.env.SMTP_USER || !process.env.SMTP_PASS || !process.env.SMTP_HOST) {
            console.log('❌ SMTP credentials not configured!');
            console.log('   Email will NOT be sent.');
            return;
        }

        console.log('🔄 Creating SMTP transporter...');
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: parseInt(process.env.SMTP_PORT || '587'),
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS
            }
        });

        console.log('✅ Transporter created');
        console.log('\n🔄 Verifying SMTP connection...');

        await transporter.verify();
        console.log('✅ SMTP connection verified successfully');

        console.log('\n🔄 Sending test email...');
        const testCode = '123456';
        const message = `
            <div style="font-family: Arial, sans-serif; color: #333;">
                <h1 style="color: #2563eb;">Recuperação de Senha - TESTE</h1>
                <p>Este é um email de teste do sistema de recuperação de senha.</p>
                <p>Seu código de verificação é:</p>
                <div style="background-color: #f1f5f9; padding: 20px; font-size: 32px; font-weight: bold; letter-spacing: 5px; text-align: center; border-radius: 8px; margin: 20px 0;">
                    ${testCode}
                </div>
                <p>Este código expira em 1 hora.</p>
                <p style="color: #666; font-size: 12px;">Timestamp: ${new Date().toISOString()}</p>
            </div>
        `;

        const info = await transporter.sendMail({
            from: `"Igreja Ebenezer - TESTE" <${process.env.SMTP_USER}>`,
            to: 'adrianonzuzinzuzi@gmail.com',
            subject: 'TESTE - Código de Recuperação - Ecclesia',
            html: message
        });

        console.log('✅ Email sent successfully!');
        console.log('\n📬 Email Details:');
        console.log('  Message ID:', info.messageId);
        console.log('  Response:', info.response);
        console.log('\n');
        console.log('='.repeat(60));
        console.log('✅ TEST COMPLETE - Email was sent to Mailtrap');
        console.log('   Check your inbox at: https://mailtrap.io/inboxes');
        console.log('='.repeat(60));

    } catch (error: any) {
        console.error('\n❌ ERROR sending email:');
        console.error('  Error:', error.message);
        if (error.code) console.error('  Code:', error.code);
        if (error.command) console.error('  Command:', error.command);
        console.log('\n');
        console.log('='.repeat(60));
        console.log('❌ TEST FAILED');
        console.log('='.repeat(60));
    }
}

testEmailSending();
