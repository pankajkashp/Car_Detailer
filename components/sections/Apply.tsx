"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FrameSequence, { type FrameSequenceHandle } from "@/components/motion/FrameSequence";
import SectionHead from "@/components/ui/SectionHead";
import { applySection } from "@/content/site";
import { isMobileViewport, prefersReducedMotion } from "@/lib/frames";

gsap.registerPlugin(ScrollTrigger);

const steps = applySection.steps;

export default function Apply() {
  const stageRef = useRef<HTMLDivElement>(null);
  const seqRef = useRef<FrameSequenceHandle>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (prefersReducedMotion()) {
      seqRef.current?.setProgress(1);
      return;
    }
    let current = -2;
    const frame = { p: 0 };
    const ctx = gsap.context(() => {
      gsap.to(frame, {
        p: 1,
        ease: "none",
        scrollTrigger: {
          trigger: stage,
          start: "center center",
          end: () => `+=${window.innerHeight * (isMobileViewport() ? 2 : 2.6)}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
        onUpdate: () => {
          seqRef.current?.setProgress(frame.p);
          if (barRef.current) barRef.current.style.transform = `scaleY(${frame.p})`;
          const a = frame.p <= 0 ? -1 : Math.min(steps.length - 1, Math.floor(frame.p * steps.length));
          if (a !== current) {
            current = a;
            setActive(a);
          }
        },
      });
    }, stage);
    return () => ctx.revert();
  }, []);

  return (
    <section id="apply" aria-labelledby="apply-title" className="section-pad border-t border-line">
      <div className="wrap">
        <SectionHead id="apply-title" index="Process / 5 stages" title={applySection.title} line={applySection.line} />
        <div ref={stageRef} className="mt-12 grid gap-6 md:mt-16 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:order-2 lg:col-span-8">
            <FrameSequence
              ref={seqRef}
              scene="apply"
              expected="raw/s3_apply/apply.mp4"
              mobileFrames
              label="Protection film sweeping across the car from rear to front"
              className="aspect-video w-full rounded-sm"
            />
          </div>
          <div className="relative lg:order-1 lg:col-span-4">
            <span aria-hidden className="absolute top-0 bottom-0 left-0 hidden w-px bg-line lg:block">
              <span ref={barRef} className="absolute inset-0 origin-top scale-y-0 bg-bone" />
            </span>
            <ol className="lg:pl-8">
              {steps.map((s, i) => {
                const on = active === -1 || active === i;
                return (
                  <li
                    key={s.name}
                    aria-current={active === i ? "step" : undefined}
                    className="grid grid-cols-[2.5rem_1fr] gap-2 border-t border-line py-3 first:border-t-0 lg:grid-cols-[3rem_1fr] lg:border-t-0 lg:py-4"
                  >
                    <span className={`text-label pt-1 transition-colors duration-300 ${active === i ? "text-signal" : "text-steel"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className={`text-h3 transition-colors duration-300 ${on ? "text-bone" : "text-steel"}`}>{s.name}</h3>
                      <p
                        className={`mt-2 text-steel ${active === i || (active === -1 && i === 0) ? "" : "max-lg:hidden"} ${
                          on ? "" : "lg:opacity-50"
                        }`}
                      >
                        {s.line}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
