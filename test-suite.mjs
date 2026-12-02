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
  console.log('LUIGII_D1 — MULTI-WORLD COMPREHENSIVE TEST SUITE');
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
    assert(home.body.includes('LUIGII_D1') || home.body.includes('Luigii_D1'), 'Artist brand Luigii_D1 present');
    assert(home.body.includes("Project &#x27;25") || home.body.includes("Project '25") || home.body.includes("PROJECT &#x27;25"), "Latest release Project '25 present");
    assert(home.body.includes('D1'), 'Debut release D1 present');
    assert(home.body.includes('Recipe for Nostalgia'), 'Upcoming world Recipe for Nostalgia present');
    assert(home.body.includes('/images/project25-cover.jpg'), "Project '25 cover image referenced");
    assert(home.body.includes('/images/d1-cover.jpg'), 'D1 cover image referenced');
    assert(home.body.includes('The Album Card') && home.body.includes('THE RELIC'), 'Physical editions section present');

    // 2. Project '25 World Page (Monochrome, 2026)
    console.log("\n--- 2. Testing Project '25 World (/releases/project-25) ---");
    const p25 = await request({ hostname: 'localhost', port: 3000, path: '/releases/project-25', method: 'GET' });
    assert(p25.statusCode === 200, "Project '25 page returns HTTP 200");
    assert(p25.body.includes('Monochrome World'), 'Monochrome world label present');
    assert(p25.body.includes('2026'), "Release year 2026 present for Project '25");
    assert(p25.body.includes('Static Arrival') && p25.body.includes('Paper &amp; Ink'), "Project '25 tracks present");
    assert(p25.body.includes('#050505'), 'Monochrome obsidian background applied');

    // 3. D1 World Page (Cobalt Blue, 2024)
    console.log('\n--- 3. Testing D1 World (/releases/d1) ---');
    const d1 = await request({ hostname: 'localhost', port: 3000, path: '/releases/d1', method: 'GET' });
    assert(d1.statusCode === 200, 'D1 page returns HTTP 200');
    assert(d1.body.includes('Cobalt World'), 'Cobalt world label present');
    assert(d1.body.includes('2024'), 'Release year 2024 present for D1');
    assert(d1.body.includes('Blue Wall') && d1.body.includes('Day One'), 'D1 tracks present');
    assert(d1.body.includes('#030817'), 'Cobalt nocturnal background applied');

    // 4. Static cover image assets
    console.log('\n--- 4. Testing Cover Art Assets ---');
    const p25Img = await request({ hostname: 'localhost', port: 3000, path: '/images/project25-cover.jpg', method: 'GET' });
    assert(p25Img.statusCode === 200, 'project25-cover.jpg served HTTP 200');
    const d1Img = await request({ hostname: 'localhost', port: 3000, path: '/images/d1-cover.jpg', method: 'GET' });
    assert(d1Img.statusCode === 200, 'd1-cover.jpg served HTTP 200');

    // 5. Physical Redemption Page & QR Routes
    console.log('\n--- 5. Testing Redemption & QR Routes ---');
    const redeemPage = await request({ hostname: 'localhost', port: 3000, path: '/redeem', method: 'GET' });
    assert(redeemPage.statusCode === 200, 'Redeem page returns HTTP 200');
    assert(redeemPage.body.includes('Physical Copy Redemption'), 'Redemption heading present');

    const scannedP25 = await request({ hostname: 'localhost', port: 3000, path: '/redeem/p25-card-0427', method: 'GET' });
    assert(scannedP25.statusCode === 200 && scannedP25.body.includes('p25-card-0427'), "QR gateway /redeem/p25-card-0427 renders");

    const scannedD1 = await request({ hostname: 'localhost', port: 3000, path: '/redeem/d1-card-0108', method: 'GET' });
    assert(scannedD1.statusCode === 200 && scannedD1.body.includes('d1-card-0108'), 'QR gateway /redeem/d1-card-0108 renders');

    // 6. Booking & Admin Pages
    console.log('\n--- 6. Testing Booking & Admin Pages ---');
    const bookingPage = await request({ hostname: 'localhost', port: 3000, path: '/booking', method: 'GET' });
    assert(bookingPage.statusCode === 200 && bookingPage.body.includes('Luigii_D1'), 'Booking page returns HTTP 200 with Luigii_D1 branding');

    const adminPage = await request({ hostname: 'localhost', port: 3000, path: '/admin', method: 'GET' });
    assert(adminPage.statusCode === 200 && adminPage.body.includes('Admin Portal'), 'Admin page returns HTTP 200');

    // 7. Redemption API across both worlds
    console.log('\n--- 7. Testing Redemption API (/api/redeem) ---');
    const badReq = await request({
      hostname: 'localhost',
      port: 3000,
      path: '/api/redeem',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    }, { publicId: 'p25-card-0427', activationCode: '' });
    assert(badReq.statusCode === 400, 'Empty activation code rejected with 400');

    const invalidCode = await request({
      hostname: 'localhost',
      port: 3000,
      path: '/api/redeem',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    }, { publicId: 'p25-card-0427', activationCode: 'ATLS-WRONG-0000' });
    assert(JSON.parse(invalidCode.body).success === false, 'Invalid code rejected');

    const validP25Claim = await request({
      hostname: 'localhost',
      port: 3000,
      path: '/api/redeem',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    }, { publicId: 'p25-card-0427', activationCode: 'ATLS-7K9D-4M2P' });
    const p25Json = JSON.parse(validP25Claim.body);
    assert(p25Json.success === true, "Valid code unlocks Project '25 Card #0427");
    assert(p25Json.releaseId === 'rel_project_25' && p25Json.releaseSlug === 'project-25', "Response binds releaseId/releaseSlug to Project '25");

    const dupP25Claim = await request({
      hostname: 'localhost',
      port: 3000,
      path: '/api/redeem',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    }, { publicId: 'p25-card-0427', activationCode: 'ATLS-7K9D-4M2P' });
    assert(JSON.parse(dupP25Claim.body).success === false, 'Duplicate redemption blocked');

    const validD1Claim = await request({
      hostname: 'localhost',
      port: 3000,
      path: '/api/redeem',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    }, { publicId: 'd1-card-0108', activationCode: 'ATLS-BLUE-2024' });
    const d1Json = JSON.parse(validD1Claim.body);
    assert(d1Json.success === true && d1Json.releaseId === 'rel_d1_2024' && d1Json.releaseSlug === 'd1', 'Valid code unlocks D1 Cobalt Card #0108');

    // 8. Booking & Admin APIs
    console.log('\n--- 8. Testing Booking & Admin APIs ---');
    const validBooking = await request({
      hostname: 'localhost',
      port: 3000,
      path: '/api/booking',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    }, {
      name: 'Southbank Sound Series',
      email: 'bookings@southbanksound.org',
      eventType: 'festival',
      date: 'November 2026',
      location: 'London',
      budgetRange: '$10,000 - $20,000',
      message: "Headliner showcase pairing Project '25 visuals with D1 live set."
    });
    assert(JSON.parse(validBooking.body).success === true, 'Booking inquiry logged');

    const goodAuth = await request({
      hostname: 'localhost',
      port: 3000,
      path: '/api/admin/auth',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    }, { password: 'atlas2025' });
    assert(goodAuth.statusCode === 200, 'Admin authentication returns 200');
    const adminToken = (goodAuth.headers['set-cookie'] || []).find((c) => c.startsWith('atlas_admin_token='));
    assert(!!adminToken, 'Admin token cookie issued');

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
      editionId: 'ed_d1_card',
      releaseId: 'rel_d1_2024',
      quantity: 3,
      notes: 'D1 Cobalt test print',
    });
    const batchJson = JSON.parse(batchRes.body);
    assert(batchJson.success === true && batchJson.generatedCredentials.length === 3, 'Admin batch manufactured 3 D1 units');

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
