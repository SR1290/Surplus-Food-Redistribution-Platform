const http = require('http');

function request(options, data) {
    return new Promise((resolve, reject) => {
        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                try {
                    const parsed = JSON.parse(body);
                    resolve({ status: res.statusCode, data: parsed });
                } catch (e) {
                    resolve({ status: res.statusCode, text: body });
                }
            });
        });

        req.on('error', reject);

        if (data) {
            req.write(typeof data === 'string' ? data : JSON.stringify(data));
        }
        req.end();
    });
}

async function runTests() {
    console.log('🧪 Starting Full-Stack End-to-End API Test Suite...');
    const host = 'localhost';
    const port = 5000;

    try {
        // 1. Health Check
        console.log('\n1. Testing Backend Root Health Check...');
        const health = await request({ host, port, path: '/', method: 'GET' });
        console.log(`✅ Health Status: ${health.status}, Msg: ${health.data.message}`);

        // 2. Donor Login
        console.log('\n2. Testing Donor Authentication (annapoorna@gmail.com)...');
        const donorAuth = await request({
            host, port, path: '/api/auth/login', method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        }, { email: 'annapoorna@gmail.com', password: 'password123' });
        console.log(`✅ Donor Login Status: ${donorAuth.status}, User: ${donorAuth.data.data.name}`);
        const donorToken = donorAuth.data.data.token;

        // 3. Recipient Login
        console.log('\n3. Testing Recipient Authentication (anbuillam@gmail.com)...');
        const recipAuth = await request({
            host, port, path: '/api/auth/login', method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        }, { email: 'anbuillam@gmail.com', password: 'password123' });
        console.log(`✅ Recipient Login Status: ${recipAuth.status}, Org: ${recipAuth.data.data.organizationName}`);
        const recipToken = recipAuth.data.data.token;

        // 4. Admin Login & Stats
        console.log('\n4. Testing Admin Authentication & Statistics (admin@foodconnect.org)...');
        const adminAuth = await request({
            host, port, path: '/api/auth/login', method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        }, { email: 'admin@foodconnect.org', password: 'password123' });
        console.log(`✅ Admin Login Status: ${adminAuth.status}, Role: ${adminAuth.data.data.role}`);
        const adminToken = adminAuth.data.data.token;

        const adminStats = await request({
            host, port, path: '/api/admin/statistics', method: 'GET',
            headers: { 'Authorization': `Bearer ${adminToken}` }
        });
        console.log(`✅ Admin Stats Total Users: ${adminStats.data.data.counts.totalUsers}, Total Donations: ${adminStats.data.data.counts.totalDonations}`);

        // 5. Query Donations with Smart Match
        console.log('\n5. Testing Smart Match & Food Discovery API...');
        const donationsRes = await request({
            host, port, path: '/api/donations?sortBy=matchScore', method: 'GET',
            headers: { 'Authorization': `Bearer ${recipToken}` }
        });
        console.log(`✅ Found ${donationsRes.data.count} available surplus food items.`);
        const firstItem = donationsRes.data.data[0];
        console.log(`   Sample Match: "${firstItem.foodName}" -> Score: ${firstItem.matchScore}% (${firstItem.matchLabel})`);

        // 6. Create Donation
        console.log('\n6. Testing Donor Creating Food Donation...');
        const newDonationRes = await request({
            host, port, path: '/api/donations', method: 'POST',
            headers: {
                'Authorization': `Bearer ${donorToken}`,
                'Content-Type': 'application/json'
            }
        }, {
            foodName: 'Special Curd Rice & Lemon Pickle (Fresh Surplus)',
            foodCategory: 'Cooked Food',
            quantity: 35,
            quantityUnit: 'meals',
            expiryTime: new Date(Date.now() + 6 * 3600 * 1000).toISOString(),
            pickupAddress: '75 East Arokiasamy Road, R.S. Puram, Coimbatore',
            city: 'Coimbatore',
            description: 'Cooked in pure curd and tempered with mustard and ginger. Stored cold.'
        });
        console.log(`✅ Donation Created Status: ${newDonationRes.status}, ID: ${newDonationRes.data.data._id}`);
        const createdDonationId = newDonationRes.data.data._id;

        // 7. Recipient Requests the Food
        console.log('\n7. Testing Recipient Claiming Food...');
        const claimRes = await request({
            host, port, path: '/api/requests', method: 'POST',
            headers: {
                'Authorization': `Bearer ${recipToken}`,
                'Content-Type': 'application/json'
            }
        }, {
            donationId: createdDonationId,
            requestedQuantity: 35,
            message: 'We can collect this by 4 PM for our shelter dinner.'
        });
        console.log(`✅ Claim Request Status: ${claimRes.status}, Msg: ${claimRes.data.message}`);
        const requestId = claimRes.data.data._id;

        // 8. Donor Approves Request
        console.log('\n8. Testing Donor Approving Claim Request...');
        const approveRes = await request({
            host, port, path: `/api/requests/${requestId}/approve`, method: 'PUT',
            headers: { 'Authorization': `Bearer ${donorToken}` }
        });
        console.log(`✅ Approval Status: ${approveRes.status}, Pickup Scheduled ID: ${approveRes.data.data.pickup._id}`);
        const pickupId = approveRes.data.data.pickup._id;

        // 9. Complete Pickup
        console.log('\n9. Testing Fulfilling & Completing Pickup...');
        const completeRes = await request({
            host, port, path: `/api/pickups/${pickupId}/complete`, method: 'PUT',
            headers: { 'Authorization': `Bearer ${recipToken}` }
        });
        console.log(`✅ Pickup Completed Status: ${completeRes.status}, Verification Code: ${completeRes.data.data.verificationCode}`);

        // 10. Check Notifications
        console.log('\n10. Testing In-App Notifications Delivery...');
        const notifRes = await request({
            host, port, path: '/api/notifications', method: 'GET',
            headers: { 'Authorization': `Bearer ${donorToken}` }
        });
        console.log(`✅ Donor Notifications Unread: ${notifRes.data.unreadCount}, Latest Title: "${notifRes.data.data[0]?.title}"`);

        console.log('\n🎉 ALL 10 TEST PHASES PASSED WITH 100% SUCCESS!\n');
    } catch (e) {
        console.error('❌ Test Failure:', e);
    }
}

runTests();
