# RessuKicks — Sneaker & Footwear Restoration Studio

> **Live Preview:** [Open Deployed Site](https://link.o2m8solutions.com/preview/aZLLfAwOOA27NgqlJRj6)

Responsive one-page shoe-restoration website built for **RessuKicks**, replacing slow embedded Canva presentations with fast, accessible, local before-and-after image comparisons. Engineered with buildless HTML, CSS, and vanilla JavaScript—zero frameworks, zero external runtime dependencies.

---

## Key Features

- **Interactive Before/After Restoration Slider**: Keyboard-accessible range comparison across four restoration services (**Deep Clean**, **Full Reglue**, **Repaint**, and **Sole Whitening**) with previous/next angle cycling.
- **Service-Specific Assessment Composer**: Native `<dialog>` modal that preselects the chosen service, formats shoe details locally in browser memory, copies to clipboard (with manual-selection fallback), and links directly to RessuKicks' Facebook page.
- **Responsive Asset Variants**: 43 optimized WebP assets (`assets/site/`) with full-size and `-small` variants for crisp, fast loading across desktop and mobile viewports.
- **Static Host Routing Support**: Includes custom `404.html` and `_redirects` rules to preserve legacy `/services` and `/contact-us` paths.
- **Calm Studio Aesthetic**: Warm paper surfaces, espresso ink, muted terracotta accents, olive portfolio section, and zero external font network overhead.

## Tech Stack

- **Frontend**: Semantic HTML5 (`index.html`, `404.html`), CSS3 (`styles.css`), vanilla ES JavaScript (`app.js`)
- **Typography**: System font stack (zero third-party font requests)
- **Build & Tooling**: Node.js scripts (`tools/serve.mjs`, `tools/build.mjs`, `tools/check.mjs`)

## Local Preview

Requires **Node.js** (no npm install required). From the `ressukicks/` directory:

```powershell
node tools/serve.mjs
# or: npm run dev
```

Open `http://127.0.0.1:4173/` (press `Ctrl+C` to stop).

## Build and Verify

```powershell
# Run automated HTML ID, local reference, portfolio pair, and syntax checks
node tools/check.mjs

# Package standalone static assets into dist/
node tools/build.mjs

# Preview the packaged dist/ output locally
node tools/serve.mjs --root dist
```

Generated `dist/` output, raw Canva downloads, and delivery ZIP archives are excluded from version control.

## Scope & Documentation

- Assessment details remain strictly in page memory; no booking database, payment processor, analytics, or backend form submission is implemented.
- See [BUILD_NOTES.md](BUILD_NOTES.md) and [QA_REPORT.md](QA_REPORT.md) for source decisions and browser QA evidence.

## Asset Attribution

All restoration photographs and brand logos belong to **RessuKicks**, with slide pairing order preserved in `reference/presentation-slides.json`.
