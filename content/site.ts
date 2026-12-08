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
  { label: "Visit", href: "#book" },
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

const FILM = "Clear TPU film, 6-8 mil";
const BRAND = "Set by film brand";

const filmSpecs = (stops: string, finish = "Gloss or matte"): SpecRow[] => [
  { label: "Layer", value: FILM },
  { label: "Stops", value: stops },
  { label: "Self-healing", value: "Light scratches, with heat" },
  { label: "Finish", value: finish },
  { label: "Warranty", value: BRAND },
];

export const parts: Part[] = [
  {
    id: "hood",
    name: "Hood",
    clip: "hood",
    copy: "Stone chips at highway speed. The film takes the hit instead of your paint.",
    specs: filmSpecs("Stone chips, bug acid"),
  },
  {
    id: "bumper",
    name: "Front bumper",
    clip: "bumper",
    copy: "First to scrape, first to scuff. Light scratches in the film fade with heat.",
    specs: filmSpecs("Chips, scuffs"),
  },
  {
    id: "headlights",
    name: "Headlights",
    clip: "headlights",
    copy: "Clear film takes the chips and blocks the UV that turns lenses yellow.",
    specs: [
      { label: "Layer", value: "Clear headlight film" },
      { label: "Stops", value: "Chips, UV yellowing" },
      { label: "Self-healing", value: "Light scratches, with heat" },
      { label: "Finish", value: "Clear gloss" },
      { label: "Warranty", value: BRAND },
    ],
  },
  {
    id: "mirrors",
    name: "Mirrors",
    clip: "mirrors",
    copy: "Small, exposed, always the first to chip. A quick panel to cover.",
    specs: filmSpecs("Chips, scuffs"),
  },
  {
    id: "doors",
    name: "Doors",
    clip: "doors",
    copy: "Rings, keys, bags. Door edges and handle cups take it all. Film keeps them smooth.",
    specs: filmSpecs("Edge chips, swirls"),
  },
  {
    id: "roof",
    name: "Roof",
    clip: "roof",
    copy: "Sun bakes it, birds mark it. Coating slows the fade and lets droppings wipe off before they etch.",
    specs: [
      { label: "Layer", value: "Ceramic coating or film" },
      { label: "Stops", value: "Slows UV fade, etching" },
      { label: "Self-healing", value: "Film only" },
      { label: "Finish", value: "Gloss or matte" },
      { label: "Warranty", value: "Set by product brand" },
    ],
  },
  {
    id: "rear",
    name: "Rear",
    clip: "rear",
    copy: "Grit off the rear tyres sandblasts the bumper and engine cover. The film takes it.",
    specs: filmSpecs("Grit, loading scuffs"),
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
    { id: "ppf", name: "Clear gloss PPF", line: "Invisible TPU film. Takes stone chips, and light scratches fade with heat.", finish: "ppf" },
    { id: "satin", name: "Matte PPF", line: "The same film with a satin, low-glare look. No wax or polish, only matte-safe care.", finish: "mate_ppf" },
    { id: "colour", name: "Colour PPF", line: "A colour change in thick TPU film, so it still takes chips. Vinyl wrap only changes the look.", finish: "color_ppf" },
    { id: "ceramic", name: "Ceramic coating", line: "A hard, water-repelling layer. Slows UV fade and etching, makes washing easy. It does not stop chips.", finish: "ceramic" },
  ],
  compare: {
    title: "What each layer does.",
    note: "A general guide from how these products work. Exact results depend on the brand we use on your car, which we name at the inspection.",
    cols: ["Clear PPF", "Matte PPF", "Colour PPF", "Vinyl wrap", "Ceramic"],
    rows: [
      { label: "Stone chips", values: ["Takes them", "Takes them", "Takes them", "Very little", "No"] },
      { label: "Light scratches", values: ["Fade with heat", "Fade with heat", "Fade with heat", "No", "Resists fine swirls"] },
      { label: "UV and fading", values: ["Shields paint", "Shields paint", "Shields paint", "Can fade itself", "Slows it"] },
      { label: "Droppings, etching", values: ["Barrier", "Barrier", "Barrier", "Barrier", "Slows it"] },
      { label: "Water beading", values: ["Topcoat based", "Topcoat based", "Topcoat based", "No", "Yes"] },
      { label: "Changes the look", values: ["No", "Satin finish", "New colour", "New colour", "Deeper gloss"] },
      { label: "Typical thickness", values: ["6-8 mil", "6-8 mil", "About 8 mil", "3-4 mil", "Thin liquid layer"] },
    ],
  },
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
        { label: "Layer", value: "Clear PPF or ceramic" },
        { label: "Sheen", value: "High gloss" },
        { label: "Care", value: "pH-neutral hand wash" },
        { label: "Warranty", value: "Set by product brand" },
      ],
    },
    {
      id: "matte",
      name: "Matte",
      clip: "studio_tour_2",
      poster: "/img/studio_wrap.webp",
      line: "Satin film, low glare. Quiet on the outside, armor underneath.",
      specs: [
        { label: "Layer", value: "Matte PPF" },
        { label: "Sheen", value: "Satin, low glare" },
        { label: "Care", value: "No wax, no polish" },
        { label: "Warranty", value: "Set by film brand" },
      ],
    },
  ],
};

