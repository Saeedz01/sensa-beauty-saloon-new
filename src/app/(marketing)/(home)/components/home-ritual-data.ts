export type Treatment = {
  id: string;
  no: string;
  word: string;
  kicker: string;
  title: string;
  benefit: string;
  from: string;
  image: string;
  alt: string;
  position: string;
  items: { name: string; price: string }[];
  chips: [string, string];
  glow: string;
};

export const TREATMENTS: Treatment[] = [
  {
    id: "threading",
    no: "01",
    word: "Shape",
    kicker: "Threading & Waxing",
    title: "Brows shaped, line by line.",
    benefit:
      "Precise threading and tinting define the arch, gentle waxing leaves face and body clean and smooth.",
    from: "$5",
    image: "/images/sensa-brows.webp",
    alt: "Shaped eyebrow and eyelashes close up",
    position: "42% 16%",
    items: [
      { name: "Eyebrow Threading", price: "$7" },
      { name: "Eyebrow Tinting", price: "$15" },
      { name: "Full Face Wax", price: "$35" },
    ],
    chips: ["Eyebrow Threading · $7", "Licensed Aesthetician"],
    glow: "rgb(193 39 45 / .55)",
  },
  {
    id: "facials",
    no: "02",
    word: "Glow",
    kicker: "Facials & Skin Care",
    title: "Deep cleanse to lit-from-within glow.",
    benefit:
      "Glow polish, deep cleansing, hydrating and HydraFacial treatments, chosen for your skin on the day.",
    from: "$20",
    image: "/images/sensa-facial.webp",
    alt: "Relaxing facial treatment at SenSa Beauty and Spa",
    position: "50% 42%",
    items: [
      { name: "Glow Polish", price: "$20" },
      { name: "Deep Cleansing", price: "$70" },
      { name: "HydraFacial + Red Light", price: "$125" },
    ],
    chips: ["HydraFacial · $125", "Red light options"],
    glow: "rgb(201 162 39 / .5)",
  },
  {
    id: "lashes",
    no: "03",
    word: "Frame",
    kicker: "Eyelash Extensions",
    title: "Lashes that frame every look.",
    benefit:
      "Cluster, individual and flare mink extensions — soft and natural for every day, glamorous for the occasion.",
    from: "$20",
    image: "/images/sensa-brows.webp",
    alt: "Long eyelash extensions close up",
    position: "56% 58%",
    items: [
      { name: "Cluster Extensions", price: "$20 – $40" },
      { name: "Individual Extensions", price: "$45 – $65" },
      { name: "Flare Mink Lashes", price: "$75 – $120" },
    ],
    chips: ["Flare Mink · $75 – $120", "Soft to glamorous"],
    glow: "rgb(138 106 79 / .55)",
  },
  {
    id: "massage",
    no: "04",
    word: "Restore",
    kicker: "Massage & Red Light",
    title: "Unwind, then let the light heal.",
    benefit:
      "Relaxing, deep tissue, hot stone and aromatherapy massage — every session ends with complimentary red light therapy.",
    from: "$45",
    image: "/images/sensa-massage.webp",
    alt: "Relaxing back massage with warm towels",
    position: "50% 45%",
    items: [
      { name: "Relaxing Massage · 30 Min", price: "$45" },
      { name: "Relaxing Massage · 1 Hour", price: "$80" },
      { name: "Red Light Session · 30 Min", price: "$45" },
    ],
    chips: ["Free 20-min red light", "With every massage"],
    glow: "rgb(193 39 45 / .65)",
  },
];

export const PARTICLES = [
  { left: "6%", top: "18%", size: 5, blur: 0 },
  { left: "12%", top: "72%", size: 8, blur: 2 },
  { left: "20%", top: "34%", size: 4, blur: 0 },
  { left: "30%", top: "86%", size: 6, blur: 1 },
  { left: "44%", top: "12%", size: 5, blur: 1 },
  { left: "55%", top: "80%", size: 9, blur: 3 },
  { left: "64%", top: "22%", size: 4, blur: 0 },
  { left: "73%", top: "64%", size: 6, blur: 1 },
  { left: "82%", top: "30%", size: 5, blur: 0 },
  { left: "90%", top: "76%", size: 8, blur: 2 },
  { left: "94%", top: "44%", size: 4, blur: 0 },
  { left: "38%", top: "58%", size: 5, blur: 2 },
];
