/*
 * SenSa service menu — every service and price exactly as printed on
 * the salon flyer (see PRICE_GROUPS in sensa-services.ts). Categories
 * are grouped intelligently for the Services page; prices must never
 * be changed here without the client's word.
 */

export type MenuService = {
  name: string;
  price: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
};

export type MenuCategory = {
  id: string;
  name: string;
  tagline: string;
  note?: string;
  services: MenuService[];
};

const img = (name: string) => `/images/services/${name}.webp`;

function s(
  name: string,
  price: string,
  description: string,
  image: string,
  imageAlt: string,
  imagePosition?: string,
): MenuService {
  return { name, price, description, image: img(image), imageAlt, imagePosition };
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "brows-threading",
    name: "Brows & Threading",
    tagline: "Precise shaping and gentle hair removal for a clean, defined brow.",
    services: [
      s("Eyebrow Threading", "$7", "Precise thread shaping for clean, defined brows.", "brow-threading", "Eyebrow threading close up"),
      s("Eyebrow Tinting", "$15", "Colour tint that makes brows look fuller and defined.", "brow-tint", "Eyebrow tinting treatment"),
      s("Eyebrow Waxing", "$10", "Quick, gentle wax shaping for tidy brows.", "brow-threading", "Shaped eyebrow detail", "70% 40%"),
      s("Upper Lip", "$5", "Gentle upper-lip hair removal for a smooth finish.", "waxing-pot", "Warm wax and spa still life"),
      s("Inner Nose", "$7", "Quick, careful inner-nose hair removal.", "waxing-pot", "Waxing tools still life", "30% 50%"),
    ],
  },
  {
    id: "waxing",
    name: "Waxing",
    tagline: "Smooth, long-lasting results for face and body, done gently.",
    services: [
      s("Full Face Wax", "$35", "Complete facial waxing for smooth, even skin.", "waxing-pot", "Warm wax pot still life"),
      s("Full Arm", "$30", "Full-arm waxing from shoulder to wrist.", "waxing-pot", "Wax applicators still life", "65% 50%"),
      s("Half Arm", "$20", "Half-arm waxing, upper or lower.", "waxing-pot", "Spa waxing still life", "20% 60%"),
      s("Underarm", "$20", "Clean, gentle underarm waxing.", "waxing-pot", "Warm wax still life", "80% 40%"),
      s("Full Brazilian", "$50 / $65", "Complete Brazilian waxing, done with care and privacy.", "waxing-pot", "Wax pot and towels still life", "50% 30%"),
      s("French Bikini", "$40", "French bikini-line waxing for a neat finish.", "waxing-pot", "Spa towels and wax still life", "40% 70%"),
      s("Full Legs", "$55", "Full-leg waxing for smooth skin top to toe.", "waxing-legs", "Smooth legs after waxing"),
      s("Half Legs", "$40", "Half-leg waxing, upper or lower.", "waxing-legs", "Leg waxing treatment", "50% 75%"),
      s("Full Body Wax", "$160", "Head-to-toe waxing in one complete session.", "spa-package", "Spa towels and orchid still life"),
      s("Upper / Lower Back", "$25", "Upper or lower back waxing.", "massage-back-towel", "Back treatment with warm towel"),
      s("Full Back", "$50", "Complete back waxing for a smooth finish.", "massage-back-towel", "Relaxing back treatment", "50% 30%"),
    ],
  },
  {
    id: "facials",
    name: "Facials & Skin Care",
    tagline: "From a quick glow polish to HydraFacial with red light therapy.",
    services: [
      s("Glow Polish", "$20", "A quick polish for instant brightness and glow.", "facial-serum", "Facial serum application"),
      s("Herbal (No Extraction)", "$50", "Gentle herbal facial without extractions.", "facial-mask", "Herbal facial mask treatment"),
      s("Deep Cleansing", "$70", "Deep pore cleansing for clear, fresh skin.", "facial-mask", "Deep cleansing facial", "50% 35%"),
      s("Sensitive", "$65", "Calming facial made for sensitive skin.", "facial-serum", "Gentle skin care treatment", "35% 50%"),
      s("Brightening", "$75", "Brightening facial for an even, radiant tone.", "facial-serum", "Brightening facial treatment", "65% 40%"),
      s("Hydrating", "$80", "Deep hydration for soft, plump skin.", "facial-mask", "Hydrating facial mask", "50% 65%"),
      s("Anti-Aging", "$80", "Firming, smoothing care for youthful-looking skin.", "facial-serum", "Anti-aging facial care", "50% 25%"),
      s("Microdermabrasion Facial", "$85", "Gentle resurfacing for smoother, brighter skin.", "hydrafacial-device", "Microdermabrasion facial device"),
      s("Hydrogen Oxygen Facial + Red Light Therapy", "$90", "Oxygen facial finished with red light therapy.", "hydrafacial-device", "Oxygen facial treatment", "60% 50%"),
      s("Acne + Red Light Therapy", "$95", "Acne care combined with red light therapy.", "red-light-therapy", "Red light therapy session"),
      s("HydraFacial + Red Light Therapy", "$125", "Our signature HydraFacial with red light therapy.", "hydrafacial-device", "HydraFacial treatment", "40% 60%"),
    ],
  },
  {
    id: "massage",
    name: "Massage & Body Therapy",
    tagline: "Relaxing, deep tissue, hot stone and specialist body therapies.",
    note: "Every massage session includes complimentary 20 min red light therapy.",
    services: [
      s("Full Body Relaxing Massage — 1 Hour", "$80", "A full hour of gentle, relaxing full-body massage.", "massage-back-towel", "Relaxing back massage with towel"),
      s("Half Hour Relaxing Massage — 30 Min", "$45", "Thirty minutes to unwind and reset.", "massage-back-towel", "Relaxing massage treatment", "50% 70%"),
      s("Full Body Deep Tissue — 1 Hour", "$95", "Firm, deep pressure for tight, tired muscles.", "massage-back-towel", "Deep tissue back massage", "35% 45%"),
      s("Half Hour Deep Tissue — 30 Min", "$65", "Focused deep-tissue work in thirty minutes.", "massage-back-towel", "Deep tissue massage", "65% 55%"),
      s("Hot Stone Massage — 1 Hour", "$95", "Warm stones melt away deep tension.", "hot-stones-towel", "Hot stones on a spa towel"),
      s("Half Hour Hot Stone — 30 Min", "$50", "A shorter warm-stone relaxation session.", "hot-stones-towel", "Hot stone therapy still life", "60% 40%"),
      s("Wood Therapy — 1 Hour Session", "$85", "Wooden-tool body therapy, one full hour.", "wood-therapy-tools", "Wood therapy tools"),
      s("Aromatherapy — 1 Hour", "$85", "Massage with calming aromatic oils, one hour.", "aromatherapy-oils", "Aromatherapy oils and flowers"),
      s("Aromatherapy — 30 Mins", "$50", "A calming half hour of aromatherapy massage.", "aromatherapy-oils", "Essential oils still life", "35% 50%"),
      s("Pregnancy Massage — 1 Hour", "$85", "Gentle, supportive massage during pregnancy.", "spa-package", "Calm spa setting with towels", "50% 35%"),
      s("Pregnancy Massage — 30 Mins", "$50", "A gentle half hour of pregnancy massage.", "aromatherapy-oils", "Calming spa oils still life", "70% 60%"),
    ],
  },
  {
    id: "red-light",
    name: "Red Light Therapy",
    tagline: "Gentle, non-invasive light therapy for skin and recovery.",
    note: "Enhances facial results, soothes and calms skin, boosts collagen production, supports deep healing, fights breakouts — relax and recharge.",
    services: [
      s("Single Session — 30 Min", "$45", "One thirty-minute red light therapy session.", "red-light-therapy", "Red light therapy session", "50% 40%"),
    ],
  },
  {
    id: "lashes",
    name: "Eyelash Extensions",
    tagline: "Cluster, individual and flare mink lashes, soft to glamorous.",
    services: [
      s("Cluster Eyelash Extensions", "$20 / $30 / $40", "Cluster lashes for a soft, natural look.", "lash-extensions", "Eyelash extensions close up"),
      s("Individual Eyelash Extensions", "$45 / $55 / $65", "One-by-one lashes for length and fullness.", "lash-extensions", "Individual eyelash extensions", "65% 45%"),
      s("Individual Flare Mink Eyelashes", "$75 / $90 / $120", "Premium flare mink lashes, our fullest look.", "lash-extensions", "Flare mink eyelashes close up", "35% 55%"),
    ],
  },
  {
    id: "permanent-make-up",
    name: "Permanent Make Up",
    tagline: "Microblading and permanent make up by a licensed aesthetician.",
    note: "Ask for the price for corrections and previous work.",
    services: [
      s("Brows (Microblading)", "$350", "Natural-looking microbladed brows that last.", "microblading-brow", "Microblading eyebrow treatment"),
      s("Lip Neutralization", "$100", "Even out lip tone for a natural colour.", "lip-blush", "Lip treatment close up"),
      s("Lip Color Blush", "$350", "Soft, lasting lip colour with a blush finish.", "lip-blush", "Lip blush treatment", "50% 65%"),
      s("Eye Liner / Lashes Enhancement", "$250", "Defined eyeliner and lash-line enhancement.", "lash-extensions", "Eyeliner and lashes close up", "50% 30%"),
    ],
  },
  {
    id: "packages",
    name: "Special Packages",
    tagline: "Our best-loved combinations, together for less.",
    services: [
      s("Eyebrows + Tint", "$20", "Brow shaping with tint in one visit.", "brow-tint", "Eyebrow tinting", "60% 50%"),
      s("Eyebrows + Upper Lips + Tint", "$25", "Brows, upper lip and tint, all together.", "brow-threading", "Eyebrow shaping treatment", "40% 60%"),
      s("Deep Cleansing Facial + Full Body Relaxing Massage", "$140", "Facial and full-body massage in one session.", "spa-package", "Spa package towels and orchid", "50% 60%"),
      s("Face Polish + Full Face Wax", "$50", "Glow polish with complete facial waxing.", "facial-serum", "Face polish treatment", "45% 35%"),
      s("Wood Therapy Session x 6", "$450", "Six wood therapy sessions as a bundle.", "wood-therapy-tools", "Wood therapy tools still life", "60% 55%"),
      s("Brazilian Wax Touch Up (2–3 Weeks)", "$45", "Touch up within two to three weeks.", "waxing-pot", "Waxing still life", "55% 45%"),
    ],
  },
];
