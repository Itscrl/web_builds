# Web Builds

[![Verify Web Builds](https://github.com/Itscrl/web_builds/actions/workflows/verify.yml/badge.svg)](https://github.com/Itscrl/web_builds/actions/workflows/verify.yml)
![Stack](https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20Vanilla%20JS-2f6f4e)
![Runtime Dependencies](https://img.shields.io/badge/Runtime%20Dependencies-0-1f4e79)
![Deployed Builds](https://img.shields.io/badge/Live%20Builds-6-9a4935)

A curated portfolio repository of deployed static client and showcase websites built by **Carl James Poopalaretnam ([@Itscrl](https://github.com/Itscrl))**.

Each project is engineered with zero runtime frameworks, optimized WebP imagery, self-contained typography, accessible keyboard interactions, `prefers-reduced-motion` support, and automated Node.js verification checks.

---

## Deployed Websites & Live Previews

Click any **Live Preview** link below to explore and test the deployed build directly in your browser.

| Project | Domain / Focus | Key Highlights | Docs | Live Preview |
| --- | --- | --- | --- | --- |
| **AXA Ascendra Prime** | Financial Advisory & Career Development | Official AXA + Ascendra Prime co-branding, Protection/Career/Leadership 3-pillar showcase, interactive career & protection explorer, live inquiry studio, scroll animations | [axa/README.md](axa/README.md) | [Open Live Site](https://link.o2m8solutions.com/preview/e1iG8s0I500S4RsHWEg6?notrack=true&motion=on) |
| **Djai** | Visual Artist Portfolio | 10-artwork WebP catalog, 4-category filter, keyboard lightbox, persisted light/dark mode | [djai/README.md](djai/README.md) | [Open Live Site](https://link.o2m8solutions.com/preview/95SwRK7AvSA6G3zMZWCi) |
| **J&Z Bubble’Fresh** | Local Laundry Shop | Green/aqua circular motif, Wash/Dry/Fold explorer, local inquiry composer, native FAQs | [jz-bubblefresh/README.md](jz-bubblefresh/README.md) | [Open Live Site](https://link.o2m8solutions.com/preview/LfD3N5Wis364bgTZO0dy) |
| **PSMR Photography** | Editorial Photography Studio | Warm ivory/olive/terracotta editorial design, 12 curated photos across 4 event categories, keyboard viewer | [psmr-photography/README.md](psmr-photography/README.md) | [Open Live Site](https://link.o2m8solutions.com/preview/iQrkW03mH7PkEr3TUrBi) |
| **RessuKicks** | Sneaker & Footwear Restoration | Interactive before/after comparison slider across 4 services, local assessment modal, static routing | [ressukicks/README.md](ressukicks/README.md) | [Open Live Site](https://link.o2m8solutions.com/preview/aZLLfAwOOA27NgqlJRj6) |
| **Warlock’s Ultimate** | Grill House & Food Brand | Charcoal/wine/gold redesign, 6-item filterable menu, session Feast shortlist, feedback viewer, canvas embers | [warlocksultimate/README.md](warlocksultimate/README.md) | [Open Live Site](https://link.o2m8solutions.com/preview/m58HABcWrUe4b1I2vpH7) |

---

## Project Summaries

### 1. [Djai — Visual Artist Portfolio](djai/README.md)
- **Live Preview:** https://link.o2m8solutions.com/preview/95SwRK7AvSA6G3zMZWCi
- **Overview:** One-page art portfolio featuring paintings, murals, wearable pieces, and art objects with category filters, focus-contained lightbox controls, and persisted light/dark appearance.
- **Local Preview:** `node djai/tools/serve.mjs` → `http://127.0.0.1:4197`

### 2. [J&Z Bubble’Fresh Laundry Shop](jz-bubblefresh/README.md)
- **Live Preview:** https://link.o2m8solutions.com/preview/LfD3N5Wis364bgTZO0dy
- **Overview:** Local storefront showcase for a Legazpi laundry shop using real photography, Pilcrow Rounded + DM Sans typography, an interactive Wash/Dry/Fold selector, and a client-side Facebook inquiry composer.
- **Local Preview:** `node jz-bubblefresh/tools/serve.mjs` → `http://127.0.0.1:4186/?motion=on`

### 3. [PSMR Photography](psmr-photography/README.md)
- **Live Preview:** https://link.o2m8solutions.com/preview/iQrkW03mH7PkEr3TUrBi
- **Overview:** Editorial photography portfolio covering weddings, birthdays/debuts, events, and business shoots with Fraunces display typography, staggered grids, keyboard lightbox navigation, and builder-safe listener lifecycles.
- **Local Preview:** `node psmr-photography/tools/serve.mjs` → `http://127.0.0.1:4184/?motion=on`

### 4. [RessuKicks](ressukicks/README.md)
- **Live Preview:** https://link.o2m8solutions.com/preview/aZLLfAwOOA27NgqlJRj6
- **Overview:** Footwear restoration studio site replacing embedded presentation slides with fast, keyboard-accessible before/after comparisons across Deep Clean, Full Reglue, Repaint, and Sole Whitening services.
- **Local Preview:** `node ressukicks/tools/serve.mjs` → `http://127.0.0.1:4173/`

### 5. [Warlock’s Ultimate — The Grill Spell](warlocksultimate/README.md)
- **Live Preview:** https://link.o2m8solutions.com/preview/m58HABcWrUe4b1I2vpH7
- **Overview:** Atmospheric grill house redesign featuring arched menu photography, category filtering, a session-persisted Feast shortlist, a six-image customer feedback lightbox, and visibility-aware HTML5 canvas ember effects.
- **Local Preview:** `node warlocksultimate/tools/serve.mjs` → `http://127.0.0.1:4184/`

### 6. [AXA Ascendra Prime — Legazpi Financial Advisory](axa/README.md)
- **Live Preview (Animation On):** https://link.o2m8solutions.com/preview/e1iG8s0I500S4RsHWEg6?notrack=true&motion=on
- **Overview:** One-page agency website for AXA Ascendra Prime (an Agency Unit under Blessed Life | My Life Beat Branch | AXA Philippines, led by Unit Head Mary May Guerrero) built around **Build People. Build Careers. Protect Lives.**, featuring Protection/Career/Leadership pillars, an interactive career & protection explorer, a 5-question readiness checklist, a live inquiry builder, and compositor-only animations.
- **Local Preview:** `node axa/tools/serve.mjs` → `http://127.0.0.1:4190/?motion=on`

---

## Repository Structure

```text
web_builds/
├── .github/workflows/verify.yml   # Automated CI verification for all 6 builds
├── scripts/verify-all.mjs         # Unified verification runner across all projects
├── axa/                           # AXA Ascendra Prime financial advisory site + GHL build tools
├── djai/                          # Visual artist portfolio + case study
├── jz-bubblefresh/                # Laundry shop site + design/QA docs
├── psmr-photography/              # Editorial photography portfolio + QA docs
├── ressukicks/                    # Shoe restoration studio + before/after slider
├── warlocksultimate/              # Grill house redesign + canvas ember effects
└── README.md                      # Main repository showcase
```

---

## Engineering Standards

- **Zero Runtime Dependencies**: Every website runs on pure HTML5, CSS3, and vanilla JavaScript with no npm install required to preview or verify.
- **Accessible by Default**: Semantic landmarks, unique IDs, verified anchor targets, keyboard-navigable dialogs/tabs, and `prefers-reduced-motion` handling.
- **Optimized & Self-Contained Media**: WebP imagery, responsive `-small` asset variants where needed, and self-hosted/licensed webfonts.
- **Clean Source Hygiene**: Generated `dist/` bundles, builder handoff directories (`gohighlevel/`), temporary QA outputs (`qa/`), raw reference dumps, and ZIP archives are excluded via `.gitignore`.
- **Automated Verification**: Every project includes a standalone verification script tested automatically on push via GitHub Actions.

---

## Verify All Builds Locally

Requires **Node.js 20+** (no dependencies to install):

```powershell
node scripts/verify-all.mjs
```

This runs source, asset, HTML anchor, CSV mapping, syntax, and static packaging checks across all six websites.

---

## Attribution & Licensing Notes

- Code and site implementations are authored by **Carl James Poopalaretnam ([@Itscrl](https://github.com/Itscrl))**.
- Client photographs, logos, artwork, and brand assets belong to their respective owners and are included with approval for portfolio display. Each project directory preserves its asset provenance records and third-party font license notices (`OFL` / `ITF FFL`).
