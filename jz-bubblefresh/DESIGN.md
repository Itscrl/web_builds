---
name: J&Z Bubble’Fresh
description: A fresh, circular visual system for a neighborhood laundry shop.
colors:
  paper: "#f6faf6"
  mint: "#e3f3e6"
  aqua: "#cef0ef"
  green: "#14613b"
  ink: "#123f30"
  lime: "#def19a"
  white: "#fff"
  placeholder: "#45614f"
typography:
  display:
    fontFamily: "Pilcrow, Arial, sans-serif"
    fontSize: "clamp(60px, 7vw, 96px)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Pilcrow, Arial, sans-serif"
    fontSize: "clamp(40px, 4.8vw, 68px)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Pilcrow, Arial, sans-serif"
    fontSize: "clamp(28px, 3vw, 42px)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  body:
    fontFamily: "DM, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "DM, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 500
    lineHeight: 1.5
rounded:
  field: "12px"
  disclosure: "24px"
  request: "32px"
  pill: "99px"
  circle: "50%"
spacing:
  gutter: "clamp(22px, 4vw, 64px)"
  small-gap: "12px"
  control-gap: "24px"
  desktop-heading-gap: "60px"
  section-desktop: "110px"
  section-tablet: "85px"
  section-mobile: "72px"
components:
  button-primary:
    backgroundColor: "{colors.green}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "17px 26px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  button-light:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "17px 26px"
  button-light-hover:
    backgroundColor: "{colors.aqua}"
    textColor: "{colors.ink}"
  service-chip:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "12px 25px"
  service-chip-selected:
    backgroundColor: "{colors.green}"
    textColor: "{colors.white}"
  field:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "13px"
  disclosure:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.disclosure}"
    padding: "24px 26px"
  disclosure-open:
    backgroundColor: "{colors.aqua}"
  request-panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.request}"
    padding: "36px"
---

# Design System: J&Z Bubble’Fresh

## Overview

**Creative North Star: "A Fresh Spin"**

The shop’s real circular seal and washing-machine doors set the visual language: large round photographic windows, pill controls and a framed round logo. Fresh green, aqua and mint fields make the page feel clean and approachable; lime adds small moments of emphasis. This name describes the implemented system rather than a separately approved brand slogan.

Rounded display lettering gives the shop a friendly presence. A quieter sans serif carries reading and practical controls. Generous space and real shop photography keep the experience grounded in the local business.

This is a source-extracted record of `styles.css`, `source.html` and `app.js`, reconciled with `PRODUCT.md` and `BUILD_NOTES.md`. It is a custom documentation substitute for the unavailable Impeccable context engine; neither this file nor its sidecar has been validated by that engine or Stitch. The frontmatter is the normative record of implemented values. The sidecar carries extensions and illustrative snippets.

**Key Characteristics:**

- Circular photography drawn from the real logo and washers.
- Fresh green with aqua, mint and occasional lime fields.
- Pilcrow display lettering paired with DM Sans reading text.
- Flat surfaces, generous spacing and visible keyboard focus.
- Automatic, restrained movement with a reduced-motion alternative.

## Colors

The palette pairs a deep fresh green with airy aquatic and botanical surfaces.

### Primary

- **Fresh Green** (`green`): primary actions, the service band, the contact field and the frame around the hero image.
- **Deep Leaf Ink** (`ink`): default reading color and primary-button hover.

### Secondary

- **Wash Aqua** (`aqua`): hero and footer backgrounds, open FAQ surfaces and light-button hover.
- **Pale Mint** (`mint`): shop background, fields, unselected service controls and closed FAQ surfaces.

### Tertiary

- **Fresh Lime** (`lime`): the floating hero caption, contact-logo frame and map action on the green contact section.

### Neutral

- **Clean Paper** (`paper`): main page ground, navigation surface and inquiry panel; also light text on green fields.
- **White** (`white`): primary-button text and the read-only message surface.
- **Muted Leaf** (`placeholder`): the optional laundry-detail placeholder.

