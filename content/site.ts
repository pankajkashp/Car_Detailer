export const PLACEHOLDER = "PLACEHOLDER";

export const brand = {
  name: "NOIR&GLOSS",
  full: "NOIR&GLOSS Detail Studio",
  tagline: "Armor for your paint.",
  description:
    "PPF, ceramic coating and paint correction, done in a controlled studio.",
  year: "2026",
};

export const contact = {
  phone: "+910000000000",
  phoneDisplay: "+91 00000 00000",
  whatsapp: "910000000000",
  email: "studio@example.com",
  address: "[STUDIO ADDRESS]",
  city: "[CITY]",
  hours: [
    { days: "Mon - Sat", time: "10:00 - 19:00" },
    { days: "Sun", time: "By appointment" },
  ],
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=detailing+studio",
  instagram: "https://instagram.com/",
  isPlaceholder: true,
};

export const nav = [
  { label: "Protection", href: "#parts" },
  { label: "Process", href: "#apply" },
  { label: "Studio", href: "#studio" },
  { label: "Packages", href: "#packages" },
  { label: "Visit", href: "#location" },
];

export const cta = {
  book: "Book inspection",
  call: "Call",
  whatsapp: "WhatsApp",
  estimate: "Get an estimate",
};

export const preloader = {
  label: "Warming up the studio",
};

export const showroom = {
  headline: ["Armor for", "your paint."],
  line: "PPF, ceramic coating and paint correction, done in a controlled studio.",
  scrollHint: "Scroll to enter",
};

export type SpecRow = { label: string; value: string };

export type Part = {
  id: string;
  name: string;
  clip: string;
  copy: string;
  specs: SpecRow[];
};

const specTemplate = (): SpecRow[] => [
  { label: "Thickness", value: "[THICKNESS]" },
  { label: "GSM", value: "[GSM]" },
  { label: "Warranty", value: "[WARRANTY YEARS]" },
  { label: "Finish", value: "[FINISH]" },
  { label: "Self-healing", value: "[YES/NO]" },
];

export const parts: Part[] = [
  {
    id: "hood",
    name: "Hood",
    clip: "hood",
    copy: "Takes stone chips at speed. The film takes the hit, your paint stays untouched.",
    specs: specTemplate(),
  },
  {
    id: "bumper",
    name: "Front bumper",
    clip: "bumper",
    copy: "First thing to scrape. Self-healing film closes light scratches by itself.",
    specs: specTemplate(),
  },
  {
    id: "headlights",
    name: "Headlights",
    clip: "headlights",
    copy: "Stops yellowing and haze. Stays clear.",
    specs: specTemplate(),
  },
  {
    id: "mirrors",
    name: "Mirrors",
    clip: "mirrors",
    copy: "Small, exposed, always chipped. Cheap to protect.",
    specs: specTemplate(),
  },
  {
    id: "doors",
    name: "Doors",
    clip: "doors",
    copy: "Door edges and handles collect swirls. Film keeps them smooth.",
    specs: specTemplate(),
  },
  {
    id: "roof",
    name: "Roof",
    clip: "roof",
    copy: "Sun and bird drops fade paint. Coating makes them wipe off.",
    specs: specTemplate(),
  },
  {
    id: "rear",
    name: "Rear",
    clip: "rear",
    copy: "Bumper-lip and trunk edge scratches from loading. Covered.",
    specs: specTemplate(),
  },
];

export const partsSection = {
  title: "Every panel, its own armor.",
  line: "Scroll to take the car apart. See what hits each panel and what the film does about it.",
  finale: "Every panel, covered.",
};

export const applySection = {
  title: "How the armor goes on.",
  line: "Five stages, one controlled bay. No shortcuts between them.",
  steps: [
    { name: "Decontaminate", line: "Wash, clay and iron remover lift what a normal wash leaves behind." },
    { name: "Correct", line: "Machine polishing removes swirls so nothing gets sealed under the film." },
    { name: "Coat", line: "Ceramic bonds to the clear coat and makes water and dirt slide off." },
    { name: "Film", line: "PPF is cut to each panel and laid edge to edge, wrapped where it can be." },
    { name: "Reveal", line: "Cured under lights, inspected panel by panel, then handed back." },
  ],
};

export const beforeAfter = {
  title: "Same panel. Before and after.",
  line: "Drag the line. Left is the paint that came in. Right is the paint that left.",
  before: "Before",
  after: "After",
  sliderLabel: "Before and after comparison",
};

