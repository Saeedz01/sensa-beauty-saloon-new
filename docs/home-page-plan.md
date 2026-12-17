# SenSa NEW home page — research + plan (17 Dec 2026)

Completely different design from the previous SenSa home page, same
colours (red / black / light brown / golden), same facts and prices.
Home page only (`/`). No policies section (terms never confirmed).

## Research findings (scroll-driven storytelling, Dec 2026)

- GSAP ScrollTrigger `pin` + `scrub` is the standard for
  "scroll assembles the product" sequences (burger ingredients,
  coffee pour): one timeline, ScrollTrigger on the timeline (not
  child tweens), `ease: "none"` on scrubbed tweens, numeric scrub
  (0.5–1) for smoothing, animate transform/opacity only.
  Sources: gsapvault.com/blog/gsap-scrolltrigger-scrub,
  roughworks.ca/blog/gsap-scrolltrigger-tutorial,
  hontran.dev/blog/gsap-scrolltrigger-tutorial-pin-scrub-parallax
- Lenis smooth scroll + ScrollTrigger: one Lenis instance,
  `lenis.on("scroll", ScrollTrigger.update)`, drive Lenis from
  `gsap.ticker`, `gsap.ticker.lagSmoothing(0)`. Never start Lenis
  under `prefers-reduced-motion: reduce`.
  Sources: motionlab.one/journal/lenis-and-scrolltrigger-without-broken-pins,
  rahhuul.github.io/blog/gsap-scrolltrigger-lenis-nextjs-scroll-animations
- CSS scroll-driven animations (`animation-timeline: scroll()/view()`)
  reached Baseline in autumn 2026 (Chrome 115+, Safari 26+,
  Firefox 159+), but older browsers still miss it, so use only as
  progressive enhancement inside `@supports`, never as the only
  mechanism for content visibility.
  Sources: equero.dev/posts/css-scroll-driven-animations-guide,
  digitalmatters.me/web-design/css-scroll-driven-animations
- Luxury beauty/spa pattern: restraint, one hero animation moment,
  cinematic parallax scenes, treatment-menu presentation, marquee,
  magnetic CTA; avoid animating everything and heavy mobile parallax.
  Sources: rocket.new/templates/glow-radiant-esthetician-landing-page-template,
  skillmd.com/skills/yousefnabil-soc/premium-web-design,
  skilly.sh cinematic-scroll-storytelling
- Accessibility/performance rules applied: `gsap.matchMedia()` gates
  for reduced motion and breakpoints, cleanup via `gsap.context`
  revert on unmount, content visible with no JS / reduced motion,
  max ~2 pinned sections, `ScrollTrigger.refresh()` after load.

## Chosen concept: "The SenSa Ritual, assembled by your scroll"

Dark cinematic editorial design (warm black base, cream sections,
deep red + gold accents) — opposite of the previous cream site.

Signature pinned sequence (the burger/coffee idea, translated):
a golden arch/bowl stays pinned while scrolling pours and layers
the ritual in step by step — rose petals fall in, golden oil drops
pour from above (like coffee from a kettle), a cream swirl draws
itself, a threading line sweeps across, and the SenSa monogram
forms in the centre. Step captions crossfade beside it:
Cleanse → Nourish → Shape → Glow. Scrolling back reverses it.

Supporting motion: Lenis smooth scroll, hero parallax layers +
petals, split-line headline reveal, services as sticky stacking
cards that scale/recede, image clip-path reveals, dual-direction
gallery marquee, magnetic-feel CTA hover, scroll progress thread.

## Sections (home only)

1. Fixed dark glass header, SVG monogram + wordmark, Book on WhatsApp.
2. Full-viewport hero: giant SENSA outline type, arch image with
   parallax, tagline, WhatsApp/call CTAs, marquee strip.
3. Pinned ritual assembly sequence (above).
4. Services: sticky stacking editorial cards, real from-prices.
5. Price menu: category tabs + full flyer price list.
6. Red-light offer band with clip-reveal image (complimentary
   20-min red light with every massage; single session $45).
7. About: licensed aesthetician, Ozone Park, service chips.
8. Gallery marquee (modest images only).
9. FAQ accordion (booking, location, red light, packages).
10. Contact: exact Google Maps place embed/link, address, phone,
    booking form that opens WhatsApp with the message filled.
11. Footer with giant wordmark, mobile call button, sticky
    WhatsApp float on +1 646-474-0504.

## Palette / typography

Cream #FAF3E8, light brown #F3E7D7, warm black #14100E,
deep red #8A1420 primary, golden #C9A227 accent only (never text
on light). Playfair Display + Great Vibes + Jost via the
centralized `.type-*` system (new `.type-mega` token added there).

## Hard rules + structure

Same 3 hard rules as previous project, enforced by
`scripts/check-rules.mjs` + ESLint `max-lines` under `npm run lint`:
no file over 300 lines; typography only via `.type-*`;
pages in `src/app/(marketing)/(home)/`, `page.tsx` composes
sections from its `components/` folder. 8 skills in
`.agents/skills/` (local only, not pushed).

## Libraries

`gsap` (ScrollTrigger) + `lenis` added. Justification: pinned
scrubbed assembly needs a timeline engine; CSS scroll-driven
animations cannot pin/sequence this reliably across browsers yet.
Reduced-motion: no Lenis, no pin, final assembled state shown.
Mobile: shorter pin distance, same sequence, no horizontal overflow.

## Not included

Other pages, policies, invented hours/ratings/reviews/socials,
logo option files (simple original SVG monogram until client picks).
