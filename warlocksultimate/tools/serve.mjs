import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const value = (flag, fallback) => args.includes(flag) ? args[args.indexOf(flag) + 1] : fallback;
const root = path.resolve(project, value('--root', '.'));
const port = Number(value('--port', '4184'));
const qa = args.includes('--qa');
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.webp': 'image/webp', '.jpg': 'image/jpeg',
  '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };

const server = http.createServer(async (req, res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
  catch { res.writeHead(400).end('Bad request'); return; }
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405).end(); return; }
  if (['/menu', '/menu/'].includes(pathname)) { res.writeHead(301, {Location:'/#menu'}).end(); return; }
  if (['/order-now', '/order-now/'].includes(pathname)) { res.writeHead(302, {Location:'https://form.jotform.com/252798613509165'}).end(); return; }
  if (['/feedback', '/feedback/'].includes(pathname)) { res.writeHead(301, {Location:'/#feedback'}).end(); return; }
  const requested = pathname === '/' ? '/index.html' : pathname;
  const target = path.resolve(root, '.' + requested);
  const publicAsset = requested.startsWith('/assets/site/') && target.startsWith(path.join(root, 'assets/site') + path.sep);
  const allowed = ['/index.html','/styles.css','/app.js','/404.html'].includes(requested) || publicAsset || (qa && ['/qa/a11y.html','/qa/axe.min.js','/qa/run-a11y.js'].includes(requested));
  try {
    if (!allowed || !target.startsWith(root + path.sep) || !(await stat(target)).isFile()) throw new Error('Not found');
    const body = await readFile(target);
    res.writeHead(200, { 'Content-Type': mime[path.extname(target)] || 'application/octet-stream',
      'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
    res.end(req.method === 'HEAD' ? undefined : body);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    try { res.end(await readFile(path.join(root, '404.html'))); }
    catch { res.end('Page not found'); }
  }
});
server.listen(port, '127.0.0.1', () => console.log(`Local: http://127.0.0.1:${port}/`));
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.close(() => process.exit(0)));
