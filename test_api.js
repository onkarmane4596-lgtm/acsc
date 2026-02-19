const http = require('http');

async function testFetch(path) {
    return new Promise((resolve) => {
        http.get(`http://localhost:3000${path}`, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => {
                console.log(`Path: ${path}`);
                console.log(`Status: ${res.statusCode}`);
                console.log(`Headers:`, res.headers);
                console.log(`Body:`, data.substring(0, 500));
                resolve();
            });
        }).on('error', (err) => {
            console.log(`Path: ${path} - Error: ${err.message}`);
            resolve();
        });
    });
}

async function runTests() {
    await testFetch('/api/notices');
    await testFetch('/api/slider');
    await testFetch('/api/downloads');
}

runTests();