export const materials = {
  title: "Pick the finish.",
  line: "Four ways to protect the same paint. Tap one to see it on the car.",
  lensHint: "Move over the panel to see the film",
  items: [
    { id: "ppf", name: "Clear gloss PPF", line: "Invisible film, full gloss, takes chips and light scratches.", finish: "ppf" },
    { id: "satin", name: "Satin PPF", line: "Same protection, soft low-sheen look.", finish: "wrap" },
    { id: "colour", name: "Colour PPF", line: "Changes the colour and protects at the same time.", finish: "wrap" },
    { id: "ceramic", name: "Ceramic top coat", line: "Hard glossy layer, water beads and slides off.", finish: "ceramic" },
  ],
};

export const finishes = [
  { id: "bare", name: "Bare paint", clip: "studio_bare" },
  { id: "ceramic", name: "Ceramic", clip: "studio_ceramic" },
  { id: "ppf", name: "PPF", clip: "studio_ppf" },
  { id: "wrap", name: "Colour wrap", clip: "studio_wrap" },
] as const;

export const studio = {
  title: "Turn it. Change it.",
  line: "Drag to rotate. Pick a finish to see the same car after the studio.",
  dragHint: "Drag to rotate",
};

export const packages = {
  title: "Choose your armor.",
  line: "Every package starts with an inspection. Prices depend on car size and paint condition.",
  items: [
    {
      id: "gloss",
      name: "Gloss Care",
      line: "Correction and a protective sealant for paint that needs its shine back.",
      includes: ["Decontamination wash", "Single-stage polish", "Sealant layer", "Interior refresh"],
      price: PLACEHOLDER,
      warranty: PLACEHOLDER,
      recommended: false,
    },
    {
      id: "ceramic",
      name: "Ceramic 9H",
      line: "Correction plus a hard ceramic layer. The one most owners choose.",
      includes: ["Full decontamination", "Two-stage correction", "9H ceramic coating", "Wheels and glass coated", "Aftercare kit"],
      price: PLACEHOLDER,
      warranty: PLACEHOLDER,
      recommended: true,
    },
    {
      id: "ppf",
      name: "PPF Shield",
      line: "Self-healing film on every exposed panel, ceramic on top.",
      includes: ["Full decontamination", "Correction", "PPF on chosen panels", "Ceramic top coat", "Annual inspection"],
      price: PLACEHOLDER,
      warranty: PLACEHOLDER,
      recommended: false,
    },
  ],
};

export const booking = {
  title: "Book your inspection.",
  line: "Tell us about the car. We reply on WhatsApp with a slot, or a price if you asked for one.",
  modes: { book: "Book inspection", estimate: "Get an estimate" },
  sizes: ["Hatchback", "Sedan", "SUV"],
  services: ["Gloss Care", "Ceramic 9H", "PPF Shield", "Colour wrap", "Not sure yet"],
  submit: { book: "Send on WhatsApp", estimate: "Ask for a price" },
};

export const faq = [
  { q: "Ceramic or PPF, which one do I need?", a: "Ceramic makes paint glossy and easy to clean. PPF is a physical film that takes chips and scratches. Many owners do PPF on the front and ceramic on the rest." },
  { q: "How long does it take?", a: "Gloss Care takes a day. Ceramic takes two to three days. Full PPF takes four to six days." },
  { q: "How do I wash it after?", a: "Wait a week, then a two-bucket hand wash with pH neutral shampoo. No automatic brush washes." },
  { q: "What if the film gets scratched?", a: "Light scratches close with heat from the sun or warm water. Deeper damage on one panel can be replaced on its own." },
  { q: "Does the price change with car size?", a: "Yes. Hatchbacks, sedans and SUVs have different panel areas, so the quote depends on the car and the paint condition." },
  { q: "Do you check the paint first?", a: "Always. Every job starts with an inspection under studio lights so the quote matches the car." },
];

export const location = {
  title: "Visit the studio.",
  line: "Inspections by appointment. Drive in, see the bay, see your paint under the lights.",
  mapsLabel: "Open in Google Maps",
};

export const footer = {
  legal: "All business details on this site are placeholders until confirmed.",
  links: [
    { label: "Instagram", href: contact.instagram },
    { label: "WhatsApp", href: `https://wa.me/${contact.whatsapp}` },
  ],
};
