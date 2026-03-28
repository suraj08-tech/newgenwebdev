const http = require("http");
const fs = require("fs");
const path = require("path");

const port = 3000;

const server = http.createServer((req, res) => {
    const FilePath = path.join(__dirname, req.url === "/" ? "todo.js" : req.url);
    console.log(`Requested URL: ${req.url}, Resolved File Path: ${FilePath}`);
    const ExtName = String(path.extname(FilePath).toLowerCase());

    const MYExtension = {
        '.html': 'text/html',
        '.js': 'text/javascript',
        '.css': 'text/css',
        '.json': 'application/json',
        '.png': 'image/png',
    };

    const ContentType = MYExtension[ExtName] || 'application/octet-stream';

    fs.readFile(FilePath, (error, content) => {
        if (error) {
            if (error.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/javascript' });
                res.end('404: File Not Found');
            } else {
                res.writeHead(500);
                res.end(`Server Error: ${error.code}`);
            }
        } else {
            res.writeHead(200, { 'Content-Type': ContentType });
            res.end(content, 'utf-8');
        }
    });
});


server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`Port ${port} is already in use. Try a different port.`);
    } else {
        console.error('Server error:', err.message);
    }
    process.exit(1);
});

server.listen(port, () => {
    console.log(`Server is listening on http://localhost:${port}`);
});