export const packages = {
  title: "Choose your armor.",
  line: "Every package starts with an inspection under studio lights, so the quote matches your car.",
  note: "Price: quoted after inspection · Warranty: set by the film or coating brand",
  items: [
    {
      id: "gloss",
      name: "Gloss Care",
      line: "Correction and a protective sealant for paint that needs its shine back.",
      includes: ["Decontamination wash", "Single-stage machine polish", "Sealant layer"],
      highlights: ["Swirls out", "Gloss back"],
      recommended: false,
    },
    {
      id: "ceramic",
      name: "Ceramic 9H",
      line: "Correction plus a ceramic coating for deep gloss and easy washing.",
      includes: ["Full decontamination", "Paint correction", "9H ceramic coating", "Wheels and glass on request"],
      highlights: ["9H hardness", "Water beads off"],
      recommended: true,
    },
    {
      id: "ppf",
      name: "PPF Shield",
      line: "Self-healing film on the panels you choose, ceramic on top if you want it.",
      includes: ["Full decontamination", "Correction where needed", "PPF on chosen panels", "Ceramic over the film on request"],
      highlights: ["Stops stone chips", "Self-healing"],
      recommended: false,
    },
  ],
};

export const booking = {
  title: "Book your inspection.",
  line: "Tell us about the car. We reply on WhatsApp with a slot.",
  sizes: ["Hatchback", "Sedan", "SUV"],
  services: ["Gloss Care", "Ceramic 9H", "PPF Shield", "Colour wrap", "Not sure yet"],
  submit: "Send on WhatsApp",
  fields: {
    name: "Your name",
    phone: "Phone",
    car: "Car model",
    size: "Car size",
    service: "Service",
    date: "Preferred date",
  },
  optional: "Optional",
  required: "Required",
  carHint: "Make, model and year",
  sent: "WhatsApp opened in a new tab with your message. Send it there and we will reply.",
  whatsappLabel: "Chat on WhatsApp",
  ai: { label: "Book by chat", hint: "Replies in seconds" },
  visit: "Visit",
  mapsLabel: "Open in Google Maps",
  pick: "Book this",
};

export const faqSection = {
  title: "Before you ask.",
  line: "The questions every owner asks at the first inspection.",
  top: 5,
  more: "Still have a question?",
  ask: "Ask AI",
};

export const faq = [
  { q: "Ceramic or PPF, which one do I need?", a: "PPF is a thick, flexible film that takes stone chips and scuffs. Ceramic is a thin, hard layer that adds gloss, repels water and slows UV fade and etching, but it does not stop chips. Many owners put PPF on the front and ceramic on the rest, or ceramic over the film." },
  { q: "Does 9H mean the coating is scratch-proof?", a: "No. 9H is a pencil hardness test (ASTM D3363). It shows the cured coating resists fine scratches and wash swirls. It says nothing about stone chips, which is what film is for." },
  { q: "Vinyl wrap or colour PPF?", a: "Both change the colour. Vinyl is thinner, around 3 to 4 mil, and mainly changes the look. Colour PPF is thick TPU film, around 8 mil, so it also takes chips and light scratches fade with heat. It costs more." },
  { q: "How long does it take?", a: "Full-body PPF usually needs 2 to 5 days in the bay. Ceramic is shorter, then the coating keeps curing for a while after you drive away. The exact time is confirmed at the inspection." },
  { q: "How do I wash it after?", a: "Wait about a week before the first wash, then hand wash with a pH-neutral shampoo and avoid automatic brush washes. On matte film, skip wax and polish and use matte-safe products only." },
  { q: "What if the film gets scratched?", a: "Light scratches in most modern films fade with heat from the sun or warm water. A deep cut on one panel can be re-filmed on its own." },
  { q: "Who sets the warranty?", a: "The film or coating brand does. We tell you the brand, the product and its warranty terms before any work starts." },
  { q: "Do you check the paint first?", a: "Always. Every job starts with an inspection under studio lights so the quote matches the car." },
];

export const footer = {
  legal: "All business details on this site are placeholders until confirmed.",
  credit: {
    prefix: "Crafted and developed by",
    name: "Pankaj",
  },
  links: [
    { label: "Instagram", href: contact.instagram },
    { label: "WhatsApp", href: `https://wa.me/${contact.whatsapp}` },
  ],
};

export const concierge = {
  name: "NOIR AI Assistant",
  role: "Online · replies in seconds",
  open: "Open the AI chat assistant",
  bubble: "Ask AI",
  close: "Close chat",
  reset: "Start a new chat",
  suggestLabel: "Suggested questions",
  suggest: {
    timeline: ["Tomorrow", "This weekend", "Next week"],
    ppf: ["Gloss or matte PPF?", "How long does PPF take?", "Can ceramic go on top of PPF?"],
    ceramic: ["When can I wash after ceramic?", "Does ceramic stop stone chips?", "Should I polish before ceramic?"],
    wrap: ["Colour PPF or vinyl wrap?", "Does a vinyl wrap protect the paint?"],
    polish: ["Can deep scratches be removed?", "Should I polish before ceramic?"],
    interior: ["What does interior detailing cover?", "Can old stains come out?"],
    general: ["What does PPF cost for my car?", "Ceramic coating or PPF, which one should I choose?"],
    book: "I want to book an inspection.",
    callback: "Please ask the owner to call me.",
  },
  greeting: "Welcome to NOIR&GLOSS. I can help with PPF, ceramic coating, wraps and booking an inspection. Which car do you drive?",
  chips: [
    { label: "PPF price", send: "What does PPF cost for my car?" },
    { label: "Ceramic vs PPF", send: "Ceramic coating or PPF, which one should I choose?" },
    { label: "Book inspection", send: "I want to book an inspection." },
    { label: "Request a call back", send: "Please ask the owner to call me." },
  ],
  placeholder: "Ask about PPF, ceramic, wraps...",
  send: "Send",
  inputLabel: "Your message",
  human: "Talk to human",
  humanIntro: "Hi, I was chatting with the NOIR AI Assistant on your website.",
  typing: "NOIR AI is typing",
  error: "Something went wrong. Please try again or tap Talk to human.",
  disclaimer: "AI assistant. Prices and dates are confirmed by the studio.",
};