**The Surface Contrast Rule.** Use dark ink on pale fields and light text on the green contact field. Preserve the lime focus outline on green; the paper inquiry panel restores the green outline.

## Typography

**Display Font:** Pilcrow Rounded, registered locally under the CSS family name `Pilcrow`, with Arial and sans-serif fallbacks. Local files provide weights 400, 500 and 700.

**Body Font:** DM Sans, registered locally as `DM`, with Arial and sans-serif fallbacks. The local variable font declares weights 100–900.

**Character:** Rounded, compact headings carry the brand personality. DM Sans gives paragraphs, labels, navigation and form controls a clearer reading texture. Both fonts use `font-display: swap`.

### Hierarchy

- **Display:** the frontmatter display token is the wide-screen hero. At 1000px and below it becomes 64px; at 760px and below it becomes `clamp(47px, 9.8vw, 66px)` with line-height 1.02.
- **Headline:** the frontmatter headline token is used for section headings; mobile uses `clamp(37px, 8.5vw, 52px)`.
- **Title:** the title token is used for supporting headings. Mobile fixes it at 32px; the inquiry heading is 32px on desktop and 28px on mobile.
- **Body:** the body token becomes 17px at 760px and below. Introductory copy commonly uses 20px; the hero paragraph uses line-height 1.55 and a 455px maximum width.
- **Label:** sentence-case medium-weight labels; parenthetical optional text drops to regular weight. There is no separate uppercase eyebrow or mono system.
- **Brand:** Pilcrow also appears in the wordmark, four-word service band and large footer lettering. Footer type scales from 58px through 13.7vw to 205px.

**The Two Voices Rule.** Keep Pilcrow for headings and brand expression; keep DM Sans for longer reading and controls. The final family override in `styles.css` takes precedence over its earlier Pilcrow body declaration.

## Layout

The page uses full-width alternating color fields with a shared fluid gutter. The hero, service stage, FAQ and contact areas use two columns on larger screens. Desktop sections use the frontmatter section spacing; tablet and mobile have their own recorded steps. Most heading-to-content gaps are 60px on desktop and 35–36px on mobile.

At 1000px and below, navigation gaps, heading sizes, image frames, inquiry padding and section spacing tighten. At 900px and below, the header replaces inline navigation with a 48px circular menu control and a full-width dropdown beneath the header. The extra 761–900px rule extends the mobile header without stacking the page early.

At 760px and below, hero, services, FAQ, shop-end and contact grids become single-column. The hero image is centered at a maximum width of 470px; the service image at 450px. The paired shop photographs remain a two-column arrangement, with the second image offset 60px vertically. The footer becomes a compact grid. At 1700px and above, the hero minimum height increases to 850px and its visual is capped at 750px.

Five unique media assets are used: the authentic logo plus `shop-1.webp`, `shop-3.webp`, `shop-4.webp` and `shop-5.webp`. Reuse of the same photo in hero/service states is intentional. Preserve real shop imagery, object-fit cropping, meaningful alt text and explicit intrinsic image dimensions. The hero image loads eagerly with high priority; supporting images load lazily.

## Elevation & Depth

There are no box shadows in the implemented visual system. Depth comes from contrasting flat fields, nested circular image frames, overlapping caption placement and the offset pair of shop photos. Buttons rise on hover; this is a motion cue, without a shadow token. The header is relatively positioned above its dropdown rather than sticky.

**The Flat Field Rule.** Keep panels flat and let color, scale, framing and spacing establish hierarchy.

## Shapes

Circles are the signature geometry: logo, hero window, service image, shop portraits and contact seal. The wide shop-end crop uses an elliptical silhouette. Action controls and service choices use pills; practical fields and inquiry/FAQ containers use the softer corner tokens in frontmatter. The inquiry panel becomes disclosure-radius on mobile. Fields use a two-pixel mint border; the design does not use a decorative card-outline system.

