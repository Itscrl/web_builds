# PSMR Photography — verification

30 October 2026. Local static build, tested in the Codex in-app Chromium browser at http://127.0.0.1:4184/ and in gohighlevel-simulation.html / gohighlevel/qa/harness.html. This is a prepared deployment package, not a published HighLevel website.

| Check | Result | Evidence / limits |
| --- | --- | --- |
| One-page content and image assets | PASS | One main and H1; unique IDs and valid anchors. Twelve selected Canva photographs, three per service. All twelve gallery images opened and loaded in the viewer. Empty viewer image has no source until opened. |
| Filters | PASS | All stories 12; wedding, birthday, event and business each 3. See qa/filter-check.json. Service rows select the matching category and scroll to the gallery. |
| Full-image viewer | PASS | Opened all twelve images. Next/Previous, wraparound and arrow keys work. Escape closes; focus returns. Tab wraps within dialog. Full image uses contain rather than the thumbnail crop. |
| Mobile menu | PASS | Opens, navigates and closes on selection at 390px. |
| Responsive layout | PASS | Visually inspected at 320×740, 390×844, 768×1024 and 1440×1000; no horizontal overflow observed. Screenshots in qa/. Viewport emulation, not physical-device testing. |
| Automatic motion | PASS | Explicit motion=on preview shows psmr-drift and psmr-drift-small animations running on hero photographs. Scroll reveals, hover and modal transitions checked. No play/pause control. Normal visits honor reduced motion. |
| Builder lifecycle | PASS locally | Simulated GHL section/row/column/custom-code wrappers. Replaced root and reloaded runtime: gallery still works without duplicated next-image handlers. Actual live builder remains unverified. |
| Automated accessibility | PASS for scanned rules | axe-core 4.14.0: zero violations, 17 passing rule groups for selected WCAG A/AA tags. qa/axe.json. Two contrast checks need manual review (rotated portrait caption and decorative stamp); readable in inspected screenshots. This is not a WCAG conformance claim. |
| Keyboard | PASS for tested flows | Navigation, filter controls, dialog open/close, arrows, Tab containment and focus return. Screen reader testing and browser zoom beyond 320px reflow remain unverified. |
| JavaScript console | PASS | No warning/error entries observed during final standalone checks. |
| Deployment builder | PASS | tools/verify.mjs: seven checks passed, including missing URL release refusal, quoted CSV, mapped image sources and invalid/duplicate mapping rejection. Fonts embedded in deployment CSS. |
| Inquiry destinations | PASS for source/link mapping | Jotform and Facebook destinations taken from the original Canva booking page. No external form submitted. Receipt, booking and Jotform-to-CRM delivery are unverified. |
| Public CDN media — 31 October update | PASS | Imported12 links from media-url-map.xlsx without modifying workbook. All12 HTTPS responses accessible; decoded pixels match the corresponding local photos. qa/public-media-check.json. Release built with0 pending URLs. |
| Live HighLevel account/domain | UNVERIFIED | Paste current ready snippets, then test actual Preview/public URL and phone before launch. No account changes or publishing performed. |
| Performance | UNVERIFIED | Images converted to WebP and lazy loaded below hero; fonts local/embedded; no third-party runtime library. No production lab score or real-user Core Web Vitals measured. |
| Cross-browser / physical devices | UNVERIFIED | No Safari, Firefox or physical iOS/Android test performed. |
| Server authentication / stored data | N/A | Static portfolio with external inquiry handoff; no account, private database or custom submission API. |

Content and palette: original Canva Home/Portfolio/booking content inspected; no invented testimonials, client names, office address or package prices. Instagram reel required login and was not viewed. Palette selected independently from the source photographs.

Editing: source.html, styles.css and app.js are the editable sources. Run tools/assemble.py after markup edits; run tools/build-ghl.mjs after changes. Deployment and rollback instructions are in DEPLOYMENT_GUIDE.md. Keep old media while any live/rollback version uses it.

Packaging: tools/package.py creates the website-only and deployment ZIPs. It extracts the deployment archive to a temporary folder inside qa/, runs its deployment checks using the supplied Node executable, then removes only that verified temporary folder. qa/package-check.json records archive checks and hashes.
