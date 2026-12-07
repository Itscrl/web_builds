# RessuKicks build notes

Source: https://o2m8solutions.my.canva.site/ressukicks/

## Scope and delivery

Create a real, responsive, independent website from the supplied Canva site. The owner delegated implementation and design choices. Delivery is a local build for review; no hosting, live deployment, purchases, or external messages are part of this run.

## Source material

- Preserved published Canva HTML and decoded page data under `reference/`.
- Downloaded the original logo, all published main-page image resolutions and font variants under `assets/canva/`.
- Retrieved all 18 original shoe photos from the four embedded public presentations. `reference/presentation-slides.json` preserves their ordering.
- `reference/asset-manifest.json` records source URLs, local paths, byte sizes and file hashes. Signed public media URLs may expire; the local files do not depend on those links.
- The importer uses a supported browser user agent because Canva serves an unsupported-client page to a generic client. No private editor access, account login or downloaded-script execution was used.
- Optimized WebP copies and small variants are generated under `assets/site/`; originals remain unmodified.

## Content decisions

Verified source content: Deep Clean, Full Reglue, Repaint, Sole Whitening; everyday sneakers and luxury footwear; final price depends on shoe condition and work required; the published Facebook profile and O2M8 Solutions credit.

New copy supports those services without inventing prices, testimonials, turnaround times, shop addresses, guarantees or certifications. FAQs direct customers to discuss arrangements and availability with the business.

## Design direction

Considered a dark streetwear storefront and a calmer shoe-restoration studio. Selected the studio direction to make the actual transformation photos central: warm paper, espresso text, muted terracotta, olive portfolio section, generous spacing, a simple sans/serif typography pairing and the original logo. System fonts keep the rendered site independent of Canva font services. Archived source fonts are retained for reference only.

The original separate Home, Services and Contact views become clear sections on a single responsive page. Legacy `/services` and `/contact-us` redirects are included for compatible hosting. The footer retains O2M8 Solutions attribution.

## Implementation and behavior

Buildless HTML, CSS and vanilla JavaScript. No framework, package dependencies or database is required. A small Node server and packaging script support local preview and static hosting.

- Local before/after comparisons replace Canva iframes. Tabs choose the service; previous/next cycles every source image pair. The range input and tabs support keyboard use.
- Responsive navigation closes on selection and Escape.
- Assessment dialog collects optional shoe details and prepares a message locally. Copying uses the browser clipboard with a manual-selection fallback. The Facebook link opens the exact source profile. No message is sent or booking made by this website.
- No analytics, cookies, external fonts, Canva runtime, or persistence of customer details is added.
- Production artifact `dist/` contains only public website files and optimized assets. Source/reference documents are not included in the deployment package.

## Before a public launch

Choose the actual production domain, set absolute Open Graph image/canonical URLs for it, and verify the business Facebook destination with the owner. Confirm any required contact/privacy wording for the intended business usage. Deploy `dist/`, then repeat the key checks on the actual host. Native local preview checks are recorded separately in `QA_REPORT.md`.
