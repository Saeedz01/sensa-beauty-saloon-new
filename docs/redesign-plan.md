# SenSa redesign plan (17 Dec 2026)

Saeed's feedback: the design sense still felt like the previous project,
only animation was added. He asked for a proper design-sense change,
salon-related animations, and the current footer kept exactly as-is.

## Research notes
- 2026 beauty/salon design leans editorial: full-bleed or arched imagery,
  warm neutrals, bold serif/sans contrast, minimal navigation, sticky
  booking, mobile-first one-tap booking (Squarespace beauty trends 2026;
  Pravaah salon design roundup 2026; createtoday beauty salon examples).
- GSAP ScrollTrigger scrub ties a timeline to scroll position both ways;
  SVG strokes draw with stroke-dashoffset; respect reduced motion with
  matchMedia and clean up with gsap.context (GSAP docs/patterns).

## What was too similar
Previous site: cream page, announcement bar, oval hero, category card
grid, price accordion, gallery mosaic, 01/02/03 process.
Current site changed colours to dark and added a pinned ritual, but kept
the same grammar: hero, feature section, service cards, price tabs,
offer, about, gallery, FAQ, contact. Same skeleton, new paint.

## New design sense: bright vanity atelier
- Cream/light-brown dominant, deep red + black + gold accents (same
  colour combination; gold accent only, never text on light).
- Asymmetric magazine collage: oversized serif headline overlapping an
  arched vanity-mirror image, rotated polaroid, vertical side label,
  red licensed-aesthetician stamp badge, price ticket chip.
- Services as an editorial index list (numbered rows, dotted rules,
  hover arch-image reveal), not cards or stacking cards.
- Prices as a printed salon menu ticket with dotted leaders, all groups
  visible, not tabs or accordion.
- Gallery as scattered rotated polaroids, not marquee or mosaic.
- Header: light cream bar with gold hairline, red Book pill.

## Salon animations (scroll-scrubbed SVG line art)
1. Threading: two threads cross and pull while the eyebrow arch draws.
2. Eyelashes: eye opens, lashes fan out one by one.
3. Lip blush: lip outline fills red as a brush sweeps across.
4. Red light: rays draw down, warm glow grows, massage stones stack.
Scroll back reverses. Reduced motion / no JS: final state visible.

## Stays exactly
- Footer component byte-identical (md5 checked before/after); its shared
  classes/tokens (site-container, btn-gold, btn-ghost, gold-rule,
  outline-text, ink/cream/gold tokens, logo) keep the same values.
- Content truth: name, tagline, licensed aesthetician, address,
  WhatsApp/call +1 646-474-0504, exact Maps place, all real prices,
  red-light offer. No invented hours/ratings/policies.
- Existing 4 images only. Home page only. Hard rules enforced.
