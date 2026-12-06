import { LlmError, streamChat, type ChatMessage, type ToolDef } from "@/lib/llm";
import { saveLead } from "@/lib/leads";
import { buildSystemPrompt } from "@/lib/systemPrompt";

const MAX_CHARS = 500;
const MAX_HISTORY = 12;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 20;
const OFFLINE = "The assistant is offline right now. Tap Talk to human below to reach the studio on WhatsApp.";
const LEAD_OK = "Done. Your request is with the studio and the owner will call you shortly to confirm.";
const LEAD_MISSING = "Please share your name and a valid 10-digit mobile number so the owner can call you.";
const LEAD_FAIL = "Sorry, I could not save your request right now. Tap Talk to human below to send it to the studio on WhatsApp.";

const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, v] of hits) if (v[v.length - 1] < now - WINDOW_MS) hits.delete(k);
  const recent = (hits.get(ip) ?? []).filter((t) => t > now - WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_REQUESTS;
}

const SAVE_LEAD: ToolDef = {
  name: "save_lead",
  description: "Send a booking or call-back request to the studio owner, who will call the customer. Call only when you have both name and phone number.",
  parameters: {
    type: "object",
    properties: {
      type: { type: "string", description: "booking if they want to book an inspection or job, callback if they want the owner or a person to call them" },
      name: { type: "string", description: "Customer name" },
      phone: { type: "string", description: "Customer phone number" },
      car: { type: "string", description: "Car make and model as the customer said it" },
      service: { type: "string", description: "Service wanted, e.g. PPF, ceramic coating, wrap, polishing, interior" },
      timeline: { type: "string", description: "Preferred day or time in their words, e.g. 'tomorrow', 'Saturday morning', 'next week'" },
      notes: { type: "string", description: "Anything else useful, short" },
    },
    required: ["name", "phone"],
  },
};

function parse(body: unknown): ChatMessage[] | string {
  const list = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(list) || !list.length) return "messages must be a non-empty array";
  const msgs: ChatMessage[] = [];
  for (const m of list.slice(-MAX_HISTORY)) {
    const role = (m as ChatMessage)?.role;
    const content = (m as ChatMessage)?.content;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string" || !content.trim()) return "invalid message";
    if (role === "user" && content.length > MAX_CHARS) return `messages are limited to ${MAX_CHARS} characters`;
    msgs.push({ role, content: content.trim().slice(0, 2000) });
  }
  if (msgs[msgs.length - 1].role !== "user") return "last message must be from the user";
  return msgs;
}

export async function POST(req: Request) {
  const ip = (req.headers.get("x-forwarded-for")?.split(",")[0] || req.headers.get("x-real-ip") || "local").trim();
  if (limited(ip)) return Response.json({ error: "Too many messages. Please wait a few minutes or tap Talk to human." }, { status: 429 });
  if (Number(req.headers.get("content-length") ?? 0) > 32_000) return Response.json({ error: "Request too large" }, { status: 413 });

  const body = await req.json().catch(() => null);
  const messages = parse(body);
  if (typeof messages === "string") return Response.json({ error: messages }, { status: 400 });

  const system = buildSystemPrompt();
  const enc = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      const send = (o: object) => controller.enqueue(enc.encode(`${JSON.stringify(o)}\n`));
      try {
        let call: Record<string, unknown> | null = null;
        let said = false;
        const run = async (tools?: ToolDef[]) => {
          for await (const ev of streamChat({ system, messages, tools, signal: req.signal })) {
            if (ev.type === "text") {
              said = true;
              send({ t: "d", v: ev.text });
            } else if (ev.name === "save_lead" && !call) call = ev.args;
          }
        };
        try {
          await run([SAVE_LEAD]);
        } catch (err) {
          if (!(err instanceof LlmError) || err.status !== 422 || said) throw err;
          console.error("[chat]", err.message);
          await run();
        }
        if (call) {
          const res = await saveLead(call);
          send({ t: "lead", ok: res.ok, missing: res.reason === "missing_name_or_phone" });
          send({ t: "d", v: ` ${res.ok ? LEAD_OK : res.reason === "missing_name_or_phone" ? LEAD_MISSING : LEAD_FAIL}` });
        }
      } catch (err) {
        if (!req.signal.aborted) {
          console.error("[chat]", err instanceof LlmError ? err.message : err);
          const status = err instanceof LlmError ? err.status : 500;
          send({ t: "e", v: status === 429 ? "The assistant is busy. Please try again in a minute." : OFFLINE });
        }
      }
      controller.close();
    },
  });

  return new Response(stream, { headers: { "content-type": "application/x-ndjson; charset=utf-8", "cache-control": "no-store" } });
}
