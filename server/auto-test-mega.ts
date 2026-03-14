
const BASE_URL = 'http://localhost:3001/api';
const ADMIN_EMAIL = 'admin@ecclesia.com';
const ADMIN_PASSWORD = 'admin123';

const log = (msg) => console.log(`[${new Date().toLocaleTimeString()}] ${msg}`);

async function loginAdmin() {
    log('🔐 1. Admin Login...');
    const res = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD })
    });
    if (!res.ok) throw new Error(`Admin login failed: ${res.statusText}`);
    const data = await res.json();
    log('✅ Admin Logged In');
    return data.token;
}

async function testFullFlow(token) {
    // --- POSTS & COMMENTS & LIKES ---
    log('\n📜 2. Testing Blog Flow (Post -> Comment -> Like)');

    // Create Post
    let res = await fetch(`${BASE_URL}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({
            title: 'Mega Test Post',
            excerpt: 'Test',
            content: 'Content',
            author: 'Bot',
            imageUrl: '',
            tags: [],
            date: new Date().toISOString()
        })
    });
    const post = await res.json();
    log(`✅ Post Created: ${post.id}`);

    // Create Comment on Post
    res = await fetch(`${BASE_URL}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ postId: post.id, author: 'Visitor', content: 'Nice post!' })
    });
    const comment = await res.json();
    log(`✅ Comment Added: ${comment.id}`);

    // Like Post
    res = await fetch(`${BASE_URL}/posts/${post.id}/react`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'like' })
    });
    log('✅ Post Liked');

    // Verify
    res = await fetch(`${BASE_URL}/posts`);
    const posts = await res.json();
    const p = posts.find(x => x.id === post.id);
    if (p.likes < 1) throw new Error('Like not counted');
    log('✅ Like Verified in DB');

    // --- EVENTS ---
    log('\n📅 3. Testing Events');
    res = await fetch(`${BASE_URL}/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ title: 'Mega Event', description: 'Desc', date: '2025-01-01', time: '10:00', location: 'Church', imageUrl: '' })
    });
    const event = await res.json();
    log(`✅ Event Created: ${event.id}`);

    // --- LEADERS ---
    log('\nbusts_in_silhouette 4. Testing Leaders');
    res = await fetch(`${BASE_URL}/leaders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ name: 'Pastor Test', role: 'Senior', imageUrl: '' })
    });
    const leader = await res.json();
    log(`✅ Leader Created: ${leader.id}`);

    // --- MESSAGES ---
    log('\n📧 5. Testing Contact Messages');
    res = await fetch(`${BASE_URL}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Seeker', email: 'seeker@test.com', message: 'Hello!' })
    });
    const msg = await res.json();
    log(`✅ Message Sent: ${msg.id}`);

    // Mark Read
    res = await fetch(`${BASE_URL}/messages/${msg.id}/read`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` }
    });
    log('✅ Message Marked Read');

    log('\n✨ COMPLETE SYSTEM TEST PASSED ✨');
}

async function run() {
    try {
        const token = await loginAdmin();
        await testFullFlow(token);
    } catch (e) {
        console.error('❌ TEST FAILED:', e);
        process.exit(1);
    }
}

run();
