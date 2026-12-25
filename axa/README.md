# AXA Ascendra Prime — Legazpi Financial Advisory

> **Live Preview (with Animation On):** [Open Deployed Site](https://link.o2m8solutions.com/preview/e1iG8s0I500S4RsHWEg6?notrack=true&motion=on)

One-page financial advisory, career development, and consultation inquiry website for **AXA Ascendra Prime**—an Agency Unit under **Blessed Life | My Life Beat Branch | AXA Philippines**, led by **Unit Head Mary May Guerrero** (2F, GTS Bldg., Rizal St., Old Albay, Legazpi City, Philippines). Built around the positioning **Build People. Build Careers. Protect Lives.** with AXA’s official brand palette, transparent co-branded logos, authentic Legazpi team photography, compositor-only animations, and zero runtime dependencies.

---

## Key Features

- **Co-Branded AXA × Ascendra Prime Identity**: Crisp inline vector official AXA square logo paired with transparent WebP Ascendra Prime eagle crest and full emblem plaques across desktop and mobile.
- **Interactive 5-Pillar Knowledge Explorer**: Accessible ARIA `tablist` covering Health & Critical Illness, Life & Income Protection, Education & Milestones, Retirement & Wealth, and Financial Advisor Careers—with 1-click handoff into the consultation studio.
- **Interactive “5 Questions Before Choosing a Protection Plan” Checklist**: Adapted directly from AXA Ascendra Prime’s educational series; visitors check their priorities and carry them straight into their consultation brief.
- **Live Consultation Inquiry Studio**: Prepares a structured consultation brief (topic, name, mode, schedule, notes) with inline validation, clipboard copy + fallback selection, official Facebook Messenger handoff, dynamic `mailto:` link, and direct mobile call (`0969 572 7935`).
- **Compositor-Only Motion System**: Staggered hero entrance, progressive `IntersectionObserver` scroll reveals, pointer-gated hover lifts, mobile drawer slide, `prefers-reduced-motion` fallback, and `?motion=on` preview flag.
- **GoHighLevel Deployment Pipeline**: Includes full-width GHL wrapper resets, `media-url-map.csv` tracking, and `tools/build.mjs` generating both Media Storage (`--release`) and zero-upload `instant-paste` bundles.

## Tech Stack

- **Frontend**: Semantic HTML5 (`source.html` → `index.html`), CSS3 (`styles.css`), vanilla JavaScript (`app.js`)
- **Typography**: Source Serif 4 (display headings) + Plus Jakarta Sans (UI & body)
- **Build & Verification**: Zero-dependency Node.js scripts (`tools/serve.mjs`, `tools/build.mjs`, `tools/check.mjs`)

## Local Preview

Requires **Node.js 20+** (no npm install required). From the `axa/` directory:

```powershell
node tools/serve.mjs
```

Open `http://127.0.0.1:4190/?motion=on` (press `Ctrl+C` to stop). Set `AXA_PORT` to override the default port.

## Edit, Rebuild, and Verify

Edit `source.html`, `styles.css`, and `app.js`, then rebuild and verify:

```powershell
# Rebuild index.html, IMAGE_INDEX.html, and GoHighLevel paste snippets
node tools/build.mjs

# Run automated source, anchor, asset, CSV, and syntax checks
node tools/check.mjs
```

Generated GoHighLevel output (`gohighlevel/`), simulation wrappers (`gohighlevel-simulation.html`), and temporary QA screenshots (`qa/`) remain gitignored.

## Documentation

- [BUILD_NOTES.md](BUILD_NOTES.md) — Verified source facts, visual direction, and asset provenance
- [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) — Step-by-step GoHighLevel copy-paste & Media Storage guide
- [QA_REPORT.md](QA_REPORT.md) — Desktop (1440px), tablet (768px), mobile (375px / 320px), and live GHL verification evidence
