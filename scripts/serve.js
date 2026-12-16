// Tiny static server for local preview: `npm start` (PORT=9000 npm start
// to change the port). Browsers block fetch() and ES modules on file://
// URLs, so open the page through a server instead of double-clicking it.
//
// It listens on 127.0.0.1 only, so nobody else on your network can read the
// files. Set HOST=0.0.0.0 if you really want to preview from another device.
// Paths with a segment that starts with a dot (.git, .env) are never served.

import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
export const DEFAULT_HOST = '127.0.0.1';
export const DEFAULT_PORT = 8080;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.md': 'text/markdown; charset=utf-8',
};

function notFound(res) {
  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
}

async function handle(req, res) {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (pathname.split(/[\\/]/).some((segment) => segment.startsWith('.'))) {
      notFound(res);
      return;
    }
    let file = resolve(join(root, pathname));
    if (file !== root && !file.startsWith(root + sep)) {
      res.writeHead(403).end('Forbidden');
      return;
    }
    if ((await stat(file)).isDirectory()) file = join(file, 'index.html');
    const body = await readFile(file);
    res.writeHead(200, {
      'Content-Type': TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream',
      'Cache-Control': 'no-cache',
    });
    res.end(body);
  } catch {
    notFound(res);
  }
}

/** Starts the preview server. Resolves with the listening http.Server. */
export function startServer({ port, host } = {}) {
  const listenPort = port ?? (Number(process.env.PORT) || DEFAULT_PORT);
  const listenHost = host ?? (process.env.HOST || DEFAULT_HOST);
  const server = createServer(handle);
  return new Promise((done, fail) => {
    server.once('error', fail);
    server.listen(listenPort, listenHost, () => done(server));
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const server = await startServer();
  const { address, port } = server.address();
  console.log(`Preview: http://${address === '0.0.0.0' || address === '::' ? 'localhost' : address}:${port}/`);
}
