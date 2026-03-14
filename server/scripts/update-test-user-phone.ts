import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    const email = 'adrianonzuzinzuzi@gmail.com';
    // User provided 936881466, earlier they provided 244... so assuming Angola (+244)
    // Twilio generally requires E.164 format (+CountryCodeNumber).
    const phone = '+244936881466';

    console.log(`Searching for user: ${email}...`);

    const userBefore = await prisma.user.findUnique({ where: { email } });

    if (!userBefore) {
        console.error('User not found!');
        return;
    }

    console.log('Current User Data:', userBefore);

    const userAfter = await prisma.user.update({
        where: { email },
        data: { phone }
    });

    console.log('---');
    console.log('User Updated Successfully!');
    console.log('Updated User Data:', userAfter);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
