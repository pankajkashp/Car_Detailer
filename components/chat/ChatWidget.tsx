"use client";

import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { concierge } from "@/content/site";
import { CHAT_EVENT } from "./AskAiButton";

const ChatPanel = lazy(() => import("./ChatPanel"));
const preload = () => import("./ChatPanel");

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const bubble = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (wasOpen.current && !open) bubble.current?.focus({ preventScroll: true });
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    const on = () => {
      preload();
      setOpen(true);
    };
    window.addEventListener(CHAT_EVENT, on);
    return () => window.removeEventListener(CHAT_EVENT, on);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <button
        ref={bubble}
        type="button"
        onClick={() => setOpen(true)}
        onPointerEnter={preload}
        onFocus={preload}
        aria-label={concierge.open}
        aria-haspopup="dialog"
        aria-expanded={open}
        hidden={open}
        className="text-label fixed right-4 bottom-[calc(56px+env(safe-area-inset-bottom)+16px)] z-50 flex h-12 items-center gap-2.5 rounded-sm border border-line bg-ink pr-4 pl-3 shadow-lg shadow-ink/60 text-bone transition-colors hover:border-steel md:right-6 md:bottom-6"
      >
        <span aria-hidden className="relative grid size-7 place-items-center">
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
            <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 4v-4h0A1.5 1.5 0 0 1 4 14.5z" />
            <path d="M8.5 10h.01M12 10h.01M15.5 10h.01" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-signal ring-2 ring-ink" />
        </span>
        {concierge.bubble}
      </button>
      {open && (
        <Suspense fallback={null}>
          <ChatPanel onClose={close} />
        </Suspense>
      )}
    </>
  );
}
