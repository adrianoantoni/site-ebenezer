
const BASE_URL = 'http://localhost:3001/api/settings';

async function check() {
    try {
        const res = await fetch(BASE_URL);
        const data = await res.json();
        console.log('--- Current Settings in DB ---');
        console.log('Name:', data.name);
        console.log('Service Times Count:', data.serviceTimes?.length);
        console.log('Service Times:', JSON.stringify(data.serviceTimes, null, 2));
    } catch (error) {
        console.error('Error:', error);
    }
}

check();
