# Djai — Visual Artist Portfolio

> **Live Preview:** [Open Deployed Site](https://link.o2m8solutions.com/preview/95SwRK7AvSA6G3zMZWCi)

Static one-page portfolio for **Djai**, a visual artist from Albay showcasing paintings, murals, wearable art, and art objects. Built with zero-dependency HTML, CSS, and vanilla JavaScript.

---

## Key Features

- **Curated 10-Piece Catalog**: Three paintings, two murals, two wearable art pieces, and three art objects served as optimized WebP assets (`images/01-painting.webp` through `images/10-object.webp`).
- **Interactive Category Filtering**: Client-side filtering across all four artwork disciplines with live status updates.
- **Accessible Lightbox Viewer**: Full-image modal dialog supporting keyboard navigation (`ArrowLeft`, `ArrowRight`, `Escape`), focus containment, and focus restoration.
- **Light & Dark Theme Persistence**: Remembers user appearance choice across reloads with early head theme initialization to prevent flash of unstyled content.
- **Responsive Navigation & Motion Preferences**: Mobile menu with `aria-expanded` state management and `prefers-reduced-motion` support.
- **Pure Static Architecture**: Zero npm dependencies, no backend/database, and direct external contact links to the artist's real destinations.

## Tech Stack

- **Frontend**: Semantic HTML5, modular CSS3 (custom properties, responsive grid, embedded Fraunces & DM Sans fonts), vanilla ES JavaScript
- **Build & Tooling**: Node.js native scripts (`tools/prepare-assets.mjs`, `tools/serve.mjs`, `tools/build-ghl.mjs`, `tools/verify.mjs`)
- **Deployment Target**: O2M8 / GoHighLevel custom-code release pipeline and standard static hosting

## Local Preview

Requires **Node.js** (no package installation needed). From the `djai/` directory:

```powershell
node tools/serve.mjs
```

Open `http://127.0.0.1:4197` (press `Ctrl+C` to stop). Set `DJAI_PORT` to use a custom port.

## Edit, Rebuild, and Verify

Edit page markup in `source/body.html`, head script in `source/head.html`, styling in `styles.css`, and interaction logic in `script.js`.

```powershell
# Rebuild standalone index.html from source templates
node tools/prepare-assets.mjs

# Run all 8 automated source and deployment-mapping checks
node tools/verify.mjs
```

The verifier validates the 10-image catalog, category counts, one-page anchor integrity, caption conventions, CSV media mapping, and rejection of missing, duplicate, or unsafe URLs.

## Scope & Documentation

- This static showcase has no inquiry database, booking backend, payment processor, or CRM integration.
- See [docs/CASE_STUDY.md](docs/CASE_STUDY.md) for engineering decisions, verification history, and Chrome browser review evidence.
- Builder handoff outputs (`gohighlevel/`), temporary QA scratch folders (`qa/`), and delivery ZIP archives are excluded from version control.

## Artwork & Font Attribution

All artwork belongs to **Djai**. Public portfolio display was approved for this project; this repository does not grant a blanket reuse license over the artwork. See `reference/asset-provenance.json`, `reference/artwork-data.json`, and font licenses under `reference/licenses/` (`dmsans-OFL.txt`, `fraunces-OFL.txt`).
