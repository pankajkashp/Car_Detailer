"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { gsap } from "gsap";
import FrameSequence, { type FrameSequenceHandle } from "@/components/motion/FrameSequence";
import SectionHead from "@/components/ui/SectionHead";
import SpecBox from "@/components/ui/SpecBox";
import { studio } from "@/content/site";
import { prefersReducedMotion } from "@/lib/frames";

const stops = studio.stops;
const total = stops.length;
const IN_S = 1.5;
const OUT_S = 1.1;
const pad = (n: number) => String(n).padStart(2, "0");
const ease = (u: number) => u * u * (3 - 2 * u);

export default function Studio() {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const seqRefs = useRef<(FrameSequenceHandle | null)[]>([]);
  const clip = useRef(0);
  const prog = useRef(0);
  const target = useRef(-1);
  const arrived = useRef(-1);
  const [active, setActive] = useState(-1);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduced = prefersReducedMotion();
    let visible = false;
    const show = (i: number) =>
      layerRefs.current.forEach((l, j) => {
        if (l) l.style.opacity = j === i ? "1" : "0";
      });
    show(0);

    const tick = (_t: number, dt: number) => {
      if (!visible) return;
      const s = dt / 1000;
      const tgt = target.current;
      if (tgt === -1 || tgt !== clip.current) {
        prog.current = reduced ? 0 : Math.max(0, prog.current - s / OUT_S);
        if (prog.current === 0 && tgt !== -1) {
          clip.current = tgt;
          show(tgt);
        }
      } else {
        prog.current = reduced ? 1 : Math.min(1, prog.current + s / IN_S);
      }
      seqRefs.current[clip.current]?.setProgress(ease(prog.current));
      const a = tgt !== -1 && clip.current === tgt && prog.current >= 0.97 ? tgt : -1;
      if (a !== arrived.current) {
        arrived.current = a;
        setActive(a);
      }
    };
    gsap.ticker.add(tick);
    const io = new IntersectionObserver((e) => (visible = e.some((x) => x.isIntersecting)));
    io.observe(stage);
    return () => {
      gsap.ticker.remove(tick);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    const box = cardsRef.current;
    if (!box) return;
    const reduced = prefersReducedMotion();
    gsap.utils.toArray<HTMLElement>("[data-card]", box).forEach((c, i) => {
      const lines = c.querySelectorAll("[data-reveal]");
      const spec = c.querySelector("[data-spec]");
      const sweep = c.querySelector("[data-sweep]");
      const on = i === active;
      gsap.killTweensOf([lines, spec, sweep]);
      if (reduced) {
        gsap.set(lines, { yPercent: on ? 0 : 110, y: 0 });
        if (spec) gsap.set(spec, { yPercent: on ? 0 : 130, y: 0 });
        return;
      }
      gsap.to(
        lines,
        on
          ? { yPercent: 0, y: 0, duration: 0.9, stagger: 0.07, ease: "power3.out" }
          : { yPercent: 110, y: 0, duration: 0.35, ease: "power2.in" },
      );
      if (spec)
        gsap.to(
          spec,
          on
            ? { yPercent: 0, y: 0, duration: 0.9, delay: 0.1, ease: "power3.out" }
            : { yPercent: 130, y: 0, duration: 0.35, ease: "power2.in" },
        );
      if (sweep && on) gsap.fromTo(sweep, { xPercent: 0 }, { xPercent: 420, duration: 1.2, delay: 0.35, ease: "power2.inOut" });
    });
  }, [active]);

  const aim = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const zoomed = prog.current > 0.4;
    const split = zoomed ? (clip.current === 0 ? 0.74 : 0.26) : 0.5;
    return x < split ? 0 : 1;
  };

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    target.current = aim(e);
    if (!touched) setTouched(true);
  };

  const onLeave = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") target.current = -1;
  };

  const onTap = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") return;
    const i = aim(e);
    target.current = target.current === i ? -1 : i;
    setTouched(true);
  };

  const pick = (i: number) => {
    target.current = target.current === i ? -1 : i;
    setTouched(true);
  };

  return (
    <section id="studio" aria-labelledby="studio-title" className="section-pad border-t border-line">
      <div className="wrap">
        <SectionHead id="studio-title" title={studio.title} line={studio.line} />

        <div
          ref={stageRef}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          onPointerUp={onTap}
          className="relative mt-12 aspect-video w-full overflow-hidden rounded-sm border border-line bg-graphite select-none md:mt-16 md:cursor-pointer"
        >
          {stops.map((s, i) => (
            <div
              key={s.id}
              ref={(el) => {
                layerRefs.current[i] = el;
              }}
              className="absolute inset-0"
              style={{ opacity: i === 0 ? 1 : 0 }}
            >
              <FrameSequence
                ref={(h) => {
                  seqRefs.current[i] = h;
                }}
                scene={s.clip}
                expected={`raw/s7_studio/${s.clip}.mp4`}
                poster={s.poster}
                mobileFrames
                label={i === 0 ? "The studio, camera moving up to the gloss car" : "The studio, camera moving up to the matte car"}
                className="h-full w-full"
              />
            </div>
          ))}
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/2 bg-gradient-to-r from-ink/70 to-transparent lg:block" />
          <p
            aria-hidden
            className={`text-label pointer-events-none absolute top-5 left-1/2 -translate-x-1/2 rounded-xs bg-ink/70 px-3 py-1.5 whitespace-nowrap text-bone transition-opacity duration-500 ${
              touched && active !== -1 ? "opacity-0" : "opacity-100"
            }`}
          >
            <span className="hidden md:inline">{studio.hint}</span>
            <span className="md:hidden">{studio.hintTouch}</span>
          </p>

          <div ref={cardsRef} className="pointer-events-none absolute bottom-8 left-8 hidden h-[440px] w-[320px] overflow-hidden lg:block">
            {stops.map((s, i) => (
              <div key={s.id} data-card className="absolute inset-x-0 bottom-0">
                <p className="mask-line">
                  <span data-reveal className="text-label block translate-y-[110%] text-steel">
                    {pad(i + 1)} / {pad(total)} Finish
                  </span>
                </p>
                <h3 className="text-h2s mt-4 text-bone">
                  <span className="mask-line">
                    <span data-reveal className="block translate-y-[110%]">
                      {s.name}
                    </span>
                  </span>
                </h3>
                <p className="mask-line mt-4">
                  <span data-reveal className="block translate-y-[110%] text-bone/80">
                    {s.line}
                  </span>
                </p>
                <div className="mt-6 overflow-hidden">
                  <div data-spec className="translate-y-[130%]">
                    <SpecBox compact film index={i + 1} total={total} name={s.name} rows={s.specs} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div aria-live="polite" className="lg:hidden">
          {active !== -1 && (
            <div className="mt-6">
              <p className="text-label text-steel">
                {pad(active + 1)} / {pad(total)} Finish
              </p>
              <h3 className="text-h3 mt-2 text-bone">{stops[active].name}</h3>
              <p className="mt-2 text-bone/80">{stops[active].line}</p>
            </div>
          )}
        </div>

        <div role="group" aria-label="Finishes" className="mt-6 grid grid-cols-2 gap-px bg-line md:max-w-md">
          {stops.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={active === i}
              onClick={() => pick(i)}
              className={`text-label relative h-14 bg-ink px-4 text-left transition-colors duration-300 ${
                active === i ? "text-bone" : "text-steel hover:text-bone"
              }`}
            >
              {s.name}
              <span
                aria-hidden
                className={`absolute inset-x-0 bottom-0 h-0.5 origin-left bg-signal transition-transform duration-300 ${
                  active === i ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
