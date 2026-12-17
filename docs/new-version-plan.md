# SenSa home page — completely new version plan (v4, 17 Dec 2026)

Saeed rejected v3: hero ordinary, design must be CLEAN, after-hero
content mixing up. Research: docs/salon-research-25.md (25 sites).
Colour change explicitly allowed. Footer stays byte-identical
(md5 31774f0e4d8bc1f59612cdec728edd7f).

## Direction: botanical calm, editorial restraint
New palette (contrast-checked):
- Porcelain ground #F5F0E8, paper surface #FCFAF6, mist #E7EDE6
- Ink #1B1712 (15.7:1 on porcelain), muted #655A4E (5.9:1)
- ONE accent: deep eucalyptus forest #1E3A32 (10.9:1 on porcelain,
  white on forest 12.3:1) for CTA, headlines accents, offer panel
- Gold #C9A227 hairlines only (2.1:1 on porcelain — never text there;
  5.1:1 on forest) — thread to logo/footer. Burgundy retired to logo.
- Footer tokens (cream/ink/gold) keep exact values so footer is
  visually unchanged; new tokens added alongside.

Typography: Fraunces (editorial serif, light/regular + italic) +
Manrope (clean sans). Script only in logo/footer. Type is the visual
event: oversized hero headline, italic accent word in forest.

## Hero (non-ordinary, clean, no overlap)
Centered editorial chapter (Aesop/Aman pattern): eyebrow
"Ozone Park, New York — Licensed Aesthetician", huge headline
"Where beauty meets confidence." (italic "confidence"), one subline,
Book on WhatsApp + View Treatments, phone line. Below, one wide
cinematic photo band (facial image, 21/9 desktop) with caption row.
Nothing overlaps anything; after-hero junction is a hairline proof
strip in normal flow (Licensed Aesthetician · Threading from $5 ·
Free red light with massage · 106-06 Liberty Ave).

## Sections (one job each, strict grid, hairlines)
1. Hero + proof strip
2. Signature pathways (3 only): Brows & Lashes / Skin & Glow /
   Body & Red Light — photo, one line, from-price, Book link
3. Services index: numbered 01–06 rows, thumbnail, name, one line,
   from-price, Book arrow (Warren Tricomi grammar)
4. Price menu: category tabs (previous version, Saeed's request),
   itemized list, note, Book CTA
5. Red light offer: forest panel, complimentary 20 min with massage,
   single $45, Book CTA
6. About: split photo/text, licensed aesthetician, checklist
7. Gallery: clean aligned grid, 4 photos, no gimmicks
8. FAQ: centered accordion
9. Contact: info + WhatsApp booking form + exact map
Footer unchanged.

## Animation decision: meaningful or none
No pinned film, no assembly, no marquee/stacking/collage. Only:
gentle fade/rise reveal on scroll (progression), slow image zoom on
hover, smooth anchor scroll. All disabled under prefers-reduced-motion;
content visible without JS. GSAP/Lenis removed from page flow.

## Cleanliness rules
Consistent container + spacing scale, sections separated by hairlines
and whitespace, one accent, max 2 font families, no overlapping
elements anywhere, WhatsApp float clear of content, mobile stacked
with reachable Book CTA. Screenshot-iterate hero + after-hero
junction at multiple widths before push.
