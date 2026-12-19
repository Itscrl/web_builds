# AXA Ascendra Prime → O2M8 / GoHighLevel Deployment Guide

Prepared: 19 December 2026
Project folder: `C:\Dev_Projects\O2M8\axa`
Scope: **One-page website (`Home`)** ready to copy and paste directly into GoHighLevel.

---

## Choose Your Deployment Speed

You have **two ready-to-paste options** depending on whether you want to demo this live inside GoHighLevel in 60 seconds or publish with GHL Media Storage CDN links:

### Option A — Instant Copy-Paste (Zero Uploads Required — Best for Pitching Today)

Located in `gohighlevel\instant-paste\`. The two illustrative family photos already point to O2M8’s live LeadConnector CDN URLs, the official AXA logo is inline vector SVG, and the four compact Legazpi team WebPs (`unit-head.webp`, `team-office.webp`, `team-session.webp`, `team-advisors.webp`) are cleanly inlined so **every photo works immediately on paste**.

#### Fastest Method (4-File O2M8 Standard — Recommended)
| Local File | Where to Paste in GoHighLevel |
| --- | --- |
| `gohighlevel\instant-paste\01-HOME-HTML.html` | Home page → **ONE Custom HTML/JavaScript element** |
| `gohighlevel\instant-paste\02-HOME-CSS.css` | Home page → **Custom CSS** (raw CSS, no `<style>` tags) |
| `gohighlevel\instant-paste\03-SETTINGS-HEAD.html` | Website **Settings → Head Tracking Code** |
| `gohighlevel\instant-paste\04-SETTINGS-BODY.html` | Website **Settings → Body Tracking Code** (keep `<script>` tags) |

#### Ultra-Fast 1-Block Pitch Method
If you want to paste **one single file** into a blank GHL Home page Custom HTML/JavaScript element without opening CSS or Settings tabs yet, paste the entire contents of:
- `gohighlevel\instant-paste\ALL-IN-ONE-SINGLE-ELEMENT.html`

> **PowerShell One-Liner to Copy Any File Cleanly (No Truncation):**
> ```powershell
> Set-Location 'C:\Dev_Projects\O2M8\axa'
> Get-Content -LiteralPath '.\gohighlevel\instant-paste\01-HOME-HTML.html' -Raw | Set-Clipboard
> ```
> Then paste into GoHighLevel with `Ctrl+V`. Repeat for `02-HOME-CSS.css`, `03-SETTINGS-HEAD.html`, and `04-SETTINGS-BODY.html`.

---

### Option B — Full Production Release via GHL Media Storage (Recommended Once Deal Locks In)

Moving the 4 Legazpi team photos to GHL Media Storage reduces HTML payload size and lets you swap photos cleanly from `media-url-map.csv`.

1. Open `IMAGE_INDEX.html` locally to preview all 8 images.
2. In GoHighLevel **Media Storage**, create a folder named `axa-ascendra-prime` and upload the 6 pending files from `images\`:
   - `unit-head.webp` (Unit Head portrait)
   - `team-office.webp` (Legazpi office full-team photo)
   - `team-session.webp` (Legazpi advisors table session)
   - `team-advisors.webp` (Three Legazpi advisors portrait)
   - `ascendra-crest.webp` (Ascendra Prime eagle crest for sticky header)
   - `ascendra-logo.webp` (Ascendra Prime full logo for team, consultation plaque & footer)
   *(Note: `family-hero.webp` and `family-planning.webp` are already mapped in `media-url-map.csv`, and the official AXA logo is inline SVG — no upload needed.)*
3. Copy each item’s public CDN link (verify in an incognito browser tab that it loads without login) and paste it into `media-url-map.csv`.
4. Double-click `BUILD_O2M8_RELEASE.cmd` (or run `node .\tools\build.mjs --release`).
5. Confirm output reports `Missing Media Storage URLs: 0`, then paste the four files from `gohighlevel\ready\` into the exact same GHL fields listed above.

---

## GoHighLevel Page Setup Checklist

1. Go to **Sites → Websites → [AXA Ascendra Prime Website] → Home → Edit**.
2. Keep **one full-width Section**, **one 1-column Row**, and **one Custom HTML/JavaScript element**. Delete any default placeholder sections, duplicate headers, or empty spacers.
3. On Section, Row, Column, and Custom Code element settings: set **Full Width**, **0px margins/padding**, **no fixed height**, and **no max-width restriction**. *(The stylesheet also includes defensive GHL wrapper resets for `.c-section`, `.c-row`, `.c-column`, `.c-custom-code`, and `.hl_page-creator--content`.)*
4. Paste the snippets, **Save**, then test in **Preview** (not only the editor canvas, since the editor canvas may pause custom JavaScript).

---

## SEO & Publishing Settings (Native GHL Settings)

- **Page Title:** `AXA Ascendra Prime | Financial Planning & Consultation — Legazpi`
- **Meta Description:** `AXA Ascendra Prime in Old Albay, Legazpi helps individuals and families build financial confidence through clear protection planning, honest education, and complimentary consultations.`
- **Favicon:** Automatically provided via inline official AXA SVG in `03-SETTINGS-HEAD.html` (or upload `images/axa-logo.svg` / `unit-head.webp` in native GHL settings).
- **Canonical URL:** Set to the final published HTTPS domain once connected.

---

## Optional Future Upgrade: Native GoHighLevel Calendar / CRM Form

Right now, the **Consultation Inquiry Builder** works 100% locally with zero backend required: visitors pick their planning topic, enter their details, review a live consultation brief, and send it directly to **AXA Ascendra Prime’s official Facebook page**, **email (`ascendramanagement.ph@gmail.com`)**, or **mobile (`0969 572 7935`)**.

When AXA Ascendra Prime activates a GoHighLevel CRM sub-account and booking calendar:
1. Create a GHL Calendar or Consultation Form + notification workflow in their sub-account.
2. Locate the `<!-- GHL-OPTIONAL-CALENDAR-EMBED -->` comment inside `source.html` (in the right-hand Consultation Studio panel).
3. Replace or supplement the brief builder with the approved GHL embed snippet, rebuild with `node .\tools\build.mjs`, and test contact creation with consented test data.

---

## Local Preview & Editing Workflow

- **Preview locally:** Double-click `START_PREVIEW.cmd` (or run `node .\tools\serve.mjs`) and open `http://127.0.0.1:4190/`.
- **Test GHL wrapper resets locally:** Open `http://127.0.0.1:4190/gohighlevel-simulation.html`.
- **Canonical editable sources:** Edit `source.html` (content), `styles.css` (design), or `app.js` (interactions), then run `node .\tools\build.mjs` to regenerate `index.html`, `gohighlevel-simulation.html`, `gohighlevel\preview\`, and `gohighlevel\instant-paste\`.
- **Rollback:** Keep the previous GHL page version in Page Version History along with a backup copy of prior Custom CSS and Tracking Codes before replacing.
