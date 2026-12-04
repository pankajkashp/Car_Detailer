import PackagePick from "@/components/ui/PackagePick";
import SectionHead from "@/components/ui/SectionHead";
import { packages, PLACEHOLDER } from "@/content/site";

export default function Packages() {
  return (
    <section id="packages" aria-labelledby="packages-title" className="section-pad border-t border-line">
      <div className="wrap">
        <SectionHead id="packages-title" title={packages.title} line={packages.line} />
        <div className="mt-16 grid gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-12">
          {packages.items.map((p) => (
            <article
              key={p.id}
              className={`flex flex-col bg-ink p-8 ${p.recommended ? "order-first bg-graphite md:order-none md:col-span-6 md:row-span-2 md:p-12" : "md:col-span-6"}`}
            >
              {p.recommended && <p className="text-label mb-6 text-signal">Recommended</p>}
              <h3 className={p.recommended ? "text-h2 text-bone" : "text-h3 text-bone"}>{p.name}</h3>
              <p className="mt-3 max-w-md text-steel">{p.line}</p>
              <ul className="mt-6 space-y-2">
                {p.includes.map((i) => (
                  <li key={i} className="flex gap-3 text-bone">
                    <span aria-hidden className="mt-3 h-px w-3 shrink-0 bg-steel" />
                    {i}
                  </li>
                ))}
              </ul>
              <dl className="mt-auto flex gap-10 pt-8">
                <div>
                  <dt className="text-label text-steel">From</dt>
                  <dd className="text-spec mt-1 text-steel">{p.price === PLACEHOLDER ? "[PRICE]" : p.price}</dd>
                </div>
                <div>
                  <dt className="text-label text-steel">Warranty</dt>
                  <dd className="text-spec mt-1 text-steel">{p.warranty === PLACEHOLDER ? "[YEARS]" : p.warranty}</dd>
                </div>
              </dl>
              <PackagePick service={p.name} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
