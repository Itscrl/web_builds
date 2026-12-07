# Warlock’s Ultimate — The Grill Spell

> **Live Preview:** [Open Deployed Site](https://link.o2m8solutions.com/preview/m58HABcWrUe4b1I2vpH7)

One-page brand website for **Warlock’s Ultimate Grill House** (Albay, Philippines). Designed with a dark charcoal, deep wine, and antique gold palette, arched food photography, ceremonial display typography, CSS firelight, orbital seal motion, and a capped canvas ember particle system—with zero external runtime dependencies.

---

## Key Features

- **Filterable Six-Item Signature Menu**: Category filtering across **Smoke** (3 items), **Grill** (1 item), and **Extras** (2 items) featuring authentic photography of smoked ribs, smoked belly, crispy belly, white BBQ, bacon roses, and sides.
- **Session Feast Shortlist**: Interactive browser-local shortlist with item quantity controls, subtotal calculation, session persistence across reloads, copy-to-clipboard summary with manual fallback, and direct links to the official order form and Facebook page.
- **Customer Feedback Lightbox**: Six-screenshot customer review gallery with keyboard navigation, wraparound cycling, and full-image inspection.
- **Firelight & Canvas Ember Motion**: Atmospheric CSS firelight, orbital seal geometry, and a visibility-aware capped HTML5 Canvas ember animation that pauses off-screen and respects `prefers-reduced-motion` (with `?motion=on` opt-in support).
- **Self-Contained Static Runtime**: 32 optimized WebP images and self-hosted webfonts (`arimo.woff2`, `bebas-neue.woff2`) plus custom `404.html` and `_redirects` rules.

## Tech Stack

- **Frontend**: Semantic HTML5 (`index.html`, `404.html`), CSS3 (`styles.css`, `redesign.css`), vanilla ES JavaScript (`app.js`)
- **Typography**: Self-hosted **Bebas Neue** and **Arimo** (`assets/site/`)
- **Build & Tooling**: Node.js scripts (`tools/serve.mjs`, `tools/build.mjs`, `tools/check.mjs`)

## Local Preview

Requires **Node.js** (no npm packages required). From the `warlocksultimate/` directory:

```powershell
node tools/serve.mjs
# or: npm run dev
```

Open `http://127.0.0.1:4184/` (press `Ctrl+C` to stop). Pass `--port <number>` to override the default port.

## Build and Verify

```powershell
# Run automated ID, local asset, 6-item menu, feedback gallery, and syntax checks
node tools/check.mjs

# Package standalone static assets into dist/
node tools/build.mjs

# Preview the packaged dist/ output locally
node tools/serve.mjs --root dist
```

Generated `dist/` output, builder snippets (`gohighlevel/`), and delivery ZIP archives are excluded from version control.

## Scope & Documentation

- The Feast shortlist is session-local and does not place orders, process payments, or write to a CRM backend; customers confirm final prices and availability via the official order form or Facebook page.
- See [REDESIGN_NOTES.md](REDESIGN_NOTES.md), [DESIGN_REVIEW.md](DESIGN_REVIEW.md), and [QA_REPORT.md](QA_REPORT.md) for redesign decisions and browser QA evidence.

## Asset Attribution

All menu photography, mascot artwork, and customer feedback screenshots belong to **Warlock’s Ultimate Grill House** (asset provenance preserved in `reference/asset-manifest.json` and `reference/optimized-assets.json`).
