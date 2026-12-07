# Verification — J&Z Bubble’Fresh

31 October 2026. Static local build; Codex in-app Chromium browser. Preview: http://127.0.0.1:4186/?motion=on . This is a prepared package; actual O2M8 publishing remains after image mapping.

| Area | Result | Evidence and limits |
| --- | --- | --- |
| One-page/source build | PASS | tools/verify.mjs: seven checks passed. One H1, unique IDs, valid local anchors, five image files, embedded deployment fonts, syntax check, valid CSV, safe mapping and missing-URL release refusal. |
| Source style gate | PASS | Taste lint.mjs source.html styles.css app.js: 0 FAIL / 0 WARN. Its independent-browser inspector was not run; rendered checks used CUA as required by this environment. |
| Services | PASS | Wash/Dry/Fold update selected state, title, description and mapped photograph. Fold shows packed laundry; real source URLs are read from the DOM. |
| Inquiry helper | PASS locally | Chose Dry, entered “Towels and everyday clothes”; generated message contained both. Copy produced the copied status. Manual selection fallback is implemented but a denied clipboard browser state was not forced. No message was sent. |
| FAQs/keyboard | PASS for tested flows | Enter opens collection-time disclosure; native details remain readable. Menu closes on selection and supports Escape. Full assistive-technology audit not performed. |
| Responsive | PASS for inspected viewports | 320×740, 390×844, 768×1024, 1440×1000. No horizontal overflow observed. Tablet header fixed to collapsed navigation through900px; opened menu inspected. Final screenshots in qa/. No physical-device testing. |
| Photos | PASS locally | Actual logo plus four shop photographs; no generated or stock substitutes. All src-bearing images loaded during responsive checks. Photo source URLs and original JPGs in reference/. |
| Motion | PASS locally | Hero image shutter, continuous photograph drift/caption motion, section travel and interaction feedback. No play/pause buttons. Normal visits honor reduced motion; motion=on explicitly opts into full animation. |
| Builder lifecycle | PASS locally | QA harness wrapped page in GHL-like section/row/column elements; replaced root and reloaded runtime; Fold control continued updating correctly. Actual native builder still unverified. |
| Accessibility scan | PASS for scanned rules | axe-core4.14.0: zero violations,21 passing groups for selected WCAG A/AA tags, qa/axe.json. Four incomplete contrast checks remain for transformed elements; manual palette calculations pass (ink on pale surfaces9.74–11.20:1, white on green7.49:1, placeholder5.93:1). No WCAG conformance claim. |
| Independent visual review | SHIP at reviewed scope | Custom fresh-context reviewer inspected desktop/mobile/shop/contact captures and sources. Tablet header finding resolved using tablet-header/menu captures. It did not independently rerun browser interactions. |
| Runtime logs | See final runtime evidence | Final browser warning/error snapshot saved to qa/runtime.json. |
| Facebook/Maps/CRM | PARTIAL / UNVERIFIED | Facebook profile source publicly inspected. Official profile URL retained. Maps link is an address search, not a verified exact pin. No inquiry submission, Facebook message, GHL Contact creation or workflow delivery was tested. |
| Public CDN media — completed31 October2026 | PASS | Imported five URLs from media-url-map.csv.xlsx, preserving workbook. All five public HTTPS responses accessible and decoded pixels match intended local images. qa/public-media-check.json. Release built with zero pending URLs. |
| Actual O2M8 account/domain | UNVERIFIED | Paste the four current ready snippets and test actual Preview/public page before launch. No account settings changed or page published. |
| Performance/cross-browser | UNVERIFIED | WebP photos, lazy loading and local/embedded fonts; no production Lighthouse/field metrics, Safari/Firefox or physical iOS/Android testing. |

Release setup: follow DEPLOYMENT_GUIDE.md. No ready files are produced while URLs are blank. The local preview folder is explicitly labeled unsuitable for online paste. Business should confirm address/contact and any future rates, hours, availability or delivery claims.

## Critique record

ROUND 1
Seen in one second: a green/aqua neighborhood laundry, with real washers and an obvious inquiry action.
Idea: Bubble’Fresh’s round seal and laundry-machine window carry the photo composition and controls.
Live thing: service explorer and local laundry inquiry composer.
Layout words by section: hero=circular photograph / services=selector and photograph / shop=community circles / FAQ=disclosures / contact=request and location / footer=large name.
Scores: design7.5 · usability7.5 · creativity7.0 · content7.0 → overall7.4 (subjective internal critique, not an external award or benchmark).
Caps: category-level circular motif limits originality; missing confirmed business rates/hours limits content specificity.
Top three corrections: body Pilcrow was too condensed, replaced with DM Sans; offscreen entrance opacity caused low contrast, changed to fully visible travel; tablet navigation cramped, changed to menu through900px and resize threshold matched.

Final scope: custom independent reviewer’s SHIP verdict after tablet correction; local build and interactions verified. Upstream Impeccable context/detector engine did not run because its cache initialization was unavailable. A custom independent reviewer and documenter substituted; no upstream engine certification claimed.
