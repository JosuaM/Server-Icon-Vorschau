// Mini-Server ohne Abhängigkeiten: node server.mjs  (oder: npm start)
// Liefert die Seite aus und erzeugt /images.json live aus dem Ordner images/.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const IMG = /\.(png|jpe?g|gif|webp|svg|avif)$/i;
const types = { '.html': 'text/html; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp', '.avif': 'image/avif', '.json': 'application/json' };
const list = () => fs.readdirSync(path.join(root, 'images')).filter(f => IMG.test(f)).sort();

if (process.argv.includes('--build')) {            // schreibt images.json für statisches Hosting
  fs.writeFileSync(path.join(root, 'images.json'), JSON.stringify(list()));
  console.log('images.json geschrieben:', list().length, 'Bilder');
  process.exit(0);
}

const PASSWORD = process.env.PASSWORD;             // optional: PASSWORD=geheim npm start
http.createServer((req, res) => {
  if (PASSWORD) {
    const auth = (req.headers.authorization || '').split(' ')[1] || '';
    if (Buffer.from(auth, 'base64').toString().split(':')[1] !== PASSWORD) {
      res.writeHead(401, { 'WWW-Authenticate': 'Basic realm="Vorschau"' }); return res.end('Passwort nötig');
    }
  }
  const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (url === '/images.json') { res.writeHead(200, { 'Content-Type': 'application/json' }); return res.end(JSON.stringify(list())); }
  const file = path.join(root, url === '/' ? 'index.html' : url);
  const ok = file.startsWith(path.join(root, 'images') + path.sep) || file === path.join(root, 'index.html');
  if (!ok || !fs.existsSync(file)) { res.writeHead(404); return res.end('404'); }
  res.writeHead(200, { 'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}).listen(process.env.PORT || 3000, () => console.log('http://localhost:' + (process.env.PORT || 3000)));
