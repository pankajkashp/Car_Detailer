"use client";

import { useCallback, useEffect, useRef, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AssetImage from "@/components/ui/AssetImage";
import SectionHead from "@/components/ui/SectionHead";
import { beforeAfter } from "@/content/site";
import { prefersReducedMotion } from "@/lib/frames";

gsap.registerPlugin(ScrollTrigger);

const clamp = (v: number) => Math.min(100, Math.max(0, v));

export default function BeforeAfter() {
  const boxRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const proxy = useRef({ p: 50 });
  const target = useRef(50);
  const toRef = useRef<((v: number) => void) | null>(null);
  const dragging = useRef(false);

  const render = useCallback(() => {
    const p = proxy.current.p;
    boxRef.current?.style.setProperty("--pos", `${p}%`);
    const h = handleRef.current;
    if (h) {
      const r = Math.round(p);
      h.setAttribute("aria-valuenow", String(r));
      h.setAttribute("aria-valuetext", `${r}% before, ${100 - r}% after`);
    }
  }, []);

  const go = (v: number, instant = false) => {
    target.current = clamp(v);
    if (instant || !toRef.current) {
      gsap.killTweensOf(proxy.current);
      proxy.current.p = clamp(v);
      render();
      return;
    }
    toRef.current(clamp(v));
  };

  useEffect(() => {
    const box = boxRef.current;
    if (!box || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      toRef.current = gsap.quickTo(proxy.current, "p", { duration: 0.35, ease: "power3.out", onUpdate: render });
      ScrollTrigger.create({
        trigger: box,
        start: "top 70%",
        once: true,
        onEnter: () =>
          gsap.fromTo(proxy.current, { p: 14 }, { p: 50, duration: 1.4, ease: "power2.inOut", onUpdate: render }),
      });
    }, box);
    return () => {
      toRef.current = null;
      ctx.revert();
    };
  }, [render]);

  const fromEvent = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return ((e.clientX - r.left) / r.width) * 100;
  };

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" || dragging.current) go(fromEvent(e), e.pointerType !== "mouse");
  };

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") return;
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    go(fromEvent(e), true);
  };

  const onUp = () => {
    dragging.current = false;
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const p = target.current;
    const map: Record<string, number> = {
      ArrowLeft: p - 5,
      ArrowDown: p - 5,
      ArrowRight: p + 5,
      ArrowUp: p + 5,
      PageDown: p - 10,
      PageUp: p + 10,
      Home: 0,
      End: 100,
    };
    if (!(e.key in map)) return;
    e.preventDefault();
    go(map[e.key]);
  };

  return (
    <section id="before-after" aria-labelledby="ba-title" className="section-pad border-t border-line">
      <div className="wrap">
        <SectionHead id="ba-title" title={beforeAfter.title} line={beforeAfter.line} />
        <div
          ref={boxRef}
          onPointerMove={onMove}
          onPointerDown={onDown}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          style={{ "--pos": "50%" } as CSSProperties}
          className="relative mt-16 aspect-[4/5] w-full touch-pan-y overflow-hidden rounded-sm border border-line bg-graphite select-none md:aspect-video md:cursor-ew-resize"
        >
          <AssetImage
            eager
            src="/img/after.webp"
            alt="Door panel after correction and film, deep mirror gloss"
            expected="raw/s4_before_after/after.png"
            sizes="(min-width: 1440px) 1344px, 100vw"
          />
          <div className="absolute inset-0 [clip-path:inset(0_calc(100%-var(--pos))_0_0)]">
            <AssetImage
              eager
              src="/img/before.webp"
              alt="The same door panel before, dull with swirl marks and chips"
              expected="raw/s4_before_after/before.png"
              sizes="(min-width: 1440px) 1344px, 100vw"
            />
          </div>
          <span className="text-label pointer-events-none absolute top-4 left-4 rounded-xs bg-ink/70 px-2 py-1 text-bone">{beforeAfter.before}</span>
          <span className="text-label pointer-events-none absolute top-4 right-4 rounded-xs bg-ink/70 px-2 py-1 text-bone">{beforeAfter.after}</span>
          <div aria-hidden className="pointer-events-none absolute inset-y-0 left-(--pos) w-px -translate-x-1/2 bg-bone" />
          <div
            ref={handleRef}
            role="slider"
            tabIndex={0}
            aria-label={beforeAfter.sliderLabel}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={50}
            aria-valuetext="50% before, 50% after"
            onKeyDown={onKey}
            className="text-label absolute top-1/2 left-(--pos) flex size-12 -translate-1/2 items-center justify-center gap-1 rounded-full border border-line bg-graphite text-bone md:size-10"
          >
            <span aria-hidden>&larr;</span>
            <span aria-hidden>&rarr;</span>
          </div>
        </div>
      </div>
    </section>
  );
}
