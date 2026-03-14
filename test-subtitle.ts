
const BASE_URL = 'http://localhost:3001/api/settings';

async function testSubtitle() {
    console.log('--- Testing Subtitle Persistence ---');

    const randomSubtitle = `Subtitle Test ${Date.now()}`;

    // 1. Fetch current
    const res1 = await fetch(BASE_URL);
    const original = await res1.json();

    // 2. Update only subtitle (and required fields if needed, but usually partials are merged in my logic? 
    // Wait, my controller logic REPLACES everything with what's in req.body for the update call?
    // Let's check the controller logic.
    // It says:
    // name: settingsData.name, ... subtitle: settingsData.subtitle
    // If I send ONLY subtitle, the others might be undefined if I don't merge them in the script!
    // The frontend sends the whole object.

    const updates = {
        ...original,
        subtitle: randomSubtitle
    };

    console.log('Sending update with subtitle:', randomSubtitle);

    const res2 = await fetch(BASE_URL, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
    });

    if (!res2.ok) {
        console.error('Update Request Failed:', await res2.text());
        return;
    }

    // 3. Verify
    const res3 = await fetch(BASE_URL);
    const verified = await res3.json();

    if (verified.subtitle === randomSubtitle) {
        console.log('✅ SUCCESS: Subtitle persisted correctly.');
    } else {
        console.error(`❌ FAILURE: Expected "${randomSubtitle}", got "${verified.subtitle}"`);
    }
}

testSubtitle();
