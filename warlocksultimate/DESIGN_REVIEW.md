# Design review and reusable lessons

Recorded 22 October 2026. These are explicit project lessons for later agents and builds. They do not change a model’s training or guarantee memory in another chat; include this file in future briefs.

## What carried forward from RessuKicks

- Inspect the actual source before choosing a design. Reuse the build/QA workflow while giving each business its own visual identity. RessuKicks’ shoe-care direction would not suit this grill house.
- Use the real brand and product assets, with friendly deployment filenames, responsive derivatives, a provenance manifest, and an untouched source archive.
- Check the hero and representative menu at narrow and wide widths early. Avoid completing an entire desktop layout before checking phones.
- Use native links for section navigation without a smooth-scroll timing dependency. Motion can live in typography, the ribbon, filtering, and dialog transitions.
- Keep real order destinations and clearly distinguish local interaction from remote submission.

## Corrections discovered in this build

| Observation | Correction | Reusable rule |
| --- | --- | --- |
| Canva’s menu and the embedded Jotform have three different prices; potatoes are absent from the form | Label guide prices, disclose the difference, and make shortlist-to-form handoff explicit | Audit the destination, not just the CTA label. A working link is not proof that product data agrees |
| Canva repeats the ribs description for Bacon Roses | Use the actual bouquet description verified on the original form | Source content can contain copy errors. Resolve against the closest authoritative source and record the decision |
| The angled ribbon created about one pixel of horizontal overflow | Clip at the main page boundary and measure `scrollWidth` against `clientWidth` | Check rotated decorations at actual breakpoints; visual estimates can miss small overflow |
| Custom accessible names omitted parts of visible labels | Use meaningful visible labels and matching accessible names; remove unnecessary overrides | Prefer native names over redundant `aria-label` text |
| Native dialog tab behavior did not consistently wrap in the test browser | Explicitly wrap first/last focus targets; retest after quantity and empty-state changes | Test keyboard edges and dynamic contents, not just Escape dismissal |
| The empty-state browse action could compete with dialog focus restoration | Use an explicit close reason and restore focus to the menu filter for that action | Closing a dialog should return the visitor to the task they selected |
| Tablet navigation disappeared between phone and desktop breakpoints | Show the mobile navigation control through 800px and align the JavaScript breakpoint | Check medium widths independently. Phone and desktop success can hide a tablet gap |
| A feedback thumbnail initially emphasized a missed call instead of the actual customer message | Position the preview at the meaningful message while retaining the complete original image in the viewer | Crop for meaning as well as appearance; inspect every content-bearing crop |
| A full-page capture taken without visiting sections omitted lazy photos | Visit each section, verify image completion, then capture final evidence | A screenshot tool may not trigger every lazy image. Do not ship blank evidence or remove useful lazy loading just for a capture |
| A moving ribbon needs enough repeated content and an exact trailing gap to avoid a blank edge or a loop jump | Use six identical units, align the padding with the gap, and translate exactly one unit per cycle | Review the entire animation cycle and its coverage, not just a still frame |

## Motion decisions

The animation hierarchy is deliberate: staged hero lines establish the poster; a slow seal and sparse embers suggest heat; the ribbon moves the page’s language; scroll reveals mark section changes; filtering and dialogs communicate state. There is no scroll hijacking, mandatory loader, custom cursor, or motion-dependent content access.

Pause/resume is an explicit visitor choice. System reduced motion is the initial default; changing that system preference resets the local override. The canvas caps its particle count, limits pixel density, and stops while off-screen or while the page is hidden. Content remains visible when motion is paused or JavaScript is unavailable.

## Next improvements that require business input or a live environment

- Choose one authoritative price source and update both the website and order form together.
- Obtain approved text transcripts of the feedback images for a fully text-accessible testimonial experience. The current gallery preserves original screenshots and provides full-image links.
- Verify real order receipt only with the business’s approved test procedure. No customer order was submitted during this build.
- Run production hosting, Safari/Firefox, assistive-technology, and real performance checks before claiming broad compatibility or accessibility conformance.
