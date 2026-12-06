import { concierge } from "@/content/site";

type Chip = { label: string; send?: string };
type Props = { chips: Chip[]; human: boolean; onSend: (text: string) => void; onHandover: () => void };

export default function QuickChips({ chips, human, onSend, onHandover }: Props) {
  const all = human ? [...chips, { label: concierge.human }] : chips;
  if (!all.length) return null;
  return (
    <ul className="flex flex-wrap gap-2" aria-label={concierge.suggestLabel}>
      {all.map((c) => (
        <li key={c.label}>
          <button
            type="button"
            onClick={() => (c.send ? onSend(c.send) : onHandover())}
            className="rounded-sm border border-line px-3 py-2 text-left text-sm text-bone transition-colors hover:border-steel"
          >
            {c.label}
          </button>
        </li>
      ))}
    </ul>
  );
}
