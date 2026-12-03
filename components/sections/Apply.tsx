import FrameSequence from "@/components/motion/FrameSequence";
import SectionHead from "@/components/ui/SectionHead";
import { applySection } from "@/content/site";

export default function Apply() {
  return (
    <section id="apply" aria-labelledby="apply-title" className="section-pad border-t border-line">
      <div className="wrap">
        <SectionHead id="apply-title" index="Process / 5 stages" title={applySection.title} line={applySection.line} />
        <div className="mt-16 grid gap-10 md:grid-cols-12">
          <ol className="md:col-span-4">
            {applySection.steps.map((s, i) => (
              <li key={s.name} className="grid grid-cols-[3rem_1fr] gap-2 border-t border-line py-5">
                <span className="text-label pt-1 text-steel">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-h3 text-bone">{s.name}</h3>
                  <p className="mt-2 text-steel">{s.line}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="md:col-span-8">
            <FrameSequence
              scene="apply"
              expected="raw/s3_apply/apply.mp4"
              label="Protection film sweeping across the car from rear to front"
              className="aspect-video w-full rounded-sm md:sticky md:top-28"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
