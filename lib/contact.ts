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
};

export function bookingMessage(f: BookingFields) {
  const lines = ["Hi, I would like to book an inspection."];
  if (f.name) lines.push(`Name: ${f.name}`);
  if (f.phone) lines.push(`Phone: ${f.phone}`);
  lines.push(`Car: ${f.car || "Not given"} (${f.size})`);
  lines.push(`Service: ${f.service}`);
  if (f.date) lines.push(`Preferred date: ${f.date}`);
  return lines.join("\n");
}
