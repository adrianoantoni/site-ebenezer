import nodemailer from 'nodemailer';


// Helper to get transporter lazily
const getTransporter = () => {
    // Vercel Serverless blocks ports 25 and 2525 for SMTP. We must force 587 or 465.
    let port = parseInt(process.env.SMTP_PORT || '587');
    if (port === 2525 || port === 25) port = 587;

    return nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
        }
    });
};

export const sendEmail = async (to: string, subject: string, html: string) => {
    try {
        // DEBUG: Log what we have when sendEmail is called
        console.log('📧 [EMAIL SERVICE] sendEmail called');
        console.log('  To:', to);
        console.log('  Subject:', subject);
        console.log('  SMTP_HOST:', process.env.SMTP_HOST || '❌ UNDEFINED');
        console.log('  SMTP_PORT:', process.env.SMTP_PORT || '❌ UNDEFINED');
        console.log('  SMTP_USER:', process.env.SMTP_USER || '❌ UNDEFINED');
        console.log('  SMTP_PASS:', process.env.SMTP_PASS ? '✅ SET' : '❌ UNDEFINED');

        if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
            console.warn('⚠️ SMTP not configured. Email NOT sent.');
            console.log('--- EMAIL MOCK ---');
            console.log(`To: ${to}`);
            console.log(`Subject: ${subject}`);
            console.log('--- END MOCK ---');
            return;
        }

        const transporter = getTransporter();
        const info = await transporter.sendMail({
            from: `"Igreja Ebenezer" <${process.env.SMTP_USER}>`,
            to,
            subject,
            html
        });

        console.log('✅ [EMAIL SERVICE] Message sent successfully!');
        console.log('  Message ID:', info.messageId);
        console.log('  Response:', info.response);
        return info;
    } catch (error) {
        console.error('Error sending email:', error);
        throw error;
    }
};
