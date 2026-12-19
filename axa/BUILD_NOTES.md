# AXA Ascendra Prime — Build Notes & Design Direction

Prepared: 19 December 2026
Project folder: `C:\Dev_Projects\O2M8\axa`
Target platform: GoHighLevel (O2M8 single-page Home deployment)

## 1. Verified Source Facts (AXA Ascendra Prime — Official Facebook Page)

All business facts were extracted strictly from the official public Facebook page (`https://www.facebook.com/profile.php?id=61596932825809`, canonical `https://www.facebook.com/people/AXA-Ascendra-Prime/61596932825809/`):

- **Unit Name:** AXA Ascendra Prime
- **Motto / Crest Line:** Purpose. Performance. Progress.
- **Bio / Positioning:** Building financial confidence through protection, financial planning, and meaningful client relationships. Helping individuals and families protect what matters while developing future Financial Advisors and leaders. (`@AXAAscendraPrime | My Life Beat`)
- **Categories:** Financial service · Insurance Agent · Career Counselor
- **Office Address:** 2F, GTS Bldg., Rizal St., Old Albay, Legazpi, Philippines, 4500
- **Mobile:** `0969 572 7935`
- **Email:** `ascendramanagement.ph@gmail.com`
- **Official Facebook:** `https://www.facebook.com/profile.php?id=61596932825809`
- **Recent Public Advisory Content Themes (Dec 16–19, 2026):**
  - *What Does a Financial Advisor Actually Do?* (Client discovery, needs analysis, financial education, recommendations, ongoing service)
  - *5 Questions Before Choosing a Financial Protection Plan* (Financial risk addressed, dependents on income, existing coverage, sustainable premium, policy conditions & limitations)
  - *Continuous Learning Builds Better Service*
  - *What Builds a Strong Financial Advisory Team?* (Consistency, Accountability, Learning, Professionalism, Client-Centered Service)
  - *One Vision. One Team. One Purpose.* (Legazpi office planning photos)

## 2. Visual Direction Comparison & Decision

Two directions were considered:
1. **Standard Corporate Insurance Template (Rejected):** Flat generic cards, disconnected stock photography, no local Legazpi presence, minimal hierarchy (similar to the earlier sample preview).
2. **AXA Editorial Private-Advisory & Red-Switch System (Chosen):** Grounded in AXA's official global identity—AXA Blue (`#00008F`), Deep Midnight Navy (`#081436`), restrained AXA Red Switch (`#FF1721` / `#D61923`) diagonal framing, subtle Ascendra Prime Warm Gold (`#B88A2E`), and gallery-clean Porcelain (`#FAF9F6`) surfaces. Pairs **Source Serif 4** (echoing AXA's official *Publico Headline* editorial serif) with **Plus Jakarta Sans** for crisp modern legibility.

## 3. Core User Journeys & Purpose

1. **General Financial Planning Knowledge:**
   - Interactive **Protection Pillars** explorer (Health & Critical Illness, Life & Income Protection, Education & Milestones, Retirement & Wealth, plus Financial Advisor Career pathway), referencing official AXA Philippines solution categories without fabricating quotes or policy guarantees.
   - Interactive **5 Questions Readiness Checklist** directly adapted from Ascendra Prime's own Facebook education series so visitors can clarify their priorities before speaking with an advisor.
2. **Consultation Booking & Inquiry:**
   - Interactive **Consultation Studio** where visitors select their topic, preferred consultation format (Online Video Call, Legazpi Office Visit, or Facebook Chat), preferred schedule window, and optional notes.
   - Honest multi-channel handoff: live structured brief preview with **Copy Brief & Message on Facebook**, **Send via Email** (`mailto:`), and direct **Call `0969 572 7935`** (`tel:`). No false "confirmed booking" claims; includes clear instructions in `DEPLOYMENT_GUIDE.md` for optional native GHL Form/Calendar embed once CRM workflows are connected.

## 4. Asset Provenance & Media Strategy

- **Official AXA Logo:** Inline vector SVG (`#00008F` square, `#FF1721` Red Switch diagonal, white italic `AXA` wordmark) for razor-sharp rendering across all DPIs with zero external image dependency.
- **Photography (`images/`):**
  - `unit-head.webp` — Official AXA Ascendra Prime Facebook profile portrait (Unit Head with AXA lapel pin).
  - `team-office.webp` — Official AXA Ascendra Prime Facebook group photo inside Legazpi office.
  - `team-session.webp` — Official AXA Ascendra Prime Facebook planning session photo.
  - `team-advisors.webp` — Official AXA Ascendra Prime Facebook advisors portrait.
  - `family-hero.webp` — Illustrative Filipino family photo (reused from O2M8 sample preview).
  - `family-planning.webp` — Illustrative Filipino couple planning photo (reused from O2M8 sample preview).
- **Compliance & Transparency:** No fabricated client reviews, no unverified return percentages, no invented product pricing. Official AXA Philippines policy terms always govern actual proposals.

## 5. GoHighLevel Deployment Modes

- **Standard Production (`gohighlevel/ready/`):** Built via `tools/build.mjs --release` using public GHL Media Storage URLs tracked in `media-url-map.csv` (`01-HOME-HTML.html`, `02-HOME-CSS.css`, `03-SETTINGS-HEAD.html`, `04-SETTINGS-BODY.html`).
- **Instant Pitch Copy-Paste (`gohighlevel/instant-paste/`):** Ready to paste into GoHighLevel immediately with zero prior uploads (the 2 existing LeadConnector family URLs stay on CDN and the 4 compact Legazpi team WebPs are cleanly inlined) so O2M8 can demo live inside GHL right away, then switch to Media Storage URLs after deal lock-in.
