import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { imageNames, parseCsv } from './build.mjs';

const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];

function check(label, condition, detail = '') {
  if (!condition) {
    failures.push(`${label}${detail ? `: ${detail}` : ''}`);
    console.error(`FAIL  ${label}${detail ? ` — ${detail}` : ''}`);
  } else {
    console.log(`PASS  ${label}`);
  }
}

// 1. Required source files exist
const requiredFiles = ['source.html', 'index.html', 'styles.css', 'app.js', 'media-url-map.csv', 'IMAGE_INDEX.html', 'README.md'];
for (const file of requiredFiles) {
  check(`File exists: ${file}`, fs.existsSync(path.join(project, file)));
}

// 2. JavaScript syntax check (zero dependencies)
const appJs = fs.readFileSync(path.join(project, 'app.js'), 'utf8');
try {
  new Function(appJs);
  check('app.js syntax valid', true);
} catch (err) {
  check('app.js syntax valid', false, err.message);
}

// 3. All required images exist and are non-empty
for (const img of [...imageNames, 'axa-logo.svg']) {
  const full = path.join(project, 'images', img);
  const ok = fs.existsSync(full) && fs.statSync(full).size > 0;
  check(`Image exists: images/${img}`, ok);
}

// 4. HTML internal anchors resolve to real element IDs and IDs are unique
const sourceHtml = fs.readFileSync(path.join(project, 'source.html'), 'utf8');
const ids = [...sourceHtml.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
const idSet = new Set();
const dupIds = [];
for (const id of ids) {
  if (idSet.has(id)) dupIds.push(id);
  idSet.add(id);
}
check('Unique HTML IDs in source.html', dupIds.length === 0, dupIds.join(', '));

const hrefs = [...sourceHtml.matchAll(/\bhref="#([^"]+)"/g)].map(m => m[1]);
const brokenAnchors = [...new Set(hrefs.filter(id => !idSet.has(id)))];
check('All internal #anchor links resolve', brokenAnchors.length === 0, brokenAnchors.join(', '));

// 5. All local image references in source.html exist on disk
const imgRefs = [...sourceHtml.matchAll(/\bsrc="images\/([^"]+)"/g)].map(m => m[1]);
const missingRefs = [...new Set(imgRefs.filter(name => !fs.existsSync(path.join(project, 'images', name))))];
check('All source.html image references exist', missingRefs.length === 0, missingRefs.join(', '));

// 6. Official AXA SVG logo present and media-url-map.csv valid
check('Inline AXA SVG logo present', sourceHtml.includes('fill="#00008F"') && sourceHtml.includes('fill="#FF1721"'));

const csvRows = parseCsv(fs.readFileSync(path.join(project, 'media-url-map.csv'), 'utf8'));
check('media-url-map.csv header valid', csvRows[0]?.join(',') === 'filename,public_url');
check(`media-url-map.csv tracks all ${imageNames.length} images`, csvRows.length - 1 === imageNames.length);

// 7. Reduced-motion & GHL wrapper reset rules present in styles.css
const cssText = fs.readFileSync(path.join(project, 'styles.css'), 'utf8');
check('styles.css includes GHL full-width resets', cssText.includes('.c-section') && cssText.includes('.c-custom-code'));
check('styles.css includes prefers-reduced-motion fallback', cssText.includes('prefers-reduced-motion: reduce'));

if (failures.length > 0) {
  console.error(`\nAXA verification failed (${failures.length} issue(s)).`);
  process.exit(1);
}
console.log('\nAXA verification passed.');
