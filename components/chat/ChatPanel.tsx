"use client";

import { gsap } from "gsap";
import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { concierge } from "@/content/site";
import { handoverUrl } from "./HandoverButton";
import MessageBubble, { type ChatItem } from "./MessageBubble";
import QuickChips from "./QuickChips";
import { suggestions } from "./suggest";
import TypingDots from "./TypingDots";

const KEY = "ng-chat";
const MAX = 500;
const greeting: ChatItem = { id: "greet", role: "assistant", content: concierge.greeting, local: true };

const uid = () => Math.random().toString(36).slice(2);

function load(): ChatItem[] {
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
    if (Array.isArray(saved) && saved.length) return saved;
  } catch {}
  return [greeting];
}

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function ChatPanel({ onClose }: { onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const abort = useRef<AbortController | null>(null);
  const [items, setItems] = useState<ChatItem[]>(load);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [waiting, setWaiting] = useState(false);

  useEffect(() => {
    if (!busy) sessionStorage.setItem(KEY, JSON.stringify(items.filter((m) => m.content)));
  }, [items, busy]);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [items, waiting]);

  useLayoutEffect(() => {
    const el = panel.current;
    if (!el) return;
    if (window.matchMedia("(min-width: 768px)").matches) input.current?.focus({ preventScroll: true });
    else el.focus({ preventScroll: true });
    if (reduced()) return;
    const tween = gsap.fromTo(
      el,
      { opacity: 0, scale: 0.94, clipPath: "inset(18% 0% 0% 18%)" },
      { opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 0.45, ease: "power3.out" },
    );
    return () => {
      tween.kill();
    };
  }, []);

  const close = useCallback(() => {
    abort.current?.abort();
    const el = panel.current;
    if (!el || reduced()) return onClose();
    gsap.to(el, { opacity: 0, scale: 0.96, clipPath: "inset(10% 0% 0% 10%)", duration: 0.25, ease: "power2.in", onComplete: onClose });
  }, [onClose]);

  const handover = useCallback(() => {
    window.open(handoverUrl(items), "_blank", "noopener,noreferrer");
  }, [items]);

  const reset = useCallback(() => {
    abort.current?.abort();
    sessionStorage.removeItem(KEY);
    setItems([greeting]);
    setText("");
    setWaiting(false);
    setBusy(false);
    input.current?.focus({ preventScroll: true });
  }, []);

  const send = useCallback(
    async (raw: string) => {
      const content = raw.trim().slice(0, MAX);
      if (!content || busy) return;
      const user: ChatItem = { id: uid(), role: "user", content };
      const reply: ChatItem = { id: uid(), role: "assistant", content: "" };
      const history = [...items, user];
      setItems([...history, reply]);
      setText("");
      setBusy(true);
      if (window.matchMedia("(min-width: 768px)").matches) input.current?.focus({ preventScroll: true });
      setWaiting(true);
      const write = (fn: (c: string) => string, local?: boolean) =>
        setItems((prev) => prev.map((m) => (m.id === reply.id ? { ...m, content: fn(m.content), local: local ?? m.local, failed: local ?? m.failed } : m)));
      const ctrl = new AbortController();
      abort.current = ctrl;
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ messages: history.filter((m) => !m.local).map(({ role, content }) => ({ role, content })).slice(-12) }),
          signal: ctrl.signal,
        });
        if (!res.ok || !res.body) {
          const err = await res.json().catch(() => null);
          write(() => err?.error ?? concierge.error, true);
          return;
        }
        const reader = res.body.getReader();
        const dec = new TextDecoder();
        let buf = "";
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          buf += dec.decode(value, { stream: true });
          const lines = buf.split("\n");
          buf = lines.pop() ?? "";
          for (const line of lines) {
            if (!line) continue;
            const ev = JSON.parse(line);
            if (ev.t === "d") {
              setWaiting(false);
              write((c) => (c + ev.v).replace(/^\s+/, ""));
            }
            if (ev.t === "e") write(() => ev.v, true);
            if (ev.t === "lead" && !ev.ok && !ev.missing) write((c) => c, true);
          }
        }
      } catch {
        if (!ctrl.signal.aborted) write((c) => c || concierge.error, true);
      } finally {
        setWaiting(false);
        setBusy(false);
        setItems((prev) => prev.map((m) => (m.id === reply.id && !m.content ? { ...m, content: concierge.error, local: true, failed: true } : m)));
      }
    },
    [busy, items],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      close();
    }
    if (e.key !== "Tab" || !panel.current) return;
    const nodes = panel.current.querySelectorAll<HTMLElement>("button:not([disabled]), a[href], textarea, [tabindex]:not([tabindex='-1'])");
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const fresh = items.length === 1;
  const chips = busy ? [] : fresh ? concierge.chips : suggestions(items).map((s) => ({ label: s, send: s }));

  return (
    <div
      ref={panel}
      role="dialog"
      aria-modal="true"
      aria-labelledby="concierge-title"
      data-lenis-prevent
      tabIndex={-1}
      onKeyDown={onKeyDown}
      className="fixed inset-0 z-50 flex outline-none h-dvh flex-col bg-ink will-change-transform md:inset-auto md:right-6 md:bottom-6 md:h-[560px] md:max-h-[calc(100dvh-48px)] md:w-[380px] md:rounded-sm md:border md:border-line"
      style={{ transformOrigin: "bottom right" }}
    >
      <header className="flex items-center justify-between gap-3 border-b border-line px-5 py-4 pt-[max(1rem,env(safe-area-inset-top))]">
        <div className="flex min-w-0 items-center gap-3">
          <Image src="/brand/logo-192.png" alt="" width={40} height={40} className="size-10 shrink-0 rounded-sm border border-line" />
          <div className="min-w-0">
            <h2 id="concierge-title" className="text-label truncate text-bone">
              {concierge.name}
            </h2>
            <p className="mt-1 flex items-center gap-1.5 text-xs whitespace-nowrap text-steel">
              <span aria-hidden className="size-1.5 rounded-full bg-signal" />
              {concierge.role}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {!fresh && (
            <button
              type="button"
              onClick={reset}
              aria-label={concierge.reset}
              title={concierge.reset}
              className="grid size-10 place-items-center rounded-sm border border-line text-bone transition-colors hover:border-steel"
            >
              <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2.5 8a5.5 5.5 0 1 0 1.6-3.9" />
                <path d="M2.5 2.5v3h3" />
              </svg>
            </button>
          )}
          <button
            type="button"
            onClick={close}
            aria-label={concierge.close}
            className="grid size-10 place-items-center rounded-sm border border-line text-bone transition-colors hover:border-steel"
          >
            <svg aria-hidden viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 3l10 10M13 3L3 13" />
            </svg>
          </button>
        </div>
      </header>

      <div ref={list} className="flex-1 space-y-4 overflow-y-auto overscroll-contain px-5 py-5" aria-live="polite" aria-relevant="additions text">
        {items.map((m) => (m.content ? <MessageBubble key={m.id} item={m} /> : null))}
        {waiting && <TypingDots />}
        {!busy && <QuickChips chips={chips} human={!!items[items.length - 1]?.failed} onSend={send} onHandover={handover} />}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(text);
        }}
        className="border-t border-line px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      >
        <div className="flex items-end gap-2">
          <label htmlFor="concierge-input" className="sr-only">
            {concierge.inputLabel}
          </label>
          <textarea
            id="concierge-input"
            ref={input}
            rows={1}
            value={text}
            maxLength={MAX}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send(text);
              }
            }}
            placeholder={concierge.placeholder}
            className="max-h-32 min-h-11 flex-1 resize-none rounded-sm border border-line bg-graphite px-3 py-2.5 text-base text-bone placeholder:text-steel focus:border-steel focus:outline-none md:text-[0.9375rem]"
          />
          <button
            type="submit"
            disabled={busy || !text.trim()}
            className="text-label h-11 rounded-sm bg-signal px-4 text-ink transition-opacity disabled:opacity-40"
          >
            {concierge.send}
          </button>
        </div>
        <p className="mt-2 flex justify-between gap-3 text-xs text-steel">
          <span>{concierge.disclaimer}</span>
          {text.length > MAX - 100 && <span aria-live="polite">{MAX - text.length}</span>}
        </p>
      </form>
    </div>
  );
}
