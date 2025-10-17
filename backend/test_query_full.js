const http = require('http');

const data = JSON.stringify({ sql: 'SELECT * FROM laptops LIMIT 10' });

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/query',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data)
  }
};

const req = http.request(options, res => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => {
    console.log('Status:', res.statusCode);
    try { console.log('Body:', JSON.stringify(JSON.parse(body), null, 2)); } catch (e) { console.log('Body:', body); }
  });
});

req.on('error', err => console.error('Request error:', err.message));
req.write(data);
req.end();
