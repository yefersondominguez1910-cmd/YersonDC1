const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const tipos = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
};

http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  const rel = url === '/' ? 'index.html' : url.replace(/^\/+/, '');
  const archivo = path.resolve(root, rel);
  if (!archivo.startsWith(root)) {
    res.writeHead(403).end();
    return;
  }
  fs.readFile(archivo, (error, datos) => {
    if (error) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, { 'Content-Type': tipos[path.extname(archivo)] ?? 'application/octet-stream' });
    res.end(datos);
  });
}).listen(4173, '127.0.0.1', () => console.log('Servidor local en http://127.0.0.1:4173'));
