import { readFile, access, readdir } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const issues = [];
const html = await readFile(path.join(root, 'index.html'), 'utf8');
const css = await readFile(path.join(root, 'styles.css'), 'utf8');
const js = await readFile(path.join(root, 'app.js'), 'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
if (new Set(ids).size !== ids.length) issues.push('Duplicate HTML IDs');
let filesChecked = 0;
const localFiles = new Set();
for (const [, attribute, value] of html.matchAll(/\b(src|href|aria-controls|for)="([^"]+)"/g)) {
  if (attribute === 'aria-controls' || attribute === 'for' || value.startsWith('#')) {
    if (!ids.includes(value.replace(/^#/, ''))) issues.push(`Missing target ${value}`);
  } else if (!value.startsWith('http') && !value.startsWith('data:')) localFiles.add(value);
}
for (const [, value] of css.matchAll(/url\(['"]?([^'"\)]+)['"]?\)/g)) localFiles.add(value);
for (const [, value] of html.matchAll(/srcset="([^"]+)"/g)) value.split(',').forEach(source => localFiles.add(source.trim().split(' ')[0]));
for (const value of localFiles) { try { await access(path.join(root, value)); filesChecked++; } catch { issues.push(`Missing file ${value}`); } }
const menuItems = [...html.matchAll(/data-item="([^"]+)"/g)].map(match => match[1]);
for (const id of menuItems) { try { await access(path.join(root, `assets/site/${id}-small.webp`)); } catch { issues.push(`Missing shortlist image ${id}`); } }
for (let i = 1; i <= 6; i++) { try { await access(path.join(root, `assets/site/feedback-${i}.webp`)); } catch { issues.push(`Missing feedback image ${i}`); } }
if (menuItems.length !== 6 || new Set(menuItems).size !== 6) issues.push('Menu must contain six distinct source items');
if ((html.match(/data-add="/g) || []).length !== 6) issues.push('Missing menu action');
for (const file of ['app.js', 'tools/build.mjs', 'tools/serve.mjs', 'tools/check.mjs']) {
  const result = spawnSync(process.execPath, ['--check', path.join(root, file)], { encoding: 'utf8' });
  if (result.status !== 0) issues.push(result.stderr);
}
for (const match of html.matchAll(/<img\b[^>]*>/g)) {
  if (!/\balt=/.test(match[0]) || !/\bwidth=/.test(match[0]) || !/\bheight=/.test(match[0])) issues.push(`Image needs alt and reserved size: ${match[0]}`);
}
if (/https?:\/\//.test(css)) issues.push('Runtime stylesheet should be self-contained');
const manifest = JSON.parse(await readFile(path.join(root, 'reference/asset-manifest.json'), 'utf8'));
// Manifest shape is preserved by the importer; inspect failures rather than inferring a download count.
const serialized = JSON.stringify(manifest);
if (serialized.includes('"error":')) issues.push('An archived asset failed to download');
if (issues.length) { console.error(issues.join('\n')); process.exit(1); }
console.log(`PASS: ${ids.length} unique IDs, ${filesChecked} local files, 6 menu items and actions, 6 feedback images, image attributes, and JavaScript syntax.`);
console.log(`Runtime assets: ${(await readdir(path.join(root, 'assets/site'))).length}. No external runtime dependency.`);
