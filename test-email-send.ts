import { sendEmail } from './server/src/services/email.service.js';

async function testEmailSending() {
    console.log('🔄 Testing email service...');
    console.log('SMTP Configuration:');
    console.log('  Host:', process.env.SMTP_HOST);
    console.log('  Port:', process.env.SMTP_PORT);
    console.log('  User:', process.env.SMTP_USER);
    console.log('  Pass:', process.env.SMTP_PASS ? '***SET***' : '❌ NOT SET');

    try {
        const testMessage = `
            <div style="font-family: Arial, sans-serif; color: #333;">
                <h1 style="color: #2563eb;">Test Email</h1>
                <p>This is a test email from the password recovery system.</p>
                <div style="background-color: #f1f5f9; padding: 20px; font-size: 32px; font-weight: bold; letter-spacing: 5px; text-align: center; border-radius: 8px; margin: 20px 0;">
                    123456
                </div>
                <p>If you're seeing this, the email service is working!</p>
            </div>
        `;

        await sendEmail(
            'adrianonzuzinzuzi@gmail.com',
            'Test - Ecclesia Password Recovery',
            testMessage
        );

        console.log('✅ Email sent successfully!');
    } catch (error) {
        console.error('❌ Error sending email:', error);
    }
}

testEmailSending();
