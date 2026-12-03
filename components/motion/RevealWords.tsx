"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/frames";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  text: string;
  delay?: number;
  stagger?: number;
  className?: string;
};

export default function RevealWords({ text, delay = 0, stagger = 0.06, className = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const words = el.querySelectorAll("[data-w]");
      gsap.set(words, { yPercent: 115, y: 0 });
      ScrollTrigger.create({
        trigger: el,
        start: "top 88%",
        once: true,
        onEnter: () => gsap.to(words, { yPercent: 0, duration: 0.9, stagger, delay, ease: "power3.out" }),
      });
    }, el);
    return () => ctx.revert();
  }, [delay, stagger]);

  const words = text.split(" ");
  return (
    <span ref={ref} className={`block ${className}`}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`}>
          <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-top">
            <span data-w className="inline-block">
              {w}
            </span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}
