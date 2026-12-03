import type { SpecRow } from "@/content/site";

type Props = {
  index: number;
  total: number;
  name: string;
  rows: SpecRow[];
  className?: string;
};

const isPlaceholder = (v: string) => v.startsWith("[") && v.endsWith("]");

export default function SpecBox({ index, total, name, rows, className = "" }: Props) {
  return (
    <div className={`w-full rounded-sm border border-line bg-graphite md:max-w-[280px] ${className}`}>
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <span className="text-label text-steel">
          {String(index).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        <span className="text-label text-bone">{name}</span>
      </div>
      <dl>
        {rows.map((r, i) => (
          <div
            key={r.label}
            className={`flex items-center justify-between gap-4 px-5 py-3 ${i < rows.length - 1 ? "border-b border-line" : ""}`}
          >
            <dt className="text-label text-steel">{r.label}</dt>
            <dd className={`text-spec ${isPlaceholder(r.value) ? "text-steel" : "text-bone"}`}>{r.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
