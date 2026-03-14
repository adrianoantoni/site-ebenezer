export { };

const BASE_URL = 'http://localhost:3001/api';

const log = (msg: string, pass: boolean) => console.log(`${pass ? '✅' : '❌'} ${msg}`);

async function runSecurityTests() {
    console.log('\n🔒 STARTING SECURITY AUDIT 🔒\n');
    let failures = 0;

    // 1. Test Unauthenticated Access to Protected Routes
    console.log('--- 1. Testing Unauthenticated Access ---');
    const protectedRoutes = [
        { method: 'POST', url: '/posts', name: 'Create Post' },
        { method: 'DELETE', url: '/events/123', name: 'Delete Event' },
        { method: 'GET', url: '/messages', name: 'List Messages' }, // Messages are admin only
        { method: 'POST', url: '/leaders', name: 'Create Leader' }
    ];

    for (const route of protectedRoutes) {
        const res = await fetch(`${BASE_URL}${route.url}`, {
            method: route.method,
            headers: { 'Content-Type': 'application/json' }
        });

        if (res.status === 401 || res.status === 403) {
            log(`Protected Route '${route.name}' correctly blocked (Status: ${res.status})`, true);
        } else {
            log(`Protected Route '${route.name}' FAILED to block (Status: ${res.status})`, false);
            failures++;
        }
    }

    // 2. Test Password Leakage
    console.log('\n--- 2. Testing Data Privacy (Password Leaks) ---');

    // Login to get a valid user object
    const loginRes = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'admin@ecclesia.com', password: 'admin123' })
    });

    if (!loginRes.ok) throw new Error('Failed to login for privacy test');
    const loginData = await loginRes.json();
    const token = loginData.token;
    const user = loginData.user;

    // Check Login Response
    if (user.password || user.passwordHash) {
        log('Login API Leaked Password!', false);
        failures++;
    } else {
        log('Login API returned user without password', true);
    }

    // Check Get Users Response
    const usersRes = await fetch(`${BASE_URL}/users`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const usersList = await usersRes.json();

    // Some implementations might expose it in the list
    const leaked = usersList.some((u: any) => u.password || u.passwordHash);
    if (leaked) {
        log('GET /users API Leaked Passwords!', false);
        failures++;
    } else {
        log('GET /users API protected passwords correctly', true);
    }

    console.log('\n--- AUDIT COMPLETE ---');
    if (failures === 0) {
        console.log('✨ SYSTEM SECURE: No critical issues found.');
    } else {
        console.log(`⚠️ FOUND ${failures} SECURITY ISSUES.`);
        process.exit(1);
    }
}

runSecurityTests().catch(e => console.error(e));
