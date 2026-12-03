import { contact } from "@/content/site";

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${contact.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function telLink() {
  return `tel:${contact.phone}`;
}

export type BookingFields = {
  name: string;
  phone: string;
  car: string;
  size: string;
  service: string;
  date?: string;
  notes?: string;
};

export function bookingMessage(mode: "book" | "estimate", f: BookingFields) {
  const head =
    mode === "book"
      ? "Hi, I would like to book an inspection."
      : "Hi, I would like a price estimate.";
  const lines = [
    head,
    `Name: ${f.name}`,
    `Phone: ${f.phone}`,
    `Car: ${f.car} (${f.size})`,
    `Service: ${f.service}`,
  ];
  if (f.date) lines.push(`Preferred date: ${f.date}`);
  if (f.notes) lines.push(`Notes: ${f.notes}`);
  return lines.join("\n");
}
