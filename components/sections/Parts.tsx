"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FrameSequence, { type FrameSequenceHandle } from "@/components/motion/FrameSequence";
import SpecBox from "@/components/ui/SpecBox";
import { parts, partsSection } from "@/content/site";
import { isMobileViewport, prefersReducedMotion } from "@/lib/frames";

gsap.registerPlugin(ScrollTrigger);

const FINALE = 1.4;
const total = parts.length;
const scenes = [
  ...parts.map((p) => ({ clip: p.clip, label: `${p.name} lifting off the car` })),
  { clip: "explode", label: "Every panel separating from the car in an exploded view" },
];
const rail = [...parts.map((p) => p.name), "All"];
const pad = (n: number) => String(n).padStart(2, "0");

function shape(local: number, finale: boolean) {
  const [a, b] = finale ? [0.35, 0.8] : [0.4, 0.7];
  if (local < a) return local / a;
  if (local < b) return 1;
  return (1 - local) / (1 - b);
}

export default function Parts() {
  const sectionRef = useRef<HTMLElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const seqRefs = useRef<(FrameSequenceHandle | null)[]>([]);
  const fillRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const goRef = useRef<(i: number) => void>(() => {});
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reduced = prefersReducedMotion();
    const copies = gsap.utils.toArray<HTMLElement>("[data-copy]", section);
    const specs = gsap.utils.toArray<HTMLElement>("[data-spec]", section);
    const linesOf = (el: HTMLElement) => el.querySelectorAll("[data-reveal]");

    const showLayer = (i: number) =>
      layerRefs.current.forEach((l, j) => {
        if (l) l.style.opacity = j === i ? "1" : "0";
      });

    if (reduced) {
      const select = (i: number) => {
        showLayer(i);
        seqRefs.current[i]?.setProgress(1);
        copies.forEach((c, j) => gsap.set(linesOf(c), { yPercent: j === i + 1 ? 0 : 110 }));
        specs.forEach((s, j) => gsap.set(s, { yPercent: j === i ? 0 : 130 }));
        fillRefs.current.forEach((f, j) => f && gsap.set(f, { scaleX: j <= i ? 1 : 0 }));
        setActive(i);
      };
      goRef.current = select;
      select(0);
      return;
    }

    const overlap = window.matchMedia("(min-width: 1024px)").matches;
    const intro = overlap ? 1 : 0.5;
    const length = intro + total + FINALE;
    let current = -2;

    const ctx = gsap.context(() => {
      copies.forEach((c) => gsap.set(linesOf(c), { yPercent: 110, y: 0 }));
      gsap.set(specs, { yPercent: 130, y: 0 });

      const update = () => {
        const t = tl.time();
        let idx = 0;
        let local = 0;
        if (t >= intro + total) {
          idx = total;
          local = (t - intro - total) / FINALE;
        } else if (t >= intro) {
          idx = Math.floor(t - intro);
          local = t - intro - idx;
        }
        showLayer(idx);
        seqRefs.current[idx]?.setProgress(shape(Math.min(local, 1), idx === total));
        const a = t < intro ? -1 : idx;
        fillRefs.current.forEach((f, j) => {
          if (f) f.style.transform = `scaleX(${j < a ? 1 : j === a ? Math.min(local, 1) : 0})`;
        });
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
      tl.to(linesOf(copies[0]), { yPercent: 0, duration: 0.14, stagger: 0.03, ease: "power3.out" }, 0.02);
      tl.to(linesOf(copies[0]), { yPercent: -110, duration: 0.12, stagger: 0.02, ease: "power2.in" }, intro - 0.25);

      for (let i = 0; i <= total; i++) {
        const span = i === total ? FINALE : 1;
        const o = intro + i;
        const [inAt, outAt] = i === total ? [0.36, 0.78] : [0.4, 0.66];
        const lines = linesOf(copies[i + 1]);
        tl.fromTo(lines, { yPercent: 110, y: 0 }, { yPercent: 0, duration: 0.1, stagger: 0.025, ease: "power3.out" }, o + inAt * span);
        tl.to(lines, { yPercent: -110, duration: 0.08, stagger: 0.015, ease: "power2.in" }, o + outAt * span);
        if (specs[i]) {
          tl.fromTo(specs[i], { yPercent: 130 }, { yPercent: 0, duration: 0.1, ease: "power3.out" }, o + inAt * span);
          tl.fromTo(
            specs[i].querySelector("[data-sweep]"),
            { xPercent: 0 },
            { xPercent: 420, duration: 0.16, ease: "power2.inOut" },
            o + inAt * span + 0.06,
          );
          tl.to(specs[i], { yPercent: 130, duration: 0.08, ease: "power2.in" }, o + outAt * span);
        }
      }

      goRef.current = (i: number) => {
        const st = tl.scrollTrigger;
        if (!st) return;
        const at = intro + i + (i === total ? 0.55 * FINALE : 0.55);
        window.scrollTo({ top: st.start + (st.end - st.start) * (at / length), behavior: "smooth" });
      };
      update();
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="parts"
      aria-labelledby="parts-title"
      className="relative h-svh min-h-[620px] overflow-hidden bg-ink motion-safe:lg:-mt-[100svh]"
    >
      <div className="flex h-full flex-col pt-(--nav-h) lg:block lg:pt-0">
        <div className="relative aspect-video w-full shrink-0 lg:absolute lg:inset-0 lg:aspect-auto">
          {scenes.map((s, i) => (
            <div
              key={s.clip}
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
                expected={`raw/s2_parts/${s.clip}.mp4`}
                mobileFrames
                label={s.label}
                className="h-full w-full"
              />
            </div>
          ))}
          <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-ink/55 via-transparent to-ink/80 lg:block" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-48 bg-gradient-to-t from-ink to-transparent lg:block" />
        </div>

        <div className="wrap relative flex flex-1 flex-col gap-4 pt-6 pb-20 md:pb-5 lg:absolute lg:inset-0 lg:block lg:p-0">
          <div className="relative h-28 shrink-0 lg:absolute lg:inset-0 lg:h-auto">
            <div data-copy className="absolute inset-0 lg:inset-auto lg:bottom-32 lg:left-(--gutter) lg:max-w-3xl">
              <p className="mask-line">
                <span data-reveal className="text-label block text-steel">
                  {pad(1)} - {pad(total)} / Protection
                </span>
              </p>
              <h2 id="parts-title" className="text-h2 mt-3 text-bone lg:mt-6">
                <span className="mask-line">
                  <span data-reveal className="block">
                    {partsSection.title}
                  </span>
                </span>
              </h2>
              <p className="mask-line mt-6 hidden max-w-md lg:block">
                <span data-reveal className="block text-steel">
                  {partsSection.line}
                </span>
              </p>
            </div>
            {[...parts, null].map((p, i) => (
              <div
                key={p?.id ?? "finale"}
                data-copy
                className="absolute inset-0 lg:inset-auto lg:top-1/2 lg:right-(--gutter) lg:w-[min(44rem,46vw)] lg:-translate-y-1/2"
              >
                <p className="mask-line">
                  <span data-reveal className="text-label block text-steel">
                    {p ? `${pad(i + 1)} / ${pad(total)}` : "Finale"}
                  </span>
                </p>
                <h3 className="text-h3 mt-2 text-bone lg:text-h2s lg:mt-4">
                  <span className="mask-line">
                    <span data-reveal className="block">
                      {p ? p.name : partsSection.finale}
                    </span>
                  </span>
                </h3>
                {p && (
                  <p className="mask-line mt-2 lg:mt-5">
                    <span data-reveal className="block text-bone/80">
                      {p.copy}
                    </span>
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="relative min-h-0 flex-1 overflow-hidden [@media(max-height:700px)]:max-lg:hidden lg:absolute lg:bottom-28 lg:left-(--gutter) lg:h-[320px] lg:w-[280px] lg:flex-none">
            {parts.map((p, i) => (
              <div key={p.id} className="absolute inset-x-0 top-0 overflow-hidden lg:top-auto lg:bottom-0">
                <div data-spec>
                  <SpecBox compact film index={i + 1} total={total} name={p.name} rows={p.specs} />
                </div>
              </div>
            ))}
          </div>

          <ol
            aria-label="Parts"
            className="grid shrink-0 grid-cols-8 gap-2 lg:absolute lg:inset-x-(--gutter) lg:bottom-8 lg:gap-4"
          >
            {rail.map((name, i) => (
              <li key={name}>
                <button
                  type="button"
                  onClick={() => goRef.current(i)}
                  aria-label={`Show ${name}`}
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
                    className={`text-label mt-3 hidden transition-colors duration-300 lg:block ${
                      active === i ? "text-bone" : "text-steel group-hover:text-bone"
                    }`}
                  >
                    {name}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
