# J&Z Bubble’Fresh Laundry Shop

> **Live Preview:** [Open Deployed Site](https://link.o2m8solutions.com/preview/LfD3N5Wis364bgTZO0dy)

One-page local business website for **J&Z Bubble’Fresh Laundry Shop** (Lerma Street, Barangay Bañadero, Legazpi, Philippines). Built with a fresh green/aqua visual identity, circular washer-window framing, authentic shop photography, and zero external runtime dependencies.

---

## Key Features

- **Wash / Dry / Fold Service Explorer**: Interactive selector dynamically updating service descriptions and real storefront imagery read from mapped DOM attributes.
- **Local Laundry Inquiry Composer**: Prepares formatted inquiry text for the customer to copy (with manual-selection fallback) and send directly via the shop's official Facebook page—without faking form submissions or CRM writes.
- **Accessible Native FAQs & Navigation**: Semantic `<details>` disclosures and keyboard-friendly responsive navigation (`Escape` to close, collapsed tablet breakpoint through `900px`).
- **Opt-In & Reduced-Motion Choreography**: Automatic hero shutter, gentle framing drift, and scroll reveals that honor `prefers-reduced-motion` while supporting explicit `?motion=on` previewing.
- **Self-Contained Typography**: Embedded **Pilcrow Rounded** headings paired with **DM Sans** body typography.

## Tech Stack

- **Frontend**: Semantic HTML5 (`source.html` -> `index.html`), CSS3 (`styles.css`), vanilla JavaScript (`app.js`)
- **Typography**: Pilcrow Rounded (`assets/fonts/pilcrow-*.woff2`) and DM Sans (`assets/fonts/dm-sans.woff2`)
- **Build & Tooling**: Zero-dependency Node.js scripts (`tools/serve.mjs`, `tools/build.mjs`, `tools/verify.mjs`) and Python CDN verification helpers

## Local Preview

Requires **Node.js** (no npm packages needed). From the `jz-bubblefresh/` directory:

```powershell
node tools/serve.mjs
```

Open `http://127.0.0.1:4186/?motion=on` (press `Ctrl+C` to stop). Set `JZ_PORT` to override the default port.

## Edit, Rebuild, and Verify

Edit `source.html`, `styles.css`, and `app.js`, then rebuild and verify:

```powershell
# Rebuild index.html, IMAGE_INDEX.html, and preview snippets
node tools/build.mjs

# Run all 7 automated source, anchor, syntax, and CSV mapping checks
node tools/verify.mjs
```

All five media URLs in `media-url-map.csv` are mapped to verified public HTTPS CDN assets. Generated builder output (`gohighlevel/`), simulation files, and temporary QA folders (`qa/`) remain gitignored.

## Scope & Documentation

- The inquiry composer runs locally in the browser; no backend database, payment processor, or CRM integration is included.
- See [PRODUCT.md](PRODUCT.md), [DESIGN.md](DESIGN.md), [BUILD_NOTES.md](BUILD_NOTES.md), and [QA_REPORT.md](QA_REPORT.md) for product constraints, design rationale, and browser verification evidence.

## Asset & Font Attribution

Brand logo and storefront photographs belong to **J&Z Bubble’Fresh Laundry Shop** (provenance recorded in `reference/assets.json`). Font notices are preserved under `assets/fonts/FONT_SOURCE.md` and `assets/fonts/dmsans-OFL.txt`.
