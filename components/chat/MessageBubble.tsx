export type ChatItem = { id: string; role: "user" | "assistant"; content: string; local?: boolean; failed?: boolean };

export default function MessageBubble({ item }: { item: ChatItem }) {
  const mine = item.role === "user";
  return (
    <div className={`flex ${mine ? "justify-end" : "justify-start"}`}>
      <p
        className={`max-w-[85%] whitespace-pre-wrap break-words rounded-sm px-4 py-3 text-[0.9375rem] leading-relaxed ${
          mine ? "border border-line bg-graphite text-bone" : "border-l border-signal/60 pl-4 text-bone/90"
        }`}
      >
        <span className="sr-only">{mine ? "You: " : "Assistant: "}</span>
        {item.content}
      </p>
    </div>
  );
}
