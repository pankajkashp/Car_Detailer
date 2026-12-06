import { concierge } from "@/content/site";
import type { ChatItem } from "./MessageBubble";

type Topic = Exclude<keyof typeof concierge.suggest, "book" | "callback">;

const TOPICS: [Topic, RegExp][] = [
  ["ceramic", /ceramic|coating|सिरेमिक|कोटिंग/],
  ["wrap", /wrap|colou?r change|vinyl|रंग/],
  ["ppf", /ppf|film|फिल्म/],
  ["polish", /polish|swirl|scratch|correction|खरोंच/],
  ["interior", /interior|seat|cabin|stain|इंटीरियर/],
];

const ASKS_CONTACT = /phone|number|name|naam|नाम|नंबर/;
const ASKS_TIMELINE = /\bwhen\b|kab\b|which day|kis din|kaunsa din|preferred day|timeline|कब|किस दिन/;

export function suggestions(items: ChatItem[]) {
  const last = items[items.length - 1];
  if (!last || last.role !== "assistant" || !last.content) return [];
  const answer = last.content.toLowerCase();
  if (ASKS_CONTACT.test(answer)) return [];
  const asked = new Set(items.filter((m) => m.role === "user").map((m) => m.content.toLowerCase()));
  const user = [...items].reverse().find((m) => m.role === "user")?.content.toLowerCase() ?? "";
  const topic: Topic = ASKS_TIMELINE.test(answer)
    ? "timeline"
    : (TOPICS.find(([, re]) => re.test(user))?.[0] ?? TOPICS.find(([, re]) => re.test(answer))?.[0] ?? "general");
  const fresh = (s: string) => !asked.has(s.toLowerCase());
  if (topic === "timeline") return concierge.suggest.timeline;
  const next = concierge.suggest[topic].filter(fresh).slice(0, 2);
  const { book, callback } = concierge.suggest;
  return [...next, fresh(book) ? book : fresh(callback) ? callback : null].filter((s): s is string => !!s);
}
