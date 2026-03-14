
const BASE_URL = 'http://localhost:3001/api';
const ADMIN_EMAIL = 'admin@ecclesia.com';
const ADMIN_PASSWORD = 'admin123';

// Helper to log with timestamp
const log = (msg) => console.log(`[${new Date().toLocaleTimeString()}] ${msg}`);

async function loginAdmin() {
    log('🔐 Logging in as Admin...');
    const res = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD })
    });
    if (!res.ok) throw new Error(`Admin login failed: ${res.statusText}`);
    const data = await res.json();
    log('✅ Admin Token Received');
    return data.token;
}

async function testPosts(token) {
    log('\n--- TESTING POSTS ---');
    const newPost = {
        title: 'Auto Test Post',
        excerpt: 'Testing CRUD',
        content: 'This is a test content',
        author: 'Tester',
        imageUrl: 'http://test.com/img.jpg',
        tags: ['test', 'dev'],
        date: new Date().toISOString()
    };

    // CREATE
    log('1. Creating Post...');
    let res = await fetch(`${BASE_URL}/posts`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newPost)
    });
    if (!res.ok) throw new Error(`Create Post Failed: ${res.statusText}`);
    const created = await res.json();
    log(`✅ Post Created: ${created.id}`);

    // READ
    log('2. Reading Posts...');
    res = await fetch(`${BASE_URL}/posts`);
    const posts = await res.json();
    const found = posts.find(p => p.id === created.id);
    if (!found) throw new Error('Created post not found in list');
    log(`✅ Post Found in List (${posts.length} total)`);

    // UPDATE
    log('3. Updating Post...');
    res = await fetch(`${BASE_URL}/posts/${created.id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ title: 'UPDATED Title' })
    });
    const updated = await res.json();
    if (updated.title !== 'UPDATED Title') throw new Error('Update failed');
    log('✅ Post Updated');

    // DELETE
    log('4. Deleting Post...');
    res = await fetch(`${BASE_URL}/posts/${created.id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) throw new Error('Delete failed');
    log('✅ Post Deleted');
}

async function testEvents(token) {
    log('\n--- TESTING EVENTS ---');
    const newEvent = {
        title: 'Auto Test Event',
        description: 'Testing Event CRUD',
        date: '2025-12-25',
        time: '10:00',
        location: 'Church Hall',
        imageUrl: 'http://test.com/event.jpg'
    };

    // CREATE
    log('1. Creating Event...');
    let res = await fetch(`${BASE_URL}/events`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newEvent)
    });
    if (!res.ok) throw new Error(`Create Event Failed: ${res.statusText}`);
    const created = await res.json();
    log(`✅ Event Created: ${created.id}`);

    // READ
    log('2. Reading Events...');
    res = await fetch(`${BASE_URL}/events`);
    const events = await res.json();
    const found = events.find(e => e.id === created.id);
    if (!found) throw new Error('Created event not found in list');
    log(`✅ Event Found in List (${events.length} total)`);

    // UPDATE
    log('3. Updating Event...');
    res = await fetch(`${BASE_URL}/events/${created.id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ location: 'New Location' })
    });
    const updated = await res.json();
    if (updated.location !== 'New Location') throw new Error('Update failed');
    log('✅ Event Updated');

    // DELETE
    log('4. Deleting Event...');
    res = await fetch(`${BASE_URL}/events/${created.id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) throw new Error('Delete failed');
    log('✅ Event Deleted');
}

async function testMinistries(token) {
    log('\n--- TESTING MINISTRIES ---');
    const newMinistry = {
        name: 'Auto Test Ministry',
        description: 'Testing Ministry CRUD',
        leader: 'Leader Test',
        imageUrl: 'http://test.com/min.jpg'
    };

    // CREATE
    log('1. Creating Ministry...');
    let res = await fetch(`${BASE_URL}/ministries`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newMinistry)
    });
    if (!res.ok) throw new Error(`Create Ministry Failed: ${res.statusText}`);
    const created = await res.json();
    log(`✅ Ministry Created: ${created.id}`);

    // READ
    log('2. Reading Ministries...');
    res = await fetch(`${BASE_URL}/ministries`);
    const min = await res.json();
    const found = min.find(m => m.id === created.id);
    if (!found) throw new Error('Created ministry not found in list');
    log(`✅ Ministry Found in List (${min.length} total)`);

    // UPDATE
    log('3. Updating Ministry...');
    res = await fetch(`${BASE_URL}/ministries/${created.id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ leader: 'New Leader' })
    });
    const updated = await res.json();
    if (updated.leader !== 'New Leader') throw new Error('Update failed');
    log('✅ Ministry Updated');

    // DELETE
    log('4. Deleting Ministry...');
    res = await fetch(`${BASE_URL}/ministries/${created.id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) throw new Error('Delete failed');
    log('✅ Ministry Deleted');
}

async function run() {
    try {
        const token = await loginAdmin();
        await testPosts(token);
        await testEvents(token);
        await testMinistries(token);
        console.log('\n🎉 ALL CRUD TESTS PASSED SUCCESSFULLY! 🎉');
    } catch (e) {
        console.error('\n❌ TEST FAILED:', e);
        process.exit(1);
    }
}

run();
