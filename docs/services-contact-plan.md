# SenSa Services + Contact pages — plan (19 Dec 2026)

Real client website (client finally chose v4). Home and other pages untouched;
footer byte-identical. Hard rules: <=300 lines/file, .type-* typography only,
pages in (marketing)/<page>/page.tsx composing ./components sections.

## Research basis
- Existing docs/salon-research-25.md (25 salon sites, 17 Dec).
- Services page: group by category, sticky jump nav (mobile horizontal chips),
  exact prices shown (never hidden/PDF), Book button on every service at the
  moment of interest, prefilled with that service.
- Contact/booking form: few fields only — name, phone, email, service
  category dropdown then service dropdown, preferred date/time, optional
  message. Correct input types for mobile. Button names the outcome.
- Form email: server route sends via Resend when RESEND_API_KEY +
  CONTACT_TO_EMAIL are set in Vercel; until then the form honestly offers
  WhatsApp/call instead of pretending to send. No invented client email.

## Intelligent categories (from flyer, exact prices)
1. Brows & Threading — eyebrow threading/tinting/waxing, upper lip, inner nose
2. Waxing — face, arms, underarm, Brazilian, French bikini, legs, back, full body
3. Facials & Skin Care — 11 facials
4. Massage & Body Therapy — 11 massages, complimentary 20 min red light note
5. Red Light Therapy — single 30 min $45 + flyer benefits
6. Eyelash Extensions — cluster/individual/flare mink exact tiers
7. Permanent Make Up — brows, lip neutralization/blush, eyeliner enhancement
8. Special Packages — 6 packages

## Design
- Services hero: half screen height, photo + forest overlay, bottom edge
  rounded zigzag (scalloped SVG curl) into porcelain.
- Small cards, 4 per row desktop (2 tablet, 1-2 mobile), generated modest
  service-aligned image, heading, exact price, short description, Book button
  (WhatsApp prefilled with service + price).
- Contact hero same half-height scalloped treatment; contact cards
  (visit/call/WhatsApp), exact Google Maps embed, form with category ->
  service dependent dropdowns, date/time, validation, success/error states.
- Header nav: Services -> /services, Contact -> /contact, home anchors -> /#...
