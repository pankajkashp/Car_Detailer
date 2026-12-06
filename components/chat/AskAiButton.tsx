"use client";

export const CHAT_EVENT = "ng:chat";

type Props = { label: string; hint?: string; className?: string };

export default function AskAiButton({ label, hint, className = "" }: Props) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(CHAT_EVENT))} className={className}>
      <span className="flex items-center gap-3 whitespace-nowrap">
        <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 4v-4h0A1.5 1.5 0 0 1 4 14.5z" />
          <path d="M8.5 10h.01M12 10h.01M15.5 10h.01" strokeWidth="2" strokeLinecap="round" />
        </svg>
        {label}
      </span>
      {hint && <span className="text-spec whitespace-nowrap text-steel">{hint}</span>}
    </button>
  );
}
