export type ChatMessage = { role: "user" | "assistant"; content: string };

export type ToolDef = {
  name: string;
  description: string;
  parameters: { type: "object"; properties: Record<string, { type: string; description: string }>; required: string[] };
};

export type LlmEvent = { type: "text"; text: string } | { type: "tool"; name: string; args: Record<string, unknown> };

type StreamArgs = { system: string; messages: ChatMessage[]; tools?: ToolDef[]; signal?: AbortSignal };

const DEFAULT_MODEL: Record<string, string> = {
  gemini: "gemini-2.5-flash",
  anthropic: "claude-haiku-5-5",
  groq: "openai/gpt-oss-120b",
  openrouter: "openai/gpt-oss-120b:free",
};

const OPENAI_URL: Record<string, string> = {
  groq: "https://api.groq.com/openai/v1/chat/completions",
  openrouter: "https://openrouter.ai/api/v1/chat/completions",
};

export class LlmError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

function config() {
  const provider = (process.env.LLM_PROVIDER || "gemini").toLowerCase();
  const apiKey = process.env.LLM_API_KEY || "";
  const model = process.env.LLM_MODEL || DEFAULT_MODEL[provider] || "";
  if (!DEFAULT_MODEL[provider]) throw new LlmError(500, `Unknown LLM_PROVIDER "${provider}"`);
  if (!apiKey) throw new LlmError(500, "LLM_API_KEY is not set");
  return { provider, apiKey, model };
}

function normalize(messages: ChatMessage[]) {
  const out: ChatMessage[] = [];
  for (const m of messages) {
    if (!out.length && m.role === "assistant") continue;
    const last = out[out.length - 1];
    if (last && last.role === m.role) last.content += `\n${m.content}`;
    else out.push({ ...m });
  }
  return out;
}

async function* sse(res: Response) {
  if (!res.body) return;
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buf = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });
    let i;
    while ((i = buf.indexOf("\n\n")) >= 0) {
      const chunk = buf.slice(0, i);
      buf = buf.slice(i + 2);
      const data = chunk
        .split("\n")
        .filter((l) => l.startsWith("data:"))
        .map((l) => l.slice(5).trim())
        .join("");
      if (data && data !== "[DONE]") yield JSON.parse(data);
    }
  }
}

async function failed(res: Response, provider: string) {
  const body = await res.text().catch(() => "");
  return new LlmError(res.status, `${provider} ${res.status}: ${body.slice(0, 300)}`);
}

async function* gemini({ system, messages, tools, signal }: StreamArgs, apiKey: string, model: string): AsyncGenerator<LlmEvent> {
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse`, {
    method: "POST",
    signal,
    headers: { "content-type": "application/json", "x-goog-api-key": apiKey },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: messages.map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })),
      tools: tools?.length ? [{ functionDeclarations: tools }] : undefined,
      generationConfig: { temperature: 0.4, maxOutputTokens: 1024 },
    }),
  });
  if (!res.ok) throw await failed(res, "gemini");
  for await (const ev of sse(res)) {
    for (const part of ev.candidates?.[0]?.content?.parts ?? []) {
      if (part.text && !part.thought) yield { type: "text", text: part.text };
      if (part.functionCall) yield { type: "tool", name: part.functionCall.name, args: part.functionCall.args ?? {} };
    }
  }
}

async function* anthropic({ system, messages, tools, signal }: StreamArgs, apiKey: string, model: string): AsyncGenerator<LlmEvent> {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    signal,
    headers: { "content-type": "application/json", "x-api-key": apiKey, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({
      model,
      max_tokens: 600,
      system,
      messages,
      stream: true,
      tools: tools?.map((t) => ({ name: t.name, description: t.description, input_schema: t.parameters })),
    }),
  });
  if (!res.ok) throw await failed(res, "anthropic");
  let tool: { name: string; json: string } | null = null;
  for await (const ev of sse(res)) {
    if (ev.type === "content_block_start" && ev.content_block?.type === "tool_use") tool = { name: ev.content_block.name, json: "" };
    if (ev.type === "content_block_delta" && ev.delta?.type === "text_delta") yield { type: "text", text: ev.delta.text };
    if (ev.type === "content_block_delta" && ev.delta?.type === "input_json_delta" && tool) tool.json += ev.delta.partial_json;
    if (ev.type === "content_block_stop" && tool) {
      yield { type: "tool", name: tool.name, args: tool.json ? JSON.parse(tool.json) : {} };
      tool = null;
    }
    if (ev.type === "error") throw new LlmError(502, `anthropic: ${ev.error?.message ?? "stream error"}`);
  }
}

function lenient(t: ToolDef) {
  const properties = Object.fromEntries(Object.entries(t.parameters.properties).map(([k, v]) => [k, { ...v, type: [v.type, "null"] }]));
  return { ...t, parameters: { ...t.parameters, properties, required: [] } };
}

async function* openai({ system, messages, tools, signal }: StreamArgs, apiKey: string, model: string, provider: string): AsyncGenerator<LlmEvent> {
  const call = () =>
    fetch(OPENAI_URL[provider], {
      method: "POST",
      signal,
      headers: { "content-type": "application/json", authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model,
        stream: true,
        temperature: 0.4,
        max_tokens: 400,
        reasoning_effort: provider === "groq" && model.includes("gpt-oss") ? "low" : undefined,
        messages: [{ role: "system", content: system }, ...messages],
        tools: tools?.length ? tools.map((t) => ({ type: "function", function: lenient(t) })) : undefined,
      }),
    });
  let res = await call();
  const wait = Number(res.headers.get("retry-after"));
  if (res.status === 429 && wait > 0 && wait <= 10) {
    await new Promise((r) => setTimeout(r, wait * 1000));
    res = await call();
  }
  if (!res.ok) throw await failed(res, provider);
  const calls: { name: string; json: string }[] = [];
  for await (const ev of sse(res)) {
    if (ev.error) throw new LlmError(/tool call/i.test(ev.error.message ?? "") ? 422 : 502, `${provider}: ${ev.error.message ?? "stream error"}`);
    const delta = ev.choices?.[0]?.delta;
    if (delta?.content) yield { type: "text", text: delta.content };
    for (const c of delta?.tool_calls ?? []) {
      const slot = (calls[c.index ?? 0] ??= { name: "", json: "" });
      if (c.function?.name) slot.name = c.function.name;
      if (c.function?.arguments) slot.json += c.function.arguments;
    }
  }
  for (const c of calls) if (c?.name) yield { type: "tool", name: c.name, args: c.json ? JSON.parse(c.json) : {} };
}

export function streamChat(args: StreamArgs) {
  const { provider, apiKey, model } = config();
  const input = { ...args, messages: normalize(args.messages) };
  if (OPENAI_URL[provider]) return openai(input, apiKey, model, provider);
  return provider === "anthropic" ? anthropic(input, apiKey, model) : gemini(input, apiKey, model);
}
