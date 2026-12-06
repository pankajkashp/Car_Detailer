export type LeadInput = {
  type?: string;
  name?: string;
  phone?: string;
  car?: string;
  service?: string;
  timeline?: string;
  notes?: string;
};

export type LeadScore = "HOT" | "WARM" | "COLD";

const clean = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export function normalizePhone(raw: string) {
  let d = raw.replace(/\D/g, "");
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  if (d.length === 10 && /^[6-9]/.test(d)) d = `91${d}`;
  return d.length >= 10 && d.length <= 13 ? d : "";
}

const WORDS: [RegExp, number][] = [
  [/\b(today|asap|urgent|right away|aaj|abhi|turant)\b/, 0],
  [/\b(tomorrow|kal)\b/, 1],
  [/\b(day after|parso|parson)\b/, 2],
  [/\b(this week|is hafte|is week|weekend|monday|tuesday|wednesday|thursday|friday|saturday|sunday|somvar|mangalvar|budhvar|guruvar|shukravar|shanivar|ravivar|itvaar)\b/, 7],
  [/\b(next week|agle hafte|agle week|agla hafta)\b/, 14],
  [/\b(next month|agle mahine|agla mahina)\b/, 30],
];

export function timelineDays(text: string) {
  const t = text.toLowerCase();
  const n = t.match(/(\d+)\s*(day|days|din)\b/);
  if (n) return Number(n[1]);
  const w = t.match(/(\d+)\s*(week|weeks|hafte|hafta)\b/);
  if (w) return Number(w[1]) * 7;
  const m = t.match(/(\d+)\s*(month|months|mahine|mahina)\b/);
  if (m) return Number(m[1]) * 30;
  for (const [re, days] of WORDS) if (re.test(t)) return days;
  return null;
}

export function scoreLead(lead: { type?: string; phone: string; service: string; timeline: string }): LeadScore {
  if (!lead.phone) return "COLD";
  if (!lead.service) return lead.type === "callback" ? "WARM" : "COLD";
  const days = lead.timeline ? timelineDays(lead.timeline) : null;
  return days !== null && days <= 14 ? "HOT" : "WARM";
}

export function buildLead(input: LeadInput) {
  const lead = {
    type: clean(input.type, 20).toLowerCase() === "callback" ? "callback" : "booking",
    name: clean(input.name, 80),
    phone: normalizePhone(clean(input.phone, 30)),
    car: clean(input.car, 80),
    service: clean(input.service, 80),
    timeline: clean(input.timeline, 80),
    notes: clean(input.notes, 500),
  };
  return { ...lead, score: scoreLead(lead), createdAt: new Date().toISOString() };
}

export type Lead = ReturnType<typeof buildLead>;

export async function saveLead(input: LeadInput): Promise<{ ok: boolean; reason?: string; lead: Lead }> {
  const lead = buildLead(input);
  if (!lead.name || !lead.phone) return { ok: false, reason: "missing_name_or_phone", lead };
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return { ok: false, reason: "webhook_not_configured", lead };
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ secret: process.env.LEAD_WEBHOOK_SECRET ?? "", lead }),
      signal: AbortSignal.timeout(8000),
    });
    const body = await res.json().catch(() => null);
    return body?.ok ? { ok: true, lead } : { ok: false, reason: body?.error ?? `http_${res.status}`, lead };
  } catch {
    return { ok: false, reason: "webhook_unreachable", lead };
  }
}
