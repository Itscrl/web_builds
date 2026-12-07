import { readFile, access } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const issues = [];
const html = await readFile(path.join(root, 'index.html'), 'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
if (new Set(ids).size !== ids.length) issues.push('Duplicate HTML IDs');
let checked = 0;
for (const [, attribute, value] of html.matchAll(/\b(src|href|aria-controls|for)="([^"]+)"/g)) {
  if (attribute === 'aria-controls' || attribute === 'for' || value.startsWith('#')) {
    const target = value.replace(/^#/, '');
    if (!ids.includes(target)) issues.push(`Missing target: ${value}`);
  } else if (!value.startsWith('http') && !value.startsWith('data:')) {
    try { await access(path.join(root, value)); checked++; }
    catch { issues.push(`Missing file: ${value}`); }
  }
}
const archive = JSON.parse(await readFile(path.join(root, 'reference/presentation-slides.json'), 'utf8'));
for (const [service, slides] of Object.entries(archive)) {
  if (slides.length % 2) issues.push(`Unpaired portfolio: ${service}`);
  for (let i=1; i<=slides.length; i++) {
    for (const suffix of ['', '-small']) {
      try { await access(path.join(root, `assets/site/${service}-${i}${suffix}.webp`)); checked++; }
      catch { issues.push(`Missing generated portfolio asset: ${service} ${i}${suffix}`); }
    }
  }
}
for (const file of ['app.js','tools/build.mjs','tools/serve.mjs']) {
  const syntax = spawnSync(process.execPath, ['--check', path.join(root, file)], {encoding:'utf8'});
  if (syntax.status !== 0) issues.push(syntax.stderr);
}
if (issues.length) { console.error(issues.join('\n')); process.exit(1); }
console.log(`PASS: ${ids.length} unique HTML IDs; ${checked} local asset references; all presentation photos prepared; JavaScript syntax valid.`);
