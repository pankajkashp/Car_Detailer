import { concierge, contact } from "@/content/site";
import type { ChatItem } from "./MessageBubble";

const owner = process.env.NEXT_PUBLIC_OWNER_WHATSAPP || contact.whatsapp;

export function handoverUrl(items: ChatItem[]) {
  const asked = items
    .filter((m) => m.role === "user")
    .slice(-4)
    .map((m) => `- ${m.content.slice(0, 160)}`);
  const text = [concierge.humanIntro, ...(asked.length ? ["", "I asked:", ...asked] : [])].join("\n");
  return `https://wa.me/${owner}?text=${encodeURIComponent(text)}`;
}
