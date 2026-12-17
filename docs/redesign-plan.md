# SenSa home page redesign — research + plan (17 Dec 2026, round 3)

Saeed's direction: change the whole home page design after looking at real
salon websites for design sense. Also: replace the rejected "Watch the
salon work" SVG section, restore previous-version price tabs, keep the
footer byte-identical.

## Sites / sources studied (patterns only — nothing copied)
- Burke Williams Day Spa — burkewilliams.com (luxury day spa, California):
  calm spacious hero, one strong treatment photo, journey framing
  ("transform"), three treatment tiles mapping the menu, philosophy/trust
  copy before selling, Book always in reach.
- The NOW Massage — thenowmassage.com/boutique/ashburn: named signature
  rituals instead of a plain service list, "starting at" prices on each
  ritual, promotions strip, boutique info (address/phone) prominent,
  approachable-luxury warm neutrals.
- LASHTOUCH NYC — lashtouch.com (Midtown lash studio): services grouped
  plainly, BOOK APPOINTMENT as the one loud action, contact block
  (address/phones) repeated and easy to find, credentials-forward.
- Hotel Web Design spa examples — hotel-webdesign.com: show the place/
  treatment on the first screen, Book button in header and on the hero
  photo, named packages, rules/FAQ answered on the home page.
- Zarla spa inspiration — zarla.com/inspiration/spa: "a calm first screen,
  one photo rather than a collage, soft colour and room around the words";
  Book stays in reach on phone; treatment menu grouped with prices; real
  photos; practical lines up front.
- Colorlib spa examples — colorlib.com/wp/spa-websites: soothing palette,
  easy booking, high-quality imagery; NYC day spa example uses clean
  classic design, timeless serif, announcement bar, integrated booking;
  boutique spas use warm neutrals + clear service categorization.

## Design sense extracted (what real high-end salons actually do)
1. Calm first screen: ONE photographic image, soft warm colour, generous
   whitespace around a short serif headline. No collage, no stickers,
   no rotated polaroids, no stamps/tape gimmicks.
2. Booking is the loudest element: header Book button + hero CTA +
   per-service Book links + sticky contact. One clear path.
3. Services as photographic tiles/cards: name, one benefit line, real
   "from" price — scannable in seconds.
4. Treatment menu grouped by category with itemized prices (tabs),
   dotted leaders, honest prices visible before booking.
5. Trust lines early: licensed practitioner, location, phone, what is
   included (complimentary red light) — plainly, no invented ratings.
6. Typography: elegant serif display + quiet sans, small-caps eyebrows
   with wide tracking, hairline gold rules, restrained accent colour.
7. Practical close: address, phone, map/directions, simple booking form;
   FAQ answers booking/location/inclusions on the home page.

## Chosen direction: quiet-luxury salon (original, SenSa colours)
Cream #FAF3E8 / sand #F3E7D7 base, warm black text, deep red #8A1420 as
booking/accent colour, gold #C9A227 hairlines/accents only.
- Header: slim deep-red announcement bar (complimentary red light with
  every massage) over clean cream nav, phone + red Book Now.
- Hero: split first screen — copy left (eyebrow, serif headline "Where
  beauty meets confidence", service line, Book on WhatsApp + View
  treatments, licensed/location trust row), one full-height treatment
  photograph right, edge to edge. Mobile: photo, then copy.
- Trust strip: four quiet facts divided by hairlines.
- Services: six photographic cards (photo, name, benefit, from-price,
  Book link), gentle hover.
- Treatment film: pinned photographic scroll stage (4 treatments,
  benefit + real prices + WhatsApp CTA, progress rail) on deep-red
  gradient — the one dramatic moment, kept meaningful. Reduced-motion:
  stacked cards.
- Prices: previous-version category tabs, restyled cream/red/gold,
  itemized dotted-leader list, Book CTA per category.
- Offer: calm split panel (massage photo + red-light copy), no motifs.
- About: photo + copy, tagline quote, plain service checklist.
- Gallery: clean aligned photo grid, small captions, no rotation.
- FAQ: narrow centered accordion. Contact: info + WhatsApp booking form
  + exact map. Footer unchanged byte-for-byte.

## Stays exactly
- Footer src/components/layout/site-footer.tsx md5
  31774f0e4d8bc1f59612cdec728edd7f; shared classes it uses keep values.
- Facts: name, tagline, licensed aesthetician, 106-06 Liberty Ave,
  Ozone Park, NY 11417, +1 646-474-0504 (call/WhatsApp), exact Maps
  place, all real prices, red-light offer. Nothing invented.
- Existing 4 images only, no new binaries. Home page only.
- Hard rules: files <=300 lines, .type-* typography only,
  (marketing)/(home) structure, lint + build + overflow checks.
