import FrameSequence from "@/components/motion/FrameSequence";
import SectionHead from "@/components/ui/SectionHead";
import { finishes, studio } from "@/content/site";

export default function Studio() {
  return (
    <section id="studio" aria-labelledby="studio-title" className="section-pad border-t border-line">
      <div className="wrap">
        <SectionHead id="studio-title" title={studio.title} line={studio.line} />
        <div className="relative mt-16">
          <FrameSequence
            scene="studio_bare"
            expected="raw/s7_studio/studio_bare.mp4"
            label="The car on a turntable in the studio"
            className="aspect-video w-full rounded-sm"
          />
          <div role="group" aria-label="Finish" className="mt-px grid grid-cols-2 gap-px bg-line md:grid-cols-4">
            {finishes.map((f, i) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={i === 0}
                className={`text-label h-14 bg-ink transition-colors duration-300 ${
                  i === 0 ? "text-bone underline decoration-signal decoration-2 underline-offset-8" : "text-steel hover:text-bone"
                }`}
              >
                {f.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
