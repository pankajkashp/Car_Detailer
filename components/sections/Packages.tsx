import PackagePick from "@/components/ui/PackagePick";
import SectionHead from "@/components/ui/SectionHead";
import { packages } from "@/content/site";

export default function Packages() {
  return (
    <section id="packages" aria-labelledby="packages-title" className="section-pad border-t border-line">
      <div className="wrap">
        <SectionHead id="packages-title" title={packages.title} line={packages.line} />
        <div className="mt-16 grid gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-3">
          {packages.items.map((p) => (
            <article key={p.id} className={`flex flex-col p-8 md:p-10 ${p.recommended ? "order-first bg-graphite md:order-none" : "bg-ink"}`}>
              <p aria-hidden={!p.recommended || undefined} className="text-label mb-6 text-signal">
                {p.recommended ? "Recommended" : "\u00a0"}
              </p>
              <h3 className="text-h3 text-bone">{p.name}</h3>
              <p className="mt-3 text-steel">{p.line}</p>
              <ul className="mt-8 space-y-1 border-t border-line pt-6">
                {p.highlights.map((h) => (
                  <li key={h} className="font-display text-2xl leading-tight text-bone uppercase md:text-[1.7rem]">
                    {h}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-steel">{p.includes.join(" · ")}</p>
              <div className="mt-auto">
                <PackagePick service={p.name} />
              </div>
            </article>
          ))}
        </div>
        <p className="text-label mt-6 text-steel">{packages.note}</p>
      </div>
    </section>
  );
}
