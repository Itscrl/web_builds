# PSMR Photography — Your Story. As It Felt.

> **Live Preview:** [Open Deployed Site](https://link.o2m8solutions.com/preview/iQrkW03mH7PkEr3TUrBi)

One-page editorial photography portfolio built for **PSMR Photography**. Designed with a warm ivory (`#F4F0E8`), deep olive (`#283D32`), and muted terracotta (`#9A4935`) palette, Fraunces serif display typography, staggered editorial layouts, and twelve curated photographs across four event categories.

---

## Key Features

- **Four-Category Curated Gallery**: Twelve optimized WebP photographs spanning **Weddings**, **Birthdays & Debuts**, **Private & Corporate Events**, and **Product & Business Shoots** (three curated works per category).
- **Interactive Filtering & Service Jump Links**: Category filters update the contact-sheet grid dynamically, while service rows jump directly to their corresponding category view.
- **Keyboard-Accessible Full-Image Lightbox**: Supports `ArrowLeft` / `ArrowRight` wraparound navigation, `Tab` focus trapping, `Escape` dismissal, focus restoration, and full-frame `object-fit: contain` inspection.
- **Builder-Safe Runtime Lifecycle**: Scoped CSS and abortable event listeners (`AbortController`) designed to initialize safely across standalone hosting and custom-code page-builder containers.
- **Reduced-Motion Respect & Opt-In Preview**: Smooth scroll reveals, decorative frame drift, and hover choreography honor `prefers-reduced-motion` while supporting explicit `?motion=on` previewing.
- **Direct External Inquiry Links**: Connects directly to PSMR's real Jotform booking form and official Facebook page with zero simulated CRM forms.

## Tech Stack

- **Frontend**: Semantic HTML5 (`source.html` -> `index.html` / `body.html`), CSS3 (`styles.css`), vanilla ES JavaScript (`app.js`)
- **Typography**: Self-hosted **Fraunces** (regular & italic) and **DM Sans** (`assets/fonts/`)
- **Build & Tooling**: Node.js scripts (`tools/serve.mjs`, `tools/build-ghl.mjs`, `tools/verify.mjs`) and Python assembly/media helpers (`tools/assemble.py`, `tools/import-media-map.py`, `tools/check-public-media.py`)

## Local Preview

Requires **Node.js** (zero npm dependencies). From the `psmr-photography/` directory:

```powershell
node tools/serve.mjs
# or: npm run dev
```

Open `http://127.0.0.1:4184/?motion=on` (press `Ctrl+C` to stop). Set `PSMR_PORT` to use a different port.

## Edit, Rebuild, and Verify

Edit `source.html`, `styles.css`, and `app.js`, then assemble and verify:

```powershell
# Regenerate index.html, body.html, and IMAGE_INDEX.html after markup edits
python tools/assemble.py

# Build local preview snippets and simulation page
node tools/build-ghl.mjs

# Run all 7 automated source, gallery, anchor, and CSV mapping checks
node tools/verify.mjs
```

All 12 public CDN URLs in `media-url-map.csv` are mapped and verified against local images. Generated deployment folders (`gohighlevel/`), simulation HTML, and temporary QA scratch folders (`qa/`) are excluded from version control.

## Scope & Documentation

- External inquiries open PSMR's live Jotform and Facebook destinations; no custom booking backend, payment gateway, or CRM write is implemented.
- See [BUILD_NOTES.md](BUILD_NOTES.md) and [QA_REPORT.md](QA_REPORT.md) for editorial design rationale and browser testing evidence.

## Photography & Font Attribution

All photographs belong to **PSMR Photography** and are displayed with portfolio approval (`reference/selected-images.json`). Font licenses are preserved under `assets/fonts/fraunces-OFL.txt` and `assets/fonts/dmsans-OFL.txt`.
