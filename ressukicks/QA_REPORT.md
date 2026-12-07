# RessuKicks QA report

Date: 22 October 2026 (Asia/Manila)

Delivery: independent local website; not publicly deployed.

## Verified results

| Area | Result | Evidence |
| --- | --- | --- |
| Source import | PASS | Original main-page media/font variants plus all 18 embedded shoe photos downloaded. `reference/asset-manifest.json` reports 67 retrieved resources and no failed downloads. |
| Original images preserved | PASS | Unmodified originals under `assets/canva/`; optimized copies under `assets/site/`. Before/after slide ordering retained in `reference/presentation-slides.json`. |
| Static integrity and syntax | PASS | `node tools/check.mjs`: 38 unique HTML IDs, 50 asset checks, all portfolio photos prepared, JavaScript/server/build syntax valid. |
| Production package | PASS | `node tools/build.mjs` produced `dist/`. Source archives and tooling excluded. |
| Resource delivery | PASS | Local HTTP checks returned 200 for all 45 tested website resources. `qa/http-check.json`. |
| Missing/source paths | PASS | Missing page, source data and importer route returned 404. No archive/tool content exposed by the preview server. |
| Responsive reflow | PASS | Browser checks at 320, 375, 768 and 1440 CSS px; no document overflow. Service cards use two columns at 320/768 and four at 1440. `qa/responsive-checks.json`, `qa/mobile.png`, `qa/desktop.png`. |
| Mobile navigation | PASS | Opened menu, selected Services, observed `#services`, `aria-expanded=false`, and hidden menu after selection. |
| Portfolio selection | PASS | All four service tabs displayed the correct local before/after pair and photo counter. `qa/portfolio-checks.json`. |
| Portfolio keyboard/angles | PASS | Next angle changed Full Reglue to `02 / 02`; ArrowRight from its tab selected/focused Repaint; End on range updated value, clipping position and accessible value text to 100% before. |
| Inquiry service selection | PASS | “Brighten my soles” preselected Sole Whitening in the dialog. |
| Inquiry message preparation | PASS | Test brand/condition appeared in prepared text; status explicitly said nothing was sent. No external submission performed. |
| Copy and edit | PASS | Clipboard copy displayed copied confirmation. Edit restored entered details and selected service. |
| Dialog dismissal and focus | PASS | Escape closed the dialog and restored focus to its service button. Native modal dialog used for focus containment. |
| FAQ | PASS | Pricing question expanded and exposed the source-based answer. |
| Contact navigation | PASS | Footer Contact navigated to `#contact` with the section below the sticky header. Facebook href matches the source page. |
| Basic accessibility structure | PASS | One H1; images have alt attributes; form controls have labels; external new-tab links include noopener. Keyboard tabs, range and modal behavior exercised. |
| Browser console | PASS | No warning/error entries were captured by the browser log check during exercised flows. |

## Scope and limits

- Browser tests used the available Chromium-based in-app browser. Safari, Firefox, physical devices, screen-reader use, 200% zoom and an automated axe audit were not tested. This report does not claim WCAG conformance.
- No Lighthouse or real-user performance measurement was run. `dist/` is approximately 3.78 MB including every prepared portfolio image and small variant; this is package size, not a page-load or Core Web Vitals result.
- The inquiry is a local message-preparation flow with a Facebook handoff, not a booking or submission backend. No credentials or API keys are required.
- The copy-failure fallback exists in code but was not forced in the browser; normal copying succeeded.
- Public release remains unverified. Before deployment, set final-domain metadata and verify the actual host's redirects, Facebook destination and required business/privacy wording. No production domain was supplied.
- The supplied four presentation photo sequences were reused as before/after pairs; the photos show different camera positions in some views. No restoration imagery was generated or retouched.

## Preview notes

The initial sandboxed server was not reachable by the browser. Browser QA succeeded using an elevated loopback-only server on port 4174. Temporary QA servers are stopped during handoff. To view the delivered site, double-click `START_PREVIEW.cmd` and use its printed port 4173 URL, or open `index.html` directly.
