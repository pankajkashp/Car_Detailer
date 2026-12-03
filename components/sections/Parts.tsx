import FrameSequence from "@/components/motion/FrameSequence";
import SectionHead from "@/components/ui/SectionHead";
import SpecBox from "@/components/ui/SpecBox";
import { parts, partsSection } from "@/content/site";

export default function Parts() {
  const first = parts[0];
  return (
    <section id="parts" aria-labelledby="parts-title" className="section-pad">
      <div className="wrap">
        <SectionHead id="parts-title" index="01 - 07 / Protection" title={partsSection.title} line={partsSection.line} />
        <div className="mt-16 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="order-2 lg:order-1 lg:col-span-3">
            <SpecBox index={1} total={parts.length} name={first.name} rows={first.specs} />
          </div>
          <div className="order-1 lg:order-2 lg:col-span-7">
            <FrameSequence
              scene={first.clip}
              expected={`raw/s2_parts/${first.clip}.mp4`}
              label={`${first.name} lifting off the car`}
              className="aspect-video w-full rounded-sm"
            />
            <p className="mt-6 max-w-lg text-bone">{first.copy}</p>
          </div>
          <ol className="order-3 hidden lg:col-span-2 lg:block">
            {parts.map((p, i) => (
              <li key={p.id} className="flex items-center gap-3 py-2">
                <span className={`h-1.5 w-1.5 rounded-full ${i === 0 ? "bg-signal" : "bg-line"}`} />
                <span className={`text-label ${i === 0 ? "text-bone" : "text-steel"}`}>{p.name}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
