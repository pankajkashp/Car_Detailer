export const PLACEHOLDER = "PLACEHOLDER";

export const brand = {
  name: "NOIR&GLOSS",
  full: "NOIR&GLOSS Detail Studio",
  tagline: "Armor for your paint.",
  description:
    "Paint protection film (PPF), ceramic coating and paint correction in a controlled detailing studio. Book an inspection or ask for a price on WhatsApp.",
  year: "2026",
};

export const contact = {
  phone: "+910000000000",
  phoneDisplay: "+91 00000 00000",
  whatsapp: "910000000000",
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
};

export const showroom = {
  headline: ["Armor for", "your paint."],
  line: "Paint protection film, ceramic and correction. Done slow, under studio light.",
  scrollHint: "Scroll to step inside",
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
    copy: "Stone chips at highway speed. The film takes the hit. Your paint never feels it.",
    specs: specTemplate(),
  },
  {
    id: "bumper",
    name: "Front bumper",
    clip: "bumper",
    copy: "First to scrape, first to scuff. Self-healing film closes light scratches on its own.",
    specs: specTemplate(),
  },
  {
    id: "headlights",
    name: "Headlights",
    clip: "headlights",
    copy: "No yellowing. No haze. The lights stay as clear as day one.",
    specs: specTemplate(),
  },
  {
    id: "mirrors",
    name: "Mirrors",
    clip: "mirrors",
    copy: "Small, exposed, always the first to chip. The cheapest panel to protect.",
    specs: specTemplate(),
  },
  {
    id: "doors",
    name: "Doors",
    clip: "doors",
    copy: "Rings, keys, bags. Door edges take it all. Film keeps them smooth.",
    specs: specTemplate(),
  },
  {
    id: "roof",
    name: "Roof",
    clip: "roof",
    copy: "Sun bakes it, birds mark it. Coating makes it wipe clean.",
    specs: specTemplate(),
  },
  {
    id: "rear",
    name: "Rear",
    clip: "rear",
    copy: "Grit off the rear tyres sandblasts the bumper and engine cover. The film takes it.",
    specs: specTemplate(),
  },
];

export const partsSection = {
  title: "Take it apart. Panel by panel.",
  line: "Every panel takes a different hit. Scroll to see what each one faces, and what stops it.",
  finale: "Every panel. Covered.",
};

export const applySection = {
  title: "Five stages. Zero shortcuts.",
  line: "One controlled bay. Every stage finished before the next one starts.",
  steps: [
    { name: "Decontaminate", line: "Wash, clay and iron remover. Everything a normal wash leaves behind, gone." },
    { name: "Correct", line: "Machine polish takes the swirls out. Nothing gets sealed in." },
    { name: "Coat", line: "Ceramic bonds to the clear coat. Water beads, dirt slides." },
    { name: "Film", line: "Film cut to every panel, laid edge to edge, wrapped where it can be." },
    { name: "Reveal", line: "Cured under lights. Inspected panel by panel. Then the keys come back." },
  ],
};

export const beforeAfter = {
  title: "Same panel. Different story.",
  line: "Drag the line. Left is how it came in. Right is how it left.",
  before: "Before",
  after: "After",
  sliderLabel: "Before and after comparison",
};

export const materials = {
  title: "Pick your finish.",
  line: "Four ways to protect one paint. Tap a finish and see it on the car.",
  lensHint: "Move over the panel to see the film",
  lensHintTouch: "Drag across the panel to see the film",
  items: [
    { id: "ppf", name: "Clear gloss PPF", line: "Invisible. Full gloss. Takes the chips so the paint does not.", finish: "ppf" },
    { id: "satin", name: "Satin PPF", line: "All the protection, with a soft satin sheen.", finish: "wrap" },
    { id: "colour", name: "Colour PPF", line: "A new colour with the same armor underneath.", finish: "wrap" },
    { id: "ceramic", name: "Ceramic top coat", line: "A hard glass-like layer. Water beads and runs off.", finish: "ceramic" },
  ],
};

export const studio = {
  title: "Two finishes. One armor.",
  line: "Point at a car to walk up to it. Gloss or matte, the protection underneath is the same.",
  hint: "Move your cursor to a car",
  hintTouch: "Tap a car to step closer",
  stops: [
    {
      id: "gloss",
      name: "Gloss",
      clip: "studio_tour_1",
      poster: "/img/studio_ppf.webp",
      line: "Mirror-deep shine. Every reflection sharp, every panel sealed.",
      specs: [
        { label: "Layer", value: "[CERAMIC / CLEAR PPF]" },
        { label: "Sheen", value: "High gloss" },
        { label: "Warranty", value: "[WARRANTY YEARS]" },
        { label: "Care", value: "[CARE NOTE]" },
      ],
    },
    {
      id: "matte",
      name: "Matte",
      clip: "studio_tour_2",
      poster: "/img/studio_wrap.webp",
      line: "Satin film, zero glare. Quiet on the outside, armor underneath.",
      specs: [
        { label: "Layer", value: "[SATIN PPF / WRAP]" },
        { label: "Sheen", value: "Satin" },
        { label: "Warranty", value: "[WARRANTY YEARS]" },
        { label: "Care", value: "[CARE NOTE]" },
      ],
    },
  ],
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
  fields: {
    name: "Your name",
    phone: "Phone",
    car: "Car model",
    size: "Car size",
    service: "Service",
    date: "Preferred date",
    notes: "Anything we should know",
  },
  optional: "Optional",
  required: "Required",
  carHint: "Make, model and year",
  sent: "WhatsApp opened in a new tab with your message. Send it there and we will reply.",
  whatsappLabel: "Chat on WhatsApp",
  pick: "Book this",
};

export const faqSection = {
  title: "Before you ask.",
  line: "The questions every owner asks at the first inspection.",
};

export const faq = [
  { q: "Ceramic or PPF, which one do I need?", a: "Ceramic makes paint glossy and easy to clean. PPF is a physical film that takes chips and scratches. Many owners do PPF on the front and ceramic on the rest." },
  { q: "How long does it take?", a: "Gloss Care: [DAYS]. Ceramic 9H: [DAYS]. Full PPF: [DAYS]. The exact time is confirmed at the inspection." },
  { q: "How do I wash it after?", a: "Wait a week, then a two-bucket hand wash with pH neutral shampoo. No automatic brush washes." },
  { q: "What if the film gets scratched?", a: "Light scratches close with heat from the sun or warm water. Deeper damage on one panel can be replaced on its own." },
  { q: "Does the price change with car size?", a: "Yes. Hatchbacks, sedans and SUVs have different panel areas, so the quote depends on the car and the paint condition." },
  { q: "Do you check the paint first?", a: "Always. Every job starts with an inspection under studio lights so the quote matches the car." },
];

export const location = {
  title: "Visit the studio.",
  line: "By appointment. Drive in, see the bay, see your paint under the lights.",
  mapsLabel: "Open in Google Maps",
};

export const footer = {
  legal: "All business details on this site are placeholders until confirmed.",
  links: [
    { label: "Instagram", href: contact.instagram },
    { label: "WhatsApp", href: `https://wa.me/${contact.whatsapp}` },
  ],
};
