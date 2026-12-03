import SectionHead from "@/components/ui/SectionHead";
import { beforeAfter } from "@/content/site";

export default function BeforeAfter() {
  return (
    <section id="before-after" aria-labelledby="ba-title" className="section-pad border-t border-line">
      <div className="wrap">
        <SectionHead id="ba-title" title={beforeAfter.title} line={beforeAfter.line} />
        <div className="relative mt-16 aspect-[4/5] w-full overflow-hidden rounded-sm border border-line bg-graphite md:aspect-video">
          <div className="absolute inset-y-0 left-1/2 w-px bg-bone/60" />
          <span className="text-label absolute top-5 left-5 text-steel">{beforeAfter.before}</span>
          <span className="text-label absolute top-5 right-5 text-steel">{beforeAfter.after}</span>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center">
            <span className="text-label text-steel">Waiting for asset</span>
            <span className="text-spec text-bone">raw/s4_before_after/before.png + after.png</span>
          </div>
        </div>
      </div>
    </section>
  );
}
