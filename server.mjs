import { createServer } from 'node:http';
import { readFile, readdir } from 'node:fs/promises';
import { extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = new URL('./public/', import.meta.url);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8'
};
const files = new Set((await readdir(root, {withFileTypes:true}))
  .filter(f => f.isFile() && Object.hasOwn(types, extname(f.name)))
  .map(f => f.name));

export function createBookServer() {
  return createServer(async (req, res) => {
    if (!['GET', 'HEAD'].includes(req.method)) {
      res.writeHead(405, {Allow:'GET, HEAD'}).end();
      return;
    }
    const path = req.url.split('?')[0];
    const name = path === '/' ? 'index.html' : path.slice(1);
    if (!files.has(name)) {
      res.writeHead(404).end('Not found');
      return;
    }
    try {
      const data = await readFile(new URL(name, root));
      res.writeHead(200, {
        'Content-Type': types[extname(name)],
        'Content-Length': data.length,
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff'
      });
      res.end(req.method === 'HEAD' ? undefined : data);
    } catch {
      res.writeHead(500).end('Could not read the requested file.');
    }
  });
}

if (fileURLToPath(import.meta.url) === process.argv[1]) {
  const host = process.env.HOST || '127.0.0.1';
  const port = Number(process.env.PORT || 4173);
  const server = createBookServer();
  server.listen(port, host, () => console.log('Molly’s coupon book at http://' + host + ':' + server.address().port));
}
