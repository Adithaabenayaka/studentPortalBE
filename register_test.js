const http = require('http');

const data = JSON.stringify({ username: 'cli_register_20260131_05', password: 'Pass123!' });

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/auth/register',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data)
  }
};

const req = http.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => {
    console.log('STATUS:', res.statusCode);
    try {
      console.log('BODY:', JSON.parse(body));
    } catch (e) {
      console.log('BODY (raw):', body);
    }
  });
});

req.on('error', (e) => console.error('ERROR:', e.message));
req.write(data);
req.end();
