import { concierge } from "@/content/site";

export default function TypingDots() {
  return (
    <div role="status" aria-label={concierge.typing} className="flex h-6 items-center gap-1.5 px-1">
      {[0, 160, 320].map((d) => (
        <span key={d} className="size-1.5 rounded-full bg-steel motion-safe:animate-pulse" style={{ animationDelay: `${d}ms` }} />
      ))}
    </div>
  );
}
