
const net = require('net');

const HOST = '127.0.0.1';
const PORT = 5000;

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Enter Domain Name: ', (domain) => {

    const client = new net.Socket();

    client.connect(PORT, HOST, () => {
        console.log('Connected to DNS Server');

        client.write(domain);
    });

    client.on('data', (data) => {
        console.log('\nDNS Server Response:');
        console.log(data.toString());

        client.end();
        rl.close();
    });

    client.on('error', (err) => {
        console.log('Connection Error:', err.message);
        rl.close();
    });
});
