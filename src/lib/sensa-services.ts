export const SENSA = {
  name: "SenSa Beauty & Spa",
  tagline: "Where Beauty Meets Confidence",
  phoneDisplay: "+1 646-474-0504",
  phoneHref: "tel:+16464740504",
  whatsappNumber: "16464740504",
  addressLines: ["106-06 Liberty Ave", "Ozone Park, NY 11417"],
  // Exact saved Google Maps place: SenSa Beauty, 106-06 Liberty Ave.
  mapEmbed:
    "https://www.google.com/maps?q=SenSa+Beauty,+106-06+Liberty+Ave,+Ozone+Park,+NY+11417&ll=40.6828485,-73.8350775&z=17&output=embed",
  mapLink:
    "https://www.google.com/maps/place/SenSa+Beauty/@40.6828485,-73.8350775,17z/data=!4m6!3m5!1s0x89c2673a354e5f01:0x75127483c863b4a!8m2!3d40.6828485!4d-73.8350775!16s%2Fg%2F11z3vx3tld",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${SENSA.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const BOOK_LINK = whatsappLink(
  "Hello SenSa Beauty & Spa, I would like to book an appointment.",
);

export type ServiceCategory = {
  id: string;
  name: string;
  fromPrice: string;
  description: string;
  pill: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "threading-waxing",
    name: "Threading & Waxing",
    fromPrice: "$5",
    description:
      "Precise eyebrow threading, tinting and gentle waxing for face and body, finished clean and smooth.",
    pill: "Threading · Waxing",
    image: "/images/sensa-brows.webp",
    imageAlt: "Shaped eyebrow and eyelashes close up",
  },
  {
    id: "facials",
    name: "Facials & Skin Care",
    fromPrice: "$20",
    description:
      "Glow polish, deep cleansing, hydrating, anti-aging and HydraFacial treatments for radiant skin.",
    pill: "Facials",
    image: "/images/sensa-facial.webp",
    imageAlt: "Relaxing facial treatment at SenSa Beauty and Spa",
  },
  {
    id: "massage",
    name: "Body Massage",
    fromPrice: "$45",
    description:
      "Relaxing, deep tissue, hot stone, wood therapy and aromatherapy massage. Every session includes complimentary red light therapy.",
    pill: "Massage",
    image: "/images/sensa-massage.webp",
    imageAlt: "Relaxing back massage with warm towels",
  },
  {
    id: "lashes",
    name: "Eyelash Extensions",
    fromPrice: "$20",
    description:
      "Cluster, individual and flare mink eyelash extensions for a soft, natural or glamorous look.",
    pill: "Eyelashes",
    image: "/images/sensa-brows.webp",
    imageAlt: "Long eyelash extensions close up",
    imagePosition: "70% 50%",
  },
  {
    id: "microblading",
    name: "Microblading & Permanent Make Up",
    fromPrice: "$100",
    description:
      "Brows, lip neutralization, lip color blush and eyeliner enhancement by a licensed aesthetician.",
    pill: "Permanent Make Up",
    image: "/images/sensa-hero.webp",
    imageAlt: "Woman relaxing during a beauty treatment",
    imagePosition: "50% 30%",
  },
  {
    id: "packages",
    name: "Special Packages",
    fromPrice: "$20",
    description:
      "Value combinations of brows, facials, waxing and massage, including wood therapy session bundles.",
    pill: "Packages",
    image: "/images/sensa-massage.webp",
    imageAlt: "Relaxing spa massage setting with warm towels",
    imagePosition: "30% 50%",
  },
];

export type PriceGroup = {
  id: string;
  title: string;
  note?: string;
  items: { name: string; price: string }[];
};

export const PRICE_GROUPS: PriceGroup[] = [
  {
    id: "threading-waxing",
    title: "Threading & Waxing",
    items: [
      { name: "Eyebrow Threading", price: "$7" },
      { name: "Eyebrow Waxing", price: "$10" },
      { name: "Eyebrow Tinting", price: "$15" },
      { name: "Upper Lip", price: "$5" },
      { name: "Inner Nose", price: "$7" },
      { name: "Full Face Wax", price: "$35" },
      { name: "Full Arm", price: "$30" },
      { name: "Half Arm", price: "$20" },
      { name: "Underarm", price: "$20" },
      { name: "Full Brazilian", price: "$50 / $65" },
      { name: "French Bikini", price: "$40" },
      { name: "Full Legs", price: "$55" },
      { name: "Half Legs", price: "$40" },
      { name: "Full Body Wax", price: "$160" },
      { name: "Upper / Lower Back", price: "$25" },
      { name: "Full Back", price: "$50" },
    ],
  },
  {
    id: "facials",
    title: "Facials",
    items: [
      { name: "Glow Polish", price: "$20" },
      { name: "Herbal (No Extraction)", price: "$50" },
      { name: "Deep Cleansing", price: "$70" },
      { name: "Sensitive", price: "$65" },
      { name: "Brightening", price: "$75" },
      { name: "Hydrating", price: "$80" },
      { name: "Anti-Aging", price: "$80" },
      { name: "Microdermabrasion Facial", price: "$85" },
      { name: "Hydrogen Oxygen Facial + Red Light Therapy", price: "$90" },
      { name: "Acne + Red Light Therapy", price: "$95" },
      { name: "HydraFacial + Red Light Therapy", price: "$125" },
    ],
  },
  {
    id: "massage",
    title: "Massage",
    note: "All massage sessions include complimentary 20 min red light therapy.",
    items: [
      { name: "Full Body Relaxing Massage — 1 Hour", price: "$80" },
      { name: "Half Hour Relaxing Massage — 30 Min", price: "$45" },
      { name: "Full Body Deep Tissue — 1 Hour", price: "$95" },
      { name: "Half Hour Deep Tissue — 30 Min", price: "$65" },
      { name: "Hot Stone Massage — 1 Hour", price: "$95" },
      { name: "Half Hour Hot Stone — 30 Min", price: "$50" },
      { name: "Wood Therapy — 1 Hour Session", price: "$85" },
      { name: "Aromatherapy — 1 Hour", price: "$85" },
      { name: "Aromatherapy — 30 Mins", price: "$50" },
      { name: "Pregnancy Massage — 1 Hour", price: "$85" },
      { name: "Pregnancy Massage — 30 Mins", price: "$50" },
    ],
  },
  {
    id: "lashes",
    title: "Eyelash Extensions",
    items: [
      { name: "Cluster Eyelash Extensions", price: "$20 – $40" },
      { name: "Individual Eyelash Extensions", price: "$45 – $65" },
      { name: "Individual Flare Mink Eyelashes", price: "$75 – $120" },
    ],
  },
  {
    id: "microblading",
    title: "Microblading (Permanent Make Up)",
    note: "Ask for the price for corrections and previous work.",
    items: [
      { name: "Brows", price: "$350" },
      { name: "Lip Neutralization", price: "$100" },
      { name: "Lip Color Blush", price: "$350" },
      { name: "Eye Liner / Lashes Enhancement", price: "$250" },
    ],
  },
  {
    id: "red-light",
    title: "Red Light Therapy",
    note: "Enhances facial results, soothes and calms the skin, boosts collagen production, gentle and non-invasive.",
    items: [{ name: "Single Session — 30 Min", price: "$45" }],
  },
  {
    id: "packages",
    title: "Packages",
    items: [
      { name: "Eyebrows + Tint", price: "$20" },
      { name: "Eyebrows + Upper Lips + Tint", price: "$25" },
      { name: "Deep Cleansing Facial + Full Body Relaxing Massage", price: "$140" },
      { name: "Face Polish + Full Face Wax", price: "$50" },
      { name: "Wood Therapy Session x 6", price: "$450" },
      { name: "Brazilian Wax Touch Up (2–3 Weeks)", price: "$45" },
    ],
  },
];
