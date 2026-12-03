import SectionHead from "@/components/ui/SectionHead";
import { materials } from "@/content/site";

export default function Materials() {
  return (
    <section id="materials" aria-labelledby="materials-title" className="section-pad border-t border-line">
      <div className="wrap">
        <SectionHead id="materials-title" title={materials.title} line={materials.line} />
        <div className="mt-16 grid gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-12">
          <div className="flex aspect-video items-center justify-center bg-graphite md:col-span-7 md:row-span-2 md:aspect-auto">
            <span className="text-spec text-steel">raw/s7_studio/studio_*.png</span>
          </div>
          {materials.items.map((m) => (
            <button
              key={m.id}
              type="button"
              className="group bg-ink p-6 text-left transition-colors duration-300 hover:bg-graphite md:col-span-5 md:last:col-span-12 md:[&:nth-child(n+4)]:col-span-6"
            >
              <span className="text-h3 block text-bone">{m.name}</span>
              <span className="mt-2 block text-steel">{m.line}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
