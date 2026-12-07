import { createServer } from 'node:http';
import { readFileSync, statSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const gameDir = resolve(fileURLToPath(new URL('./game', import.meta.url)));
const port = Number(process.env.PORT) || 8080;
const mime: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};

createServer((req, res) => {
  const urlPath = (req.url ?? '/').split('?')[0];
  const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  const filePath = resolve(join(gameDir, rel));

  // Path traversal guard
  if (!filePath.startsWith(gameDir + '/') && filePath !== gameDir) {
    res.writeHead(403).end('Forbidden');
    return;
  }
  try {
    if (!statSync(filePath).isFile()) throw new Error('Not a file');
    res.writeHead(200, { 'Content-Type': mime[extname(filePath)] ?? 'application/octet-stream' });
    res.end(readFileSync(filePath));
  } catch {
    res.writeHead(404).end('Not Found');
  }
}).listen(port, () => console.log(`Emberwick Light serving at http://localhost:${port}`));
