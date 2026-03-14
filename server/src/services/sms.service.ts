import twilio from 'twilio';

export const sendSMS = async (to: string, body: string) => {
    try {
        const accountSid = process.env.TWILIO_ACCOUNT_SID;
        const authToken = process.env.TWILIO_AUTH_TOKEN;
        const twilioNumber = process.env.TWILIO_PHONE_NUMBER;

        if (!accountSid || !authToken || !twilioNumber) {
            console.warn('⚠️ Twilio not configured. SMS NOT sent.');
            console.log('--- SMS MOCK ---');
            console.log(`To: ${to}`);
            console.log(`Message: ${body}`);
            console.log('--- END MOCK ---');
            return;
        }

        const client = twilio(accountSid, authToken);

        const message = await client.messages.create({
            body,
            from: twilioNumber,
            to
        });

        console.log('SMS sent: %s', message.sid);
        return message;
    } catch (error) {
        console.error('Error sending SMS:', error);
        // Fallback or rethrow depending on strictness. For now, we log and rethrow.
        throw error;
    }
};