## Components

### Buttons

Generous, friendly pills. Primary actions use green and white; the map action uses lime on the green contact field. Base controls have a minimum height of 58px, an 18px medium label and 24px icon gap. Hover darkens the primary fill, raises the control 3px, and shifts its inline SVG arrow 4px. Active presses scale to 0.97. State transitions last 250ms. The light variant changes to aqua on hover.

Keyboard focus uses a three-pixel outline with a six-pixel offset. Green is the normal outline; lime is used on the green contact surface, while the inquiry panel returns to green.

### Service choices

Three pill buttons form an explicitly labeled group, with `aria-pressed` indicating the active service. The selected pill uses primary colors; the others use mint and ink. Buttons are at least 50px high. Selection updates the heading, description, photo and alt text. The updated copy is announced politely. These are button choices, not ARIA tabs.

### Cards / Containers

The paper inquiry panel and mint/aqua FAQ disclosures are the recurring practical containers. The inquiry panel uses 36px padding on wide screens, 28px at the tablet breakpoint and 24px on mobile. No drop shadow is applied. The contact logo is separately framed in lime.

### Inputs / Fields

Fields use the field token with a mint fill, two-pixel mint border, 17px DM Sans text and green caret. The read-only composed message uses white and a minimum height of 140px, with vertical resizing allowed. Labels remain visible; the optional detail field is capped at 240 characters. Focus follows the page outline treatment. No custom validation-error, disabled or submission-success style is implemented.

The inquiry helper composes a message locally, copies it when possible and provides manual-copy instructions on clipboard failure. The visitor then opens the official Facebook page and pastes the text. The status region explicitly says nothing is sent from this page. Preserve this distinction: there is no form submission, CRM write or completed backend integration.

### Navigation

Sentence-case DM Sans links sit beside the Pilcrow brand. Ordinary links underline on hover. The narrow header uses a circular mint menu button with an inline SVG icon. JavaScript maintains its accessible label and expanded state; Escape, outside click and anchor selection close the dropdown. A skip link appears on keyboard focus.

### FAQ disclosures

Native `details` and `summary` provide the interaction. Closed items use mint; open items use aqua. A plus rotates 45 degrees in the open state. The first answer starts open. Summary labels use medium weight and the answer has a 55ch maximum width. Retain native disclosure semantics.

### Circular photography and motion

The hero window opens automatically over 1.2 seconds with the entry easing `cubic-bezier(.16,1,.3,1)`. Its photo breathes over nine seconds and the caption bobs over six seconds. The hero heading arrives over 800ms. In-view reveals translate 24px over 800ms; they remain opaque so content stays readable before a reveal. Reveal delays cycle through 0, 70 and 140ms.

Under `prefers-reduced-motion: reduce`, CSS animation, transitions and reveal movement are removed and smooth scrolling becomes automatic. JavaScript also skips the 450ms service-photo animation. The `?motion=on` preview parameter explicitly opts back into full motion; document that override when using it for QA. There are no play or pause controls in this implementation.

## Do's and Don'ts

### Do:

- **Do** preserve the real green/aqua logo and the circular image language.
- **Do** use Pilcrow for headings and DM Sans for reading and controls.
- **Do** retain the 900px header change and the separate 760px layout change.
- **Do** preserve visible keyboard focus, native disclosures and reduced-motion behavior.
- **Do** make the manual copy-and-paste Facebook handoff explicit beside the inquiry controls.

### Don't:

- **Don't** add shadows to the flat containers as a routine styling default.
- **Don't** substitute generic stock imagery for the documented shop photographs.
- **Don't** describe the copy helper as a sent booking, submitted inquiry or CRM integration.
- **Don't** imply current prices, guaranteed turnaround, delivery availability or round-the-clock opening from the visual treatment.
