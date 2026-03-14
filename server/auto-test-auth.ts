
const BASE_URL = 'http://localhost:3001/api';
const ADMIN_EMAIL = 'admin@ecclesia.com';
const ADMIN_PASSWORD = 'admin123';

const TEST_USER = {
    name: 'Test User',
    email: `testuser_${Date.now()}@example.com`,
    password: 'password123',
    role: 'user'
};

const NEW_PASSWORD = 'newpassword456';

async function runTest() {
    console.log('🚀 Starting Automated Auth Test...\n');

    try {
        // 1. Login as Admin
        console.log('1. Logging in as Admin...');
        let res = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD })
        });

        if (!res.ok) throw new Error(`Admin login failed: ${res.statusText}`);
        const adminAuth = await res.json() as any;
        const adminToken = adminAuth.token;
        console.log('✅ Admin logged in successfully.\n');

        // 2. Create Test User
        console.log(`2. Creating Test User (${TEST_USER.email})...`);
        res = await fetch(`${BASE_URL}/users`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${adminToken}`
            },
            body: JSON.stringify(TEST_USER)
        });

        if (!res.ok) throw new Error(`Create user failed: ${res.statusText}`);
        const createdUser = await res.json() as any;
        console.log('✅ Test User created successfully.\n');

        // 3. Login as Test User (Old Password)
        console.log('3. Verifying Login with Initial Password...');
        res = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: TEST_USER.email, password: TEST_USER.password })
        });

        if (!res.ok) throw new Error(`Initial user login failed: ${res.statusText}`);
        let userAuth = await res.json() as any;
        let userToken = userAuth.token;
        console.log('✅ Login with initial password successful.\n');

        // 4. Change Password via Update API
        console.log('4. Changing Password...');
        res = await fetch(`${BASE_URL}/users/${createdUser.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${userToken}` // User changing their own password (or admin could do it)
            },
            body: JSON.stringify({
                name: createdUser.name,
                email: createdUser.email,
                role: createdUser.role,
                password: NEW_PASSWORD
            })
        });

        if (!res.ok) throw new Error(`Password update failed: ${res.statusText}`);
        console.log('✅ Password update request successful.\n');

        // 5. Verify Login with New Password
        console.log('5. Verifying Login with NEW Password...');
        res = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: TEST_USER.email, password: NEW_PASSWORD })
        });

        if (!res.ok) throw new Error(`Login with new password failed: ${res.statusText}`);
        console.log('✅ Login with NEW password successful.\n');

        // 6. Verify Old Password Fails
        console.log('6. Verifying Old Password Fails...');
        res = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: TEST_USER.email, password: TEST_USER.password })
        });

        if (res.ok) throw new Error('Old password should NOT work!');
        console.log('✅ Old password correctly rejected.\n');

        // Cleanup
        console.log('🧹 Cleaning up test user...');
        await fetch(`${BASE_URL}/users/${createdUser.id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${adminToken}` }
        });
        console.log('✅ Cleanup done.\n');

        console.log('🎉 ALL TESTS PASSED SUCCESSFULLY!');

    } catch (error) {
        console.error('❌ TEST FAILED:', error);
        process.exit(1);
    }
}

runTest();
