import { brand, contact, faq as siteFaq } from "@/content/site";

export type PriceRange = { min: number | null; max: number | null };
export type CarSize = "hatchback" | "sedan" | "suv" | "large";

export const CAR_SIZES: Record<CarSize, string> = {
  hatchback: "hatchbacks and small city cars, under about 4 m long",
  sedan: "regular sedans of about 4 to 4.8 m",
  suv: "compact and mid-size SUVs and crossovers with 5 seats, up to about 4.6 m",
  large: "7-seat or ladder-frame SUVs, MUVs, pickups, anything over about 4.8 m, and every luxury, performance, coupe or sports car",
};

export const SIZE_AREA_SQFT: Record<CarSize, number | null> = {
  hatchback: null,
  sedan: null,
  suv: null,
  large: null,
};

export type Service = {
  id: string;
  name: string;
  what: string;
  benefits: string[];
  limits: string;
  prices: Record<CarSize, PriceRange>;
  ratePerSqFt: PriceRange;
  duration: string | null;
  warranty: string | null;
};

const PRICE_NOT_SET: PriceRange = { min: null, max: null };
const NOT_SET_BY_SIZE: Record<CarSize, PriceRange> = { hatchback: PRICE_NOT_SET, sedan: PRICE_NOT_SET, suv: PRICE_NOT_SET, large: PRICE_NOT_SET };

const round = (n: number) => Math.round(n / 500) * 500;

export function priceFor(service: Service, size: CarSize): PriceRange {
  const fixed = service.prices[size];
  if (fixed.min !== null && fixed.max !== null) return fixed;
  const area = SIZE_AREA_SQFT[size];
  const rate = service.ratePerSqFt;
  if (area && rate.min !== null && rate.max !== null) return { min: round(area * rate.min), max: round(area * rate.max) };
  return PRICE_NOT_SET;
}

export const SERVICES: Service[] = [
  {
    id: "ppf",
    name: "Paint protection film (PPF), clear gloss or matte",
    what: "A clear TPU film, about 6-8 mil thick, applied to chosen panels or the full body.",
    benefits: ["Takes stone chips and scuffs", "Light scratches in most modern films fade with heat", "Shields the paint from UV", "Gloss or matte finish"],
    limits: "Deep cuts need that panel re-filmed. Matte film must not be waxed or polished.",
    prices: NOT_SET_BY_SIZE,
    ratePerSqFt: PRICE_NOT_SET,
    duration: "Full body usually 2-5 days in the bay",
    warranty: null,
  },
  {
    id: "ceramic",
    name: "Ceramic coating",
    what: "A thin, hard liquid layer applied after paint correction. Rated 9H on the pencil hardness test (ASTM D3363).",
    benefits: ["Water beads and dirt rinses off", "Slows UV fade and etching from bird droppings", "Resists fine wash swirls", "Deeper gloss"],
    limits: "It does not stop stone chips. Droppings should still be cleaned off quickly. Needs about a week before the first wash.",
    prices: NOT_SET_BY_SIZE,
    ratePerSqFt: PRICE_NOT_SET,
    duration: null,
    warranty: null,
  },
  {
    id: "wrap",
    name: "Colour change: colour PPF or vinyl wrap",
    what: "Colour PPF is thick TPU film, about 8 mil. Vinyl wrap is thinner, about 3-4 mil.",
    benefits: ["New colour or finish without repainting", "Colour PPF also takes chips and self-heals light scratches"],
    limits: "Vinyl mainly changes the look and gives very little chip protection. Colour PPF costs more than vinyl.",
    prices: NOT_SET_BY_SIZE,
    ratePerSqFt: PRICE_NOT_SET,
    duration: null,
    warranty: null,
  },
  {
    id: "polishing",
    name: "Paint correction and polishing",
    what: "Machine polishing that removes a thin layer of clear coat to take out swirls and haze.",
    benefits: ["Removes light swirls and haze", "Brings the gloss back", "Best base before ceramic or PPF"],
    limits: "Deep scratches through the clear coat cannot be polished out.",
    prices: NOT_SET_BY_SIZE,
    ratePerSqFt: PRICE_NOT_SET,
    duration: null,
    warranty: null,
  },
  {
    id: "interior",
    name: "Interior detailing",
    what: "Deep clean of seats, carpets, dashboard and trims.",
    benefits: ["Removes dirt and stains", "Fresh cabin"],
    limits: "Some old stains may not come out fully.",
    prices: NOT_SET_BY_SIZE,
    ratePerSqFt: PRICE_NOT_SET,
    duration: null,
    warranty: null,
  },
];

export const STUDIO = {
  name: brand.full,
  phone: contact.isPlaceholder ? null : contact.phoneDisplay,
  address: contact.isPlaceholder ? null : contact.address,
  city: contact.isPlaceholder ? null : contact.city,
  hours: contact.hours.map((h) => `${h.days}: ${h.time}`).join(", "),
};

export const PROCESS = [
  "Inspection under studio lights",
  "Wash and decontamination",
  "Paint correction where needed",
  "Film or coating applied",
  "Final check and handover with care tips",
];

export const BOOKING_POLICY = {
  inspectionFirst: "Every job starts with an inspection so the quote matches the car.",
  deposit: null as string | null,
  cancellation: null as string | null,
  pickupDrop: null as string | null,
};

const EXTRA_FAQ = [
  { q: "Can I drive right after PPF?", a: "Yes. Avoid washing for about a week so the film settles." },
  { q: "When can I wash after ceramic?", a: "Wait about a week. The coating keeps curing for a while after you drive away." },
  { q: "How do I care for matte film?", a: "No wax, no polish. Use matte-safe shampoo and products only." },
  { q: "Should I polish before ceramic?", a: "Yes. The coating locks in whatever is under it, so swirls are corrected first." },
  { q: "Can I put ceramic on top of PPF?", a: "Yes. It adds gloss and water beading on top of the film." },
  { q: "Does film protect headlights?", a: "Clear headlight film takes chips and blocks the UV that yellows lenses." },
  { q: "Do I need an appointment?", a: "Yes. Book an inspection first so we can plan the bay time." },
];

export const FAQS = [...siteFaq, ...EXTRA_FAQ].slice(0, 15);
