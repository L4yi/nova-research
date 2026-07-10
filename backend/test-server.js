const http = require('http');
const server = require('./server'); // Starts the server

const PORT = process.env.PORT || 5000;

function makeRequest(path, headers = {}) {
    return new Promise((resolve, reject) => {
        http.get({
            hostname: 'localhost',
            port: PORT,
            path: path,
            headers: headers
        }, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve({
                statusCode: res.statusCode,
                body: JSON.parse(data)
            }));
        }).on('error', reject);
    });
}

async function runTests() {
    console.log('\n--- Running Verification Tests ---');
    try {
        // Test 1: Health Check Endpoint
        console.log('Testing GET /api/health...');
        const healthRes = await makeRequest('/api/health');
        if (healthRes.statusCode === 200 && healthRes.body.status === 'OK') {
            console.log('✅ Health Check Passed!');
        } else {
            throw new Error(`Health Check Failed: ${JSON.stringify(healthRes)}`);
        }

        // Test 2: Protected route verification (Development fallback)
        console.log('Testing GET /api/protected-demo in dev mode (should auto-auth)...');
        const protectedRes = await makeRequest('/api/protected-demo');
        if (protectedRes.statusCode === 200 && protectedRes.body.user && protectedRes.body.user.uid === 'mock-user-123') {
            console.log('✅ Dev-Auth Protected Route Bypass Verification Passed!');
        } else {
            throw new Error(`Protected Route Verification Failed: ${JSON.stringify(protectedRes)}`);
        }

        console.log('\n🎉 All backend validation tests passed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('\n❌ Verification Tests Failed:', error.message);
        process.exit(1);
    }
}

// Give server 1 second to bind and initialize
setTimeout(runTests, 1000);
