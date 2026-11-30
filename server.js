
const net = require('net');
const dns = require('dns');

const HOST = '127.0.0.1';
const PORT = 5000;

const server = net.createServer((socket) => {
    console.log('Client connected:', socket.remoteAddress);

    socket.on('data', (data) => {
        const domain = data.toString().trim();

        console.log('Received domain:', domain);

        dns.lookup(domain, (err, address) => {
            let response;

            if (err) {
                response = 'Error: Domain not found!';
            } else {
                response = `Domain: ${domain}\nIP Address: ${address}`;
            }

            socket.write(response);
            console.log('Response sent:', response);
        });
    });

    socket.on('end', () => {
        console.log('Client disconnected');
    });
});

server.listen(PORT, HOST, () => {
    console.log(`DNS Server running at ${HOST}:${PORT}`);
});
