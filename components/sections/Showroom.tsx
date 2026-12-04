"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FrameSequence, { type FrameSequenceHandle } from "@/components/motion/FrameSequence";
import { cta, showroom } from "@/content/site";
import { isMobileViewport, prefersReducedMotion } from "@/lib/frames";
import { onExit, onReady } from "@/lib/ready";

gsap.registerPlugin(ScrollTrigger);

export default function Showroom() {
  const sectionRef = useRef<HTMLElement>(null);
  const seqRef = useRef<FrameSequenceHandle>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const restRef = useRef<HTMLDivElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const copy = copyRef.current;
    const rest = restRef.current;
    if (!section || !copy || !rest) return;
    if (prefersReducedMotion()) {
      seqRef.current?.setProgress(1);
      return;
    }

    let off = () => {};
    let offExit = () => {};
    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray<HTMLElement>("[data-line]", section);
      offExit = onExit(() => {
        gsap.set(lines, { yPercent: 110 });
        gsap.set(rest, { opacity: 0 });
      });
      off = onReady(() => {
        gsap.to(lines, { yPercent: 0, duration: 0.9, stagger: 0.08, ease: "power3.out" });
        gsap.to(rest, { opacity: 1, duration: 0.6, delay: 0.35, ease: "power3.out" });
      });

      const frame = { p: 0 };
      const handoff = window.matchMedia("(min-width: 1024px)").matches;
      gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${window.innerHeight * (isMobileViewport() ? 1.6 : 2.2)}`,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onLeave: () => handoff && gsap.set(section, { autoAlpha: 0 }),
            onEnterBack: () => gsap.set(section, { autoAlpha: 1 }),
          },
        })
        .to(
          frame,
          { p: 1, duration: 0.9, ease: "none", onUpdate: () => seqRef.current?.setProgress(frame.p) },
          0,
        )
        .to(copy, { yPercent: -8, autoAlpha: 0, duration: 0.22, ease: "power2.inOut" }, 0.04)
        .to(shadeRef.current, { opacity: 0, duration: 0.25, ease: "power2.inOut" }, 0.65)
        .to({}, { duration: 0.1 });
    }, section);

    return () => {
      off();
      offExit();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} id="top" aria-labelledby="showroom-title" className="relative z-10 h-svh min-h-[560px] overflow-hidden">
      <div className="absolute inset-0">
        <FrameSequence
          ref={seqRef}
          scene="showroom"
          expected="raw/s1_showroom/showroom.mp4"
          mobileFrames
          eager
          label="Camera moving from the street into the glass showroom toward the car"
          className="h-full w-full"
        />
      </div>
      <div aria-hidden className="grain pointer-events-none absolute inset-0" />
      <div ref={shadeRef} className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
      <div ref={copyRef} className="wrap relative flex h-full flex-col justify-end pb-16 md:pb-20">
        <h1 id="showroom-title" className="text-h1 max-w-[12ch] text-bone">
          {showroom.headline.map((l) => (
            <span key={l} className="mask-line">
              <span data-line className="block">
                {l}
              </span>
            </span>
          ))}
        </h1>
        <div ref={restRef} className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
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
