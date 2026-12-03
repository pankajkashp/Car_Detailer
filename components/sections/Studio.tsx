"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FrameSequence, { type FrameSequenceHandle } from "@/components/motion/FrameSequence";
import SectionHead from "@/components/ui/SectionHead";
import SpecBox from "@/components/ui/SpecBox";
import { studio } from "@/content/site";
import { isMobileViewport, prefersReducedMotion } from "@/lib/frames";

gsap.registerPlugin(ScrollTrigger);

const stops = studio.stops;
const total = stops.length;
const CLIP = [1.3, 1.1];
const HOLD = 0.9;
const BACK = 0.6;
const backAt = CLIP[0] + HOLD;
const nextAt = backAt + BACK;
const holdAt = [CLIP[0], nextAt + CLIP[1]];
const length = nextAt + CLIP[1] + HOLD;
const pad = (n: number) => String(n).padStart(2, "0");
const clamp = (v: number) => Math.min(1, Math.max(0, v));

export default function Studio() {
  const sectionRef = useRef<HTMLElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const seqRefs = useRef<(FrameSequenceHandle | null)[]>([]);
  const fillRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const goRef = useRef<(i: number) => void>(() => {});
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const cards = gsap.utils.toArray<HTMLElement>("[data-card]", section);
    const specs = gsap.utils.toArray<HTMLElement>("[data-spec]", section);
    const head = section.querySelector<HTMLElement>("[data-head]");
    const linesOf = (el: HTMLElement) => el.querySelectorAll("[data-reveal]");
    const showLayer = (i: number) =>
      layerRefs.current.forEach((l, j) => {
        if (l) l.style.opacity = j === i ? "1" : "0";
      });

    if (prefersReducedMotion()) {
      const select = (i: number) => {
        showLayer(i);
        seqRefs.current[i]?.setProgress(1);
        cards.forEach((c, j) => gsap.set(linesOf(c), { yPercent: j === i ? 0 : 110 }));
        specs.forEach((s, j) => gsap.set(s, { yPercent: j === i ? 0 : 130 }));
        fillRefs.current.forEach((f, j) => f && gsap.set(f, { scaleX: j <= i ? 1 : 0 }));
        setActive(i);
      };
      goRef.current = select;
      select(0);
      return;
    }

    let current = -2;
    const ctx = gsap.context(() => {
      cards.forEach((c) => gsap.set(linesOf(c), { yPercent: 110, y: 0 }));
      gsap.set(specs, { yPercent: 130, y: 0 });

      const update = () => {
        const t = tl.time();
        const second = t >= nextAt;
        const p = second
          ? clamp((t - nextAt) / CLIP[1])
          : t >= backAt
            ? 1 - clamp((t - backAt) / BACK)
            : clamp(t / CLIP[0]);
        showLayer(second ? 1 : 0);
        seqRefs.current[second ? 1 : 0]?.setProgress(p);
        const fills = [clamp(t / backAt), clamp((t - nextAt) / (CLIP[1] + HOLD))];
        fillRefs.current.forEach((f, j) => {
          if (f) f.style.transform = `scaleX(${fills[j]})`;
        });
        const a = t >= holdAt[1] - 0.1 ? 1 : t >= holdAt[0] - 0.1 ? 0 : -1;
        if (a !== current) {
          current = a;
          setActive(a);
        }
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${window.innerHeight * length * (isMobileViewport() ? 0.8 : 1.05)}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
        onUpdate: () => update(),
      });
      tl.to({}, { duration: length, ease: "none" }, 0);
      if (head && window.matchMedia("(min-width: 1024px)").matches) tl.to(head, { autoAlpha: 0, yPercent: -10, duration: 0.3, ease: "power2.in" }, CLIP[0] * 0.55);

      stops.forEach((_, i) => {
        const lines = linesOf(cards[i]);
        const inAt = holdAt[i] - 0.1;
        tl.fromTo(lines, { yPercent: 110, y: 0 }, { yPercent: 0, duration: 0.14, stagger: 0.03, ease: "power3.out" }, inAt);
        tl.fromTo(specs[i], { yPercent: 130 }, { yPercent: 0, duration: 0.14, ease: "power3.out" }, inAt + 0.04);
        const sweep = specs[i].querySelector("[data-sweep]");
        if (sweep) tl.fromTo(sweep, { xPercent: 0 }, { xPercent: 420, duration: 0.22, ease: "power2.inOut" }, inAt + 0.1);
        if (i < total - 1) {
          const outAt = holdAt[i] + HOLD - 0.12;
          tl.to(lines, { yPercent: -110, duration: 0.1, stagger: 0.02, ease: "power2.in" }, outAt);
          tl.to(specs[i], { yPercent: 130, duration: 0.1, ease: "power2.in" }, outAt);
        }
      });

      goRef.current = (i: number) => {
        const st = tl.scrollTrigger;
        if (!st) return;
        const at = holdAt[i] + HOLD * 0.4;
        window.scrollTo({ top: st.start + (st.end - st.start) * (at / length), behavior: "smooth" });
      };
      update();
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="studio"
      aria-labelledby="studio-title"
      className="relative h-svh min-h-[720px] overflow-hidden border-t border-line bg-ink"
    >
      <div className="flex h-full flex-col pt-(--nav-h) lg:block lg:pt-0">
        <div data-head className="wrap relative z-10 shrink-0 pt-6 lg:absolute lg:inset-x-0 lg:top-(--nav-h) lg:pt-10">
          <SectionHead id="studio-title" title={studio.title} line={studio.line} />
        </div>

        <div className="relative mt-6 aspect-video w-full shrink-0 lg:absolute lg:inset-0 lg:mt-0 lg:aspect-auto">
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
                label={i === 0 ? "Camera moving through the studio toward the gloss car" : "Camera gliding from the gloss car to the matte car"}
                className="h-full w-full"
              />
            </div>
          ))}
          <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-72 bg-gradient-to-b from-ink to-transparent lg:block" />
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/2 bg-gradient-to-r from-ink/70 to-transparent lg:block" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-48 bg-gradient-to-t from-ink to-transparent lg:block" />
        </div>

        <div className="wrap relative z-10 flex flex-1 flex-col gap-4 pt-6 pb-20 md:pb-6 lg:absolute lg:inset-0 lg:block lg:p-0">
          <div className="relative min-h-0 flex-1 overflow-hidden lg:absolute lg:bottom-28 lg:left-(--gutter) lg:h-[460px] lg:w-[320px] lg:flex-none">
            {stops.map((s, i) => (
              <div key={s.id} data-card className="absolute inset-x-0 top-0 lg:top-auto lg:bottom-0">
                <p className="mask-line">
                  <span data-reveal className="text-label block text-steel">
                    {pad(i + 1)} / {pad(total)} Finish
                  </span>
                </p>
                <h3 className="text-h3 mt-2 text-bone lg:text-h2s lg:mt-4">
                  <span className="mask-line">
                    <span data-reveal className="block">
                      {s.name}
                    </span>
                  </span>
                </h3>
                <p className="mask-line mt-2 lg:mt-4">
                  <span data-reveal className="block text-bone/80">
                    {s.line}
                  </span>
                </p>
                <div className="mt-6 hidden overflow-hidden lg:block">
                  <div data-spec>
                    <SpecBox compact film index={i + 1} total={total} name={s.name} rows={s.specs} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex shrink-0 items-end justify-between gap-6 lg:absolute lg:inset-x-(--gutter) lg:bottom-8">
            <ol aria-label="Finishes" className="grid flex-1 grid-cols-2 gap-4 lg:max-w-md">
              {stops.map((s, i) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => goRef.current(i)}
                    aria-label={`Show ${s.name}`}
                    aria-current={active === i ? "step" : undefined}
                    className="group block min-h-11 w-full pt-3 text-left"
                  >
                    <span className="relative block h-0.5 bg-line lg:h-px">
                      <span
                        ref={(el) => {
                          fillRefs.current[i] = el;
                        }}
                        className="absolute inset-0 origin-left scale-x-0 bg-signal"
                      />
                    </span>
                    <span
                      className={`text-label mt-3 block transition-colors duration-300 ${
                        active === i ? "text-bone" : "text-steel group-hover:text-bone"
                      }`}
                    >
                      {s.name}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <p className="text-label hidden text-steel md:block">{studio.hint}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
