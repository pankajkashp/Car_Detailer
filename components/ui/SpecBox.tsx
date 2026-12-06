import type { SpecRow } from "@/content/site";

type Props = {
  index: number;
  total: number;
  name: string;
  rows: SpecRow[];
  className?: string;
  compact?: boolean;
  film?: boolean;
};

const isPlaceholder = (v: string) => v.startsWith("[") && v.endsWith("]");

export default function SpecBox({ index, total, name, rows, className = "", compact = false, film = false }: Props) {
  const edge = film ? "lg:border-bone/10" : "";
  return (
    <div
      className={`relative w-full overflow-hidden rounded-sm border border-line bg-graphite lg:max-w-[340px] ${
        film ? "lg:border-bone/15 lg:bg-bone/[0.04] lg:backdrop-blur-xl lg:backdrop-saturate-150" : ""
      } ${className}`}
    >
      {film && (
        <>
          <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 hidden h-px bg-gradient-to-r from-transparent via-bone/50 to-transparent lg:block" />
          <span
            aria-hidden
            data-sweep
            className="pointer-events-none absolute inset-y-0 -left-1/2 hidden w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-bone/15 to-transparent lg:block"
          />
        </>
      )}
      <div className={`flex items-center justify-between border-b border-line px-5 py-4 ${edge} ${compact ? "max-lg:hidden" : ""}`}>
        <span className="text-label text-steel">
          {String(index).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        <span className="text-label text-bone">{name}</span>
      </div>
      <dl className={compact ? "grid grid-cols-2 gap-px bg-line lg:block lg:bg-transparent" : ""}>
        {rows.map((r, i) => (
          <div
            key={r.label}
            className={`flex items-center justify-between gap-4 px-5 py-3 ${i < rows.length - 1 ? `border-b border-line ${edge}` : ""} ${
              compact ? "max-lg:flex-col max-lg:items-start max-lg:justify-start max-lg:gap-1 max-lg:border-0 max-lg:bg-graphite max-lg:px-4 max-lg:last:odd:col-span-2" : ""
            }`}
          >
            <dt className="text-label text-steel">{r.label}</dt>
            <dd className={`text-spec ${isPlaceholder(r.value) ? "text-steel" : "text-bone"}`}>{r.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
