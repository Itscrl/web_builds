import { cp, mkdir, copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'dist');
await mkdir(path.join(out, 'assets'), { recursive: true });
for (const name of ['index.html', 'styles.css', 'app.js', '404.html', '_redirects']) {
  await copyFile(path.join(root, name), path.join(out, name));
}
await cp(path.join(root, 'assets/site'), path.join(out, 'assets/site'), { recursive: true });
console.log(`Built static website: ${out}`);
console.log('Only website files are packaged; reference archives and tooling stay outside dist.');
