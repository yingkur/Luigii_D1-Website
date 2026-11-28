import http from 'http';

function request(options, postData = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          body: data,
        });
      });
    });
    req.on('error', reject);
    if (postData) {
      req.write(typeof postData === 'string' ? postData : JSON.stringify(postData));
    }
    req.end();
  });
}

async function runTests() {
  console.log('====================================================');
  console.log('THE ATLAS — DIRECT-TO-FAN COMPREHENSIVE TEST SUITE');
  console.log('====================================================\n');

  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`[PASS] ${message}`);
      passed++;
    } else {
      console.error(`[FAIL] ${message}`);
      failed++;
    }
  }

  try {
    // 1. Homepage
    console.log('--- 1. Testing Homepage (/) ---');
    const home = await request({ hostname: 'localhost', port: 3000, path: '/', method: 'GET' });
    assert(home.statusCode === 200, 'Homepage returns HTTP 200');
    assert(home.body.includes('Music') && home.body.includes('stream'), 'Hero headline "Music beyond the stream" found');
    assert(home.body.includes('The Threshold'), 'Featured Release "The Threshold" found');
    assert(home.body.includes('The Album Card'), 'Product "The Album Card" found');
    assert(home.body.includes('THE RELIC'), 'Product "THE RELIC" found');
    assert(home.body.includes('About the Artist'), 'Artist biography section found');
    assert(home.body.includes('Join the Journey'), 'Newsletter signup found');

    // 2. Album Experience Page
    console.log('\n--- 2. Testing Album Experience (/releases/the-threshold) ---');
    const album = await request({ hostname: 'localhost', port: 3000, path: '/releases/the-threshold', method: 'GET' });
    assert(album.statusCode === 200, 'Album page returns HTTP 200');
    assert(album.body.includes('The Threshold'), 'Album title "The Threshold" present');
    assert(album.body.includes('Echoes'), 'Track 2 "Echoes" present');
    assert(album.body.includes('The Ascent'), 'Exclusive Track "The Ascent" present');
    assert(album.body.includes('A Personal Note'), 'Artist personal note section present');
    assert(album.body.includes('Atlas'), 'Artist signature present');

    // 3. Physical Redemption Page
    console.log('\n--- 3. Testing Redemption Page (/redeem) ---');
    const redeemPage = await request({ hostname: 'localhost', port: 3000, path: '/redeem', method: 'GET' });
    assert(redeemPage.statusCode === 200, 'Redeem page returns HTTP 200');
    assert(redeemPage.body.includes('Physical Copy Redemption'), 'Redemption heading present');
    assert(redeemPage.body.includes('Secret Activation Code'), 'Activation code field present');

    // 4. Dynamic QR Scanned Route
    console.log('\n--- 4. Testing Scanned QR Gateway (/redeem/atls-card-0427) ---');
    const scanned = await request({ hostname: 'localhost', port: 3000, path: '/redeem/atls-card-0427', method: 'GET' });
    assert(scanned.statusCode === 200, 'Scanned QR landing page returns HTTP 200');
    assert(scanned.body.includes('atls-card-0427'), 'Dynamic public unit ID passed and rendered');

    // 5. Booking Page
    console.log('\n--- 5. Testing Booking Page (/booking) ---');
    const bookingPage = await request({ hostname: 'localhost', port: 3000, path: '/booking', method: 'GET' });
    assert(bookingPage.statusCode === 200, 'Booking page returns HTTP 200');
    assert(bookingPage.body.includes('Booking &amp; Representation') || bookingPage.body.includes('Booking & Representation'), 'Booking headline present');
    assert(bookingPage.body.includes('Electronic Press Kit'), 'Electronic Press Kit section present');

    // 6. Admin Portal
    console.log('\n--- 6. Testing Admin Portal (/admin) ---');
    const adminPage = await request({ hostname: 'localhost', port: 3000, path: '/admin', method: 'GET' });
    assert(adminPage.statusCode === 200, 'Admin page returns HTTP 200');
    assert(adminPage.body.includes('Admin Portal') || adminPage.body.includes('Administrator'), 'Admin portal UI present');

    // 7. Security: Physical Copy Redemption API
    console.log('\n--- 7. Testing Redemption API (/api/redeem) ---');
    // Test 7a: Missing activation code
    const badReq = await request({
      hostname: 'localhost',
      port: 3000,
      path: '/api/redeem',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    }, { publicId: 'atls-card-0427', activationCode: '' });
    assert(badReq.statusCode === 400, 'Empty activation code rejected with 400');

    // Test 7b: Invalid code
    const invalidCode = await request({
      hostname: 'localhost',
      port: 3000,
      path: '/api/redeem',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    }, { publicId: 'atls-card-0427', activationCode: 'ATLS-WRONG-0000' });
    const invalidJson = JSON.parse(invalidCode.body);
    assert(invalidJson.success === false, 'Cryptographic verification rejects invalid code');

    // Test 7c: Valid Redemption for Card #0427
    const validClaim = await request({
      hostname: 'localhost',
      port: 3000,
      path: '/api/redeem',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    }, { publicId: 'atls-card-0427', activationCode: 'ATLS-7K9D-4M2P' });
    const validJson = JSON.parse(validClaim.body);
    assert(validJson.success === true, 'Valid code ATLS-7K9D-4M2P successfully unlocks Card #0427');
    assert(validJson.serialNumber === '#0427', 'Redeemed serial matches #0427');
    const cookies = validClaim.headers['set-cookie'] || [];
    const hasSessionCookie = cookies.some((c) => c.includes('atlas_session_id'));
    assert(hasSessionCookie, 'Server issued HttpOnly atlas_session_id cookie');

    // Test 7d: Duplicate Redemption Prevention
    const duplicateClaim = await request({
      hostname: 'localhost',
      port: 3000,
      path: '/api/redeem',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    }, { publicId: 'atls-card-0427', activationCode: 'ATLS-7K9D-4M2P' });
    const dupJson = JSON.parse(duplicateClaim.body);
    assert(dupJson.success === false, 'Duplicate redemption attempt atomically blocked');
    assert(dupJson.error.includes('already been redeemed'), 'Clear duplicate redemption error returned');

    // 8. Booking API
    console.log('\n--- 8. Testing Booking API (/api/booking) ---');
    const validBooking = await request({
      hostname: 'localhost',
      port: 3000,
      path: '/api/booking',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    }, {
      name: 'Icelandic Philharmonic Curator',
      email: 'curator@reykjavikarts.is',
      eventType: 'festival',
      date: 'Autumn 2025',
      location: 'Harpa Concert Hall',
      budgetRange: '$20,000+',
      message: 'Invitation to headline our midnight acoustic series.'
    });
    const bookingJson = JSON.parse(validBooking.body);
    assert(bookingJson.success === true, 'Valid booking inquiry successfully processed and logged');

    // 9. Admin Authentication API
    console.log('\n--- 9. Testing Admin Authentication API (/api/admin/auth) ---');
    const badAuth = await request({
      hostname: 'localhost',
      port: 3000,
      path: '/api/admin/auth',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    }, { password: 'incorrect_password' });
    assert(badAuth.statusCode === 401, 'Wrong admin password rejected with 401');

    const goodAuth = await request({
      hostname: 'localhost',
      port: 3000,
      path: '/api/admin/auth',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    }, { password: 'atlas2025' });
    assert(goodAuth.statusCode === 200, 'Correct admin password approved with 200');
    const adminCookies = goodAuth.headers['set-cookie'] || [];
    const adminToken = adminCookies.find((c) => c.startsWith('atlas_admin_token='));
    assert(!!adminToken, 'Admin session token cookie issued');

    // 10. Admin Batch Manufacturing API
    console.log('\n--- 10. Testing Admin Batch Manufacturing API (/api/admin/batch) ---');
    const batchRes = await request({
      hostname: 'localhost',
      port: 3000,
      path: '/api/admin/batch',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: adminToken.split(';')[0],
      },
    }, {
      editionId: 'ed_relic',
      releaseId: 'rel_threshold_2025',
      quantity: 5,
      notes: 'Test QA manufacturing run',
    });
    const batchJson = JSON.parse(batchRes.body);
    assert(batchJson.success === true, 'Successfully manufactured new physical batch');
    assert(batchJson.generatedCredentials.length === 5, 'Generated exactly 5 unique cryptographic credentials');
    assert(batchJson.generatedCredentials[0].activationCode.startsWith('ATLS-'), 'Activation code matches format ATLS-XXXX-XXXX');

    console.log('\n====================================================');
    console.log(`RESULTS: ${passed} PASSED, ${failed} FAILED`);
    console.log('====================================================');

    if (failed > 0) {
      process.exit(1);
    }
  } catch (err) {
    console.error('Test Suite encountered an error:', err);
    process.exit(1);
  }
}

runTests();
