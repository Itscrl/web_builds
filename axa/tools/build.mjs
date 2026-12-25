import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const imageNames = [
  'family-hero.webp',
  'family-planning.webp',
  'unit-head.webp',
  'team-office.webp',
  'team-session.webp',
  'team-advisors.webp',
  'ascendra-crest.webp',
  'ascendra-logo.webp'
];

export function parseCsv(raw) {
  const s = raw.replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let cell = '';
  let quote = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '"') {
      if (quote && s[i + 1] === '"') {
        cell += '"';
        i++;
      } else {
        quote = !quote;
      }
    } else if (c === ',' && !quote) {
      row.push(cell);
      cell = '';
    } else if (/[\r\n]/.test(c) && !quote) {
      if (c === '\r' && s[i + 1] === '\n') i++;
      row.push(cell);
      if (row.some(Boolean)) rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += c;
    }
  }
  if (quote) throw new Error('Unclosed CSV quote in media-url-map.csv');
  if (cell || row.length) {
    row.push(cell);
    if (row.some(Boolean)) rows.push(row);
  }
  return rows;
}

export function build({ release = false } = {}) {
  const mapPath = path.join(project, 'media-url-map.csv');
  if (!fs.existsSync(mapPath)) {
    fs.writeFileSync(mapPath, 'filename,public_url\n' + imageNames.map(n => `${n},`).join('\n') + '\n');
  }

  const [header, ...rows] = parseCsv(fs.readFileSync(mapPath, 'utf8'));
  if (!header || header.join(',') !== 'filename,public_url') {
    throw new Error('Keep filename,public_url header in media-url-map.csv');
  }

  const urls = new Map();
  for (const row of rows) {
    if (row.length !== 2) throw new Error('Exactly two CSV columns required in media-url-map.csv');
    const [name, val] = row.map(x => x.trim());
    if (!imageNames.includes(name) || urls.has(name)) {
      throw new Error(`Unknown or duplicate image row: ${name}`);
    }
    if (val) {
      let parsed;
      try {
        parsed = new URL(val);
      } catch {
        throw new Error(`Invalid URL for ${name}: ${val}`);
      }
      if (
        parsed.protocol !== 'https:' ||
        parsed.username ||
        parsed.password ||
        parsed.hash ||
        /[\s<>"'`\\]/.test(val) ||
        parsed.hostname === 'app.gohighlevel.com'
      ) {
        throw new Error(`Use a public HTTPS media URL for ${name}`);
      }
    }
    urls.set(name, val);
  }

  if (urls.size !== imageNames.length) {
    throw new Error(`Keep all ${imageNames.length} image rows in media-url-map.csv`);
  }

  const missing = [...urls.entries()].filter(([, v]) => !v).map(([k]) => k);
  if (release && missing.length > 0) {
    throw new Error(`Release blocked: ${missing.length} media URL(s) missing (${missing.join(', ')}). Existing ready files unchanged.`);
  }

  const source = fs.readFileSync(path.join(project, 'source.html'), 'utf8');
  const styles = fs.readFileSync(path.join(project, 'styles.css'), 'utf8');
  const appJs = fs.readFileSync(path.join(project, 'app.js'), 'utf8');

  const axaFavicon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'%3E%3Crect width='120' height='120' fill='%2300008F'/%3E%3Cpolygon points='108.5,0 117.5,0 51,103 42,103' fill='%23FF1721'/%3E%3Cg fill='%23FFFFFF'%3E%3Cpath d='M6 103 L29.5 58 L39.5 58 L43 103 L34 103 L33.2 92 L19.6 92 L15 103 Z M22.6 84.8 L32.6 84.8 L31.6 69.2 Z'/%3E%3Cpolygon points='50.5,58 60,58 76.5,103 67,103'/%3E%3Cpolygon points='71,58 80,58 51,103 42,103'/%3E%3Cpath d='M77 103 L100.5 58 L110.5 58 L114 103 L105 103 L104.2 92 L90.6 92 L86 103 Z M93.6 84.8 L103.6 84.8 L102.6 69.2 Z'/%3E%3C/g%3E%3C/svg%3E";

  const headTracking = [
    `<link rel="icon" type="image/svg+xml" href="${axaFavicon}">`,
    '<link rel="preconnect" href="https://fonts.googleapis.com">',
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
    '<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Source+Serif+4:ital,opsz,wght@0,8..60,600;0,8..60,700;1,8..60,500;1,8..60,600&display=swap" rel="stylesheet">',
    '<script>if(new URLSearchParams(location.search).get("motion")==="on")document.documentElement.dataset.axaMotion="full";</script>'
  ].join('\n');

  const bodyTracking = `<script>\n${appJs}\n</script>`;

  const docTitle = 'AXA Ascendra Prime | Build Careers & Protect Lives';
  const docDesc = 'AXA Ascendra Prime under Blessed Life | My Life Beat Branch, led by Mary May Guerrero: building Financial Advisor careers and protecting families.';

  const wrapHtml = (bodyContent, cssBlock, jsBlock) => `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#00008F">
  <title>${docTitle}</title>
  <meta name="description" content="${docDesc}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${docTitle}">
  <meta property="og:description" content="${docDesc}">
  ${headTracking}
  ${cssBlock}
</head>
<body>
${bodyContent}
${jsBlock}
</body>
</html>
`;

  // 1. Standalone local preview index.html
  fs.writeFileSync(
    path.join(project, 'index.html'),
    wrapHtml(source, '<link rel="stylesheet" href="styles.css">', '<script src="app.js" defer></script>')
  );

  // 2. Visual IMAGE_INDEX.html for Media Storage uploads
  const imgIndexHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>AXA Ascendra Prime — Media Upload Index</title>
  <style>
    body{font-family:system-ui,Segoe UI,sans-serif;margin:0;padding:32px;background:#EFF3FA;color:#0A1638}
    h1{margin:0 0 8px;color:#00008F}
    p{margin:0 0 24px;color:#33415C}
    main{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:20px}
    figure{margin:0;background:#fff;border-radius:12px;overflow:hidden;border:1px solid rgba(10,22,56,.1)}
    img{width:100%;height:200px;object-fit:cover;display:block;background:#07143A}
    figcaption{padding:14px;font-size:14px}
    code{display:block;font-weight:700;color:#00008F;margin-bottom:6px}
    .status{font-size:12px;font-weight:700;padding:3px 8px;border-radius:999px;display:inline-block}
    .ok{background:#E8F5EE;color:#0D5432}
    .pending{background:#FFF4E5;color:#7A4300}
  </style>
</head>
<body>
  <h1>AXA Ascendra Prime — Media Index</h1>
  <p>Upload any pending WebP images below into GoHighLevel Media Storage (folder: <code>axa-ascendra-prime</code>), then paste each public link into <code>media-url-map.csv</code>.</p>
  <main>
    ${imageNames.map(name => {
      const mapped = urls.get(name);
      return `<figure><img src="images/${name}" alt="${name}"><figcaption><code>${name}</code><span class="status ${mapped ? 'ok' : 'pending'}">${mapped ? 'Mapped in CSV' : 'Upload to GHL Media Storage'}</span></figcaption></figure>`;
    }).join('\n    ')}
  </main>
</body>
</html>
`;
  fs.writeFileSync(path.join(project, 'IMAGE_INDEX.html'), imgIndexHtml);

  // 3. Build mapped HTML (for preview or release)
  let mappedHtml = source;
  for (const [name, url] of urls) {
    if (url) {
      mappedHtml = mappedHtml.replaceAll(`images/${name}`, url.replaceAll('&', '&amp;'));
    }
  }

  const targetOut = path.join(project, 'gohighlevel', release ? 'ready' : 'preview');
  fs.mkdirSync(targetOut, { recursive: true });
  fs.writeFileSync(path.join(targetOut, '01-HOME-HTML.html'), mappedHtml);
  fs.writeFileSync(path.join(targetOut, '02-HOME-CSS.css'), styles);
  fs.writeFileSync(path.join(targetOut, '03-SETTINGS-HEAD.html'), headTracking + '\n');
  fs.writeFileSync(path.join(targetOut, '04-SETTINGS-BODY.html'), bodyTracking + '\n');
  fs.writeFileSync(
    path.join(targetOut, 'BUILD_STATUS.txt'),
    `${release ? 'RELEASE: All Media Storage URLs supplied; verify public access in incognito.' : 'LOCAL PREVIEW ONLY: Map pending images in media-url-map.csv or use gohighlevel/instant-paste/ for immediate pitch demos.'}\nMissing URLs: ${missing.length}${missing.length ? ` (${missing.join(', ')})` : ''}\nBuilt: ${new Date().toISOString()}\n`
  );

  // 4. Build INSTANT-PASTE GHL bundle (works immediately on paste with ZERO prior uploads!)
  let instantHtml = source;
  for (const [name, url] of urls) {
    if (url) {
      instantHtml = instantHtml.replaceAll(`images/${name}`, url.replaceAll('&', '&amp;'));
    } else {
      const imgBuf = fs.readFileSync(path.join(project, 'images', name));
      const dataUri = `data:image/webp;base64,${imgBuf.toString('base64')}`;
      instantHtml = instantHtml.replaceAll(`images/${name}`, dataUri);
    }
  }

  const instantDir = path.join(project, 'gohighlevel', 'instant-paste');
  fs.mkdirSync(instantDir, { recursive: true });
  fs.writeFileSync(path.join(instantDir, '01-HOME-HTML.html'), instantHtml);
  fs.writeFileSync(path.join(instantDir, '02-HOME-CSS.css'), styles);
  fs.writeFileSync(path.join(instantDir, '03-SETTINGS-HEAD.html'), headTracking + '\n');
  fs.writeFileSync(path.join(instantDir, '04-SETTINGS-BODY.html'), bodyTracking + '\n');

  // Also provide a SINGLE-ELEMENT all-in-one paste snippet for ultra-fast GHL pitch deployment
  const allInOne = [
    '<!-- AXA Ascendra Prime — Single-Element All-In-One GoHighLevel Paste File -->',
    headTracking,
    '<style>',
    styles,
    '</style>',
    instantHtml,
    bodyTracking
  ].join('\n');
  fs.writeFileSync(path.join(instantDir, 'ALL-IN-ONE-SINGLE-ELEMENT.html'), allInOne);
  fs.writeFileSync(
    path.join(instantDir, 'BUILD_STATUS.txt'),
    `INSTANT-PASTE READY FOR GOHIGHLEVEL: Zero prior uploads required.\n- Uses LeadConnector CDN for family-hero.webp and family-planning.webp\n- Inlines the 4 compact Legazpi team WebP photos (${missing.join(', ') || 'none'})\n- For final production after deal lock-in, upload images/ to GHL Media Storage and run BUILD_O2M8_RELEASE.cmd\nBuilt: ${new Date().toISOString()}\n`
  );

  // 5. GoHighLevel Wrapper Simulation HTML (tests GHL full-width reset rules locally)
  const ghlSimBody = `<div class="hl_page-creator--content"><div class="c-section" style="max-width:960px;padding:48px;margin:0 auto;background:#d9dee8"><div class="inner"><div class="c-row"><div class="c-column"><div class="c-custom-code">${instantHtml}</div></div></div></div></div></div>`;
  fs.writeFileSync(
    path.join(project, 'gohighlevel-simulation.html'),
    wrapHtml(ghlSimBody, `<style>${styles}</style>`, bodyTracking)
  );

  console.log(`${release ? 'Release' : 'Preview + Instant-Paste'} built cleanly.`);
  console.log(`Missing Media Storage URLs: ${missing.length}${missing.length ? ` (${missing.join(', ')})` : ''}`);
  console.log(`Instant-paste all-in-one size: ${(Buffer.byteLength(allInOne) / 1024).toFixed(1)} KB`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    build({ release: process.argv.includes('--release') });
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
  }
}
