import FrameSequence from "@/components/motion/FrameSequence";
import { cta, showroom } from "@/content/site";

export default function Showroom() {
  return (
    <section id="top" aria-labelledby="showroom-title" className="relative h-svh min-h-[560px]">
      <FrameSequence
        scene="showroom"
        expected="raw/s1_showroom/showroom.mp4"
        mobileFrames
        eager
        label="Camera moving from the street into the glass showroom toward the car"
        className="absolute inset-0"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
      <div className="wrap relative flex h-full flex-col justify-end pb-16 md:pb-20">
        <h1 id="showroom-title" className="text-h1 max-w-[12ch] text-bone">
          {showroom.headline.map((l) => (
            <span key={l} className="mask-line">
              {l}
            </span>
          ))}
        </h1>
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-bone/80">{showroom.line}</p>
          <div className="flex items-center gap-8">
            <a
              href="#book"
              className="text-label inline-flex h-12 items-center rounded-sm bg-signal px-6 font-medium text-ink"
            >
              {cta.book}
            </a>
            <span className="text-label hidden text-steel md:inline">{showroom.scrollHint}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
