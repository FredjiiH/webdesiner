# Design System & Experience Blueprint (Prototype)

## Design Tokens
- **Color Palette**
  - Mist: `#F5F7FA`
  - Birch: `#E9EFEF`
  - Baltic Deep: `#12324F`
  - Midnight Fjord: `#0D2B3C`
  - Aurora Accent: `#5CB8B2`
  - Copper Pine (highlight): `#C38154`
  - Onyx Text: `#1B1F23`
- **Typography**
  - Primary: DM Sans (weights 300/400/500/700).
  - Secondary: Spectral (weights 300/500) for long-form quotes.
  - Tracking: +12 for uppercase microcopy, +4 for button labels.
- **Spacing Scale**: 8 / 16 / 24 / 32 / 40 / 56 / 72 / 96.
- **Grid**: 12-column, 80px max column with 24px gutter on desktop; 4-column stack on mobile.
- **Radius**: 6px default, 12px for hero cards.
- **Elevation**: `0 20px 40px -32px rgba(18,50,79,0.35)` for floating cards; `0 8px 24px -18px rgba(13,43,60,0.25)` for hover state.
- **Button Variants**
  - Primary: Baltic Deep background, Mist text.
  - Secondary: Ghost (1px Baltic border, transparent background).
  - Accent: Copper Pine background, Mist text (limited use for limited campaigns).
- **Iconography**: 2px stroke weight, 24px bounding box; rounded terminals.
- **Motion**: 300ms ease-out fade/slide; 600ms parallax shift for hero imagery.

## Component Library
1. **Hero Stack**: (Headline, subhead, two CTAs, metrics chips). Background video/imagery overlay with 40% gradient.
2. **Capability Card Grid**: 4-up cards with icon, title, 90-character description, CTA arrow.
3. **Timeline Rail**: Horizontal steps with year markers, optional modal expansions.
4. **Testimonial Slider**: Alternating patient & clinician quotes, includes portrait, credential, link.
5. **Roadmap Module**: Horizontal segmented bar (R&D → Trials → Commercialization), each with stats.
6. **Knowledge Studio**: Resource tiles (type tag, headline, short description), filter chips.
7. **Footer CTA Bar**: Sticky block with dual buttons + compliance snippet.

## Home-to-Clinical Journey Narrative
1. **Hero "Shaping the Future of Cell Therapy from Sweden"**
   - Primary CTA: `Explore Clinical Trials` → anchors to `cellcolabsclinical.com/#clinical-programs`.
   - Secondary CTA: `Partner with Cellcolabs` → opens partner form modal.
   - Support metric chips: `GMP-Certified`, `Karolinska-developed Protocol`, `Global Trial Network`.
2. **Section: Swedish Craftsmanship**
   - Timeline of heritage (Karolinska origins → GMP certification → Bahamas expansion).
   - Certifications strip (GMP, ISO, alliances). CTA: `See our quality standards` (modal or page).
3. **Section: Our MSC Platform**
   - Card 1 `Clinical Programs`: Summary + Bahamas highlight, CTA `View trial pathways` (deep link).
   - Card 2 `Bioprocessing`: Manufacturing capabilities, CTA `Request supply dossier`.
   - Card 3 `Partnerships`: Research collaborations, CTA `Schedule discovery call`.
   - Card 4 `Donor Network`: Transparent donor process, CTA `Learn about donating`.
4. **Section: Impact in Motion**
   - Alternating patient outcomes and clinician perspective.
   - Embedded video teaser with Swedish subtleness (cool color overlay).
   - CTA `Watch clinical stories` linking to clinical site testimonials.
5. **Section: Innovation Roadmap**
   - Horizontal roadmap with milestone cards; Bahamas treatment info callout.
   - CTA `Download innovation brief` (PDF).
6. **Section: Knowledge Studio**
   - Resource grid (press releases, webinars, publications).
   - AI concierge teaser: `Plan your therapy pathway` (entry to AI designer chat).
7. **Persistent Footer CTA Bar**
   - Buttons: `Join a Trial`, `Request Partnership Call`.
   - Compliance snippet placeholder `REQ-LEGAL: Cross-border treatment notice`.

## Interaction Notes
- Sticky sub-nav emerges after Section 2 with anchors for quick jump.
- CTA density tempered per section (max two primary actions).
- Accessibility baseline: 4.5:1 contrast minimum, focus ring 2px Aurora Accent glow.
- Microcopy guidelines: action-first verbs, no exclamation marks, 2-4 words per CTA.

## Metrics to Track in Prototype
- Hero CTA click split (Clinical vs Partner).
- Scroll depth to `Innovation Roadmap`.
- Knowledge Studio resource interactions.
- Footer dual CTA conversions.
