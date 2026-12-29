// Serves the chef registration portal on http://localhost:5180/  Run: node portal-assets/serve.js
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..'), port = 5180;
const page = 'Mani ruchi chef registration portal.html';
const types = { '.html': 'text/html; charset=utf-8', '.jpeg': 'image/jpeg', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/' + page;
  const file = path.resolve(root, '.' + p);
  // Only the portal page and its assets folder are served.
  const allowed = file === path.join(root, page) || (file.startsWith(path.join(root, 'portal-assets') + path.sep) && types[path.extname(file).toLowerCase()]);
  if (!allowed) { res.writeHead(404); return res.end('Not found'); }
  fs.readFile(file, (e, data) => {
    if (e) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': types[path.extname(file).toLowerCase()], 'Cache-Control': 'no-store' });
    res.end(data);
  });
}).listen(port, '127.0.0.1', () => console.log('ready http://localhost:' + port + '/'));
