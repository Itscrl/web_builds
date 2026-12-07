# Warlock’s redesign and deployment QA

30 October 2026. Windows, Node.js 24, Chromium-based in-app browser. Generated GHL simulation at localhost:4182, not a live HighLevel account. Original Canva page inspected in browser: grill-spell language, smoky food, Albay and six menu offerings retained. Original source backed up in reference/pre-redesign.

| Requirement | Result | Evidence / limitation |
| --- | --- | --- |
| One page | PASS | One main/h1, menu/craft/feedback/contact anchors; shortlist and feedback are dialogs, not pages. |
| Design | PASS inspected states | New charcoal/wine/gold palette, serif display type, arched food frames, orbital seal, firelight, embers. Fixed clipped food labels and dark CTA heading found during visual inspection. qa/desktop.png, mobile.png, tablet.png, menu.png, contact.png. |
| Responsive | PASS tested widths | 320, 390, 768, 1440 CSS px; no horizontal overflow. Phone menu opens and closes on navigation. |
| Feast | PASS | Add ribs + potatoes: ₱900; increase ribs: ₱1,700. Copy reports nothing ordered. Refresh retained quantities; clear emptied the session shortlist. No payment/order placed. |
| Filters | PASS tested flow | Grill filter showed one item; All restored six. Static category data retained (smoke 3, grill 1, extras 2). |
| Feedback | PASS tested flow | Advanced through six screenshots and wrapped to 1/6; Open full image uses current image URL. Escape closed viewer. |
| Motion | PASS observed | Full-motion preview renders embers/fire-ring and firelight. Reduced-motion default showed Resume; explicit motion=on starts motion. Existing visibility/off-screen checks retained. Motion toggle controls root CSS and canvas; no flashing effects. |
| GHL lifecycle | PASS simulation | Root removed/reinserted, runtime loaded again, one Add click produced exactly one rib at ₱800. Abortable listeners, disconnected observers and canceled canvas frame prevent retained work after replacement. |
| Accessibility | PASS automated subset / manual review | axe WCAG 2 A/AA, 2.1 A/AA, 2.2 AA: zero automatic violations after menu note/filter count fixes. Gradients, pseudo-elements and photo labels need manual review; these were inspected, including the CTA heading repair. Actual screen reader/user testing not performed; no WCAG conformance claim. qa/axe.json. |
| Code/build | PASS | Original tools/check.mjs: 37 unique IDs, 18 local files, six menu actions and six feedback images, valid syntax. Deployment verify.mjs: seven tests for page targets, 13 assets, scoped CSS/runtime, CSV parsing, incomplete-release refusal, mapping and invalid mappings. dist rebuilt. |
| Image mapping | PASS synthetic / real URLs pending | Static images, dynamic cart thumbnails, all six feedback images and full-image links read the same map. 13 image uploads; fonts/favicon embedded. Missing URLs block release generation. |
| Console | PASS observed | No warn/error entries in inspected runtime. |
| Actual O2M8, CDN, domain | UNVERIFIED | Public Media Storage URLs not supplied yet. Owner must upload/map, build ready files, paste four fields, and test actual Preview/public URL. No account changes or publishing performed. |
| Order handoff | PARTIAL | Known official Jotform/Facebook destinations retained. Current Jotform contents could not be reverified through web tool; prior menu/form price mismatch notice retained. No submission tested. Confirm current prices/availability before launch. |
| Performance / browsers | PARTIAL | No third-party JS; optimized WebPs, capped canvas and off-screen pause. No throttled Lighthouse, field Web Vitals, physical-phone, Safari or Firefox testing. |

Local fixes are complete for observed issues. Deployment prerequisites remain: 13 real public URLs, native page/domain/SEO setup and actual account preview. See DEPLOYMENT_GUIDE.md for precise Home, Custom CSS, website Head Tracking and Body Tracking placement and rollback instructions.

Automatic-motion update: removed header play/pause control and obsolete icon symbols. Retired session pause setting is ignored. Runtime initializes automatically with live reduced-motion changes and explicit motion=on support. The motion-toggle observations above describe the earlier version and are superseded. HTML and Body Tracking snippets rebuilt.
