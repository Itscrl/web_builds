# QA Report — AXA Ascendra Prime Website

- **Project folder:** `C:\Dev_Projects\O2M8\axa`
- **Local preview command:** `node .\tools\serve.mjs` (`http://127.0.0.1:4190/`)
- **Verification script:** `node .\tools\verify.mjs`
- **Date:** 19 December 2026
- **Browser & Viewports Tested:** Headless Google Chrome (Playwright) at `1440×900`, `768×1024`, `375×812`, `320×640`, plus `gohighlevel-simulation.html` at `1440×900`.

## Check Summary

| Requirement | Status | Method and Evidence | Remaining Issue |
| --- | --- | --- | --- |
| Main user journeys | **PASS** | Exercised Planning Pillars tab switching (click + keyboard `ArrowRight`), Pillar-to-Consultation topic handoff, 5-Question Readiness Checklist transfer (`2 of 5 selected` transferred cleanly into notes & live brief), Consultation Studio empty-name validation block, dynamic `mailto:` link construction, Copy Brief confirmation banner, and FAQ toggle. Recorded in `qa/verify-results.json`. | Live GoHighLevel Preview & published HTTPS test still required after pasting into O2M8 GHL account. |
| Visual & responsive layout | **PASS** | Inspected full-page & hero screenshots at 1440px (`qa/desktop-1440.png`, `qa/desktop-hero-1440.png`, `qa/header-logo-closeup.png`, `qa/consult-studio-1440.png`), 768px (`qa/tablet-768.png`), and 375px (`qa/mobile-375.png`, `qa/mobile-drawer-375.png`). Verified `0px` horizontal overflow (`scrollWidth === clientWidth`) across 1440, 768, 375, and 320 CSS px. Repaired initial CSS specificity contrast bug on `<a>` buttons, bento symmetry, scroll-margin-top, and favicon 404 before final pass. | None observed locally. |
| GoHighLevel wrapper compatibility | **PASS** | Tested `gohighlevel-simulation.html` wrapped inside constrained `.c-section` (`max-width: 960px; padding: 48px`). Verified `#axa-site` expands full-bleed (`x: 0, width: 1440px`). | Must be re-verified on actual GHL Preview URL and live published HTTPS domain. |
| Keyboard & accessibility basics | **PASS (partial)** | Verified skip-to-content link, semantic landmarks (`header`, `nav`, `main`, `section`, `aside`, `footer`), ARIA `tablist`/`tabpanel` keyboard arrow navigation, radio chip `aria-checked`, accessible form validation (`role="alert"`), `aria-live="polite"` status banner, Escape key closing mobile drawer, visible focus rings, and `prefers-reduced-motion` support. | Automated axe-core scan and screen-reader (NVDA/VoiceOver) pass not run in this environment; treat as unverified for full WCAG conformance claims. |
| Assets & console health | **PASS** | All 7 rendered `<img>` instances loaded (`complete: true`, `naturalWidth > 0`). Official AXA logo renders via inline vector SVG + SVG favicon. `consoleErrors: []`, `pageErrors: []`. | None. |
| Build & static packaging | **PASS** | `node .\tools\build.mjs` exited `0`, generating `index.html`, `IMAGE_INDEX.html`, `gohighlevel-simulation.html`, `gohighlevel/preview/`, and `gohighlevel/instant-paste/` (`ALL-IN-ONE-SINGLE-ELEMENT.html`: 395.9 KB). | Production `gohighlevel/ready/` awaits uploading the 4 team WebPs to GHL Media Storage and running `node .\tools\build.mjs --release`. |
| Performance (lab/field) | **UNVERIFIED** | Images converted to compact WebP (`42–159 KB` each); inline SVG logo; zero third-party JS frameworks. | Real-user field Core Web Vitals and live CDN Lighthouse audit can only be measured after GoHighLevel publication. |

## Release Blockers
- **For pitch/preview inside GoHighLevel:** None. `gohighlevel/instant-paste/` is ready to copy and paste immediately.
- **For public production launch:** Confirm final copy/disclosures with the AXA Ascendra Prime Unit Head, upload the 4 Legazpi team WebPs to GHL Media Storage for `gohighlevel/ready/`, and verify on the live published HTTPS URL on both desktop and mobile.

## Known Non-Blocking Notes
- Clipboard copy (`navigator.clipboard.writeText`) requires an HTTPS origin; in non-HTTPS contexts or restricted iframes, the runtime gracefully selects the brief text for manual `Ctrl+C` / `Cmd+C`.
- No CRM contact is created automatically until an optional GoHighLevel Form or Calendar embed is connected (documented in `DEPLOYMENT_GUIDE.md`).
