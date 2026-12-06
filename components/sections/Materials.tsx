"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { gsap } from "gsap";
import AssetImage from "@/components/ui/AssetImage";
import SectionHead from "@/components/ui/SectionHead";
import { materials } from "@/content/site";
import { prefersReducedMotion } from "@/lib/frames";

const items = materials.items;
const finishes = Array.from(new Set(items.map((m) => m.finish)));
const finishName: Record<string, string> = { ppf: "Clear gloss film", mate_ppf: "Matte film", color_ppf: "Colour film", ceramic: "Ceramic coat" };

function Lens() {
  const boxRef = useRef<HTMLDivElement>(null);
  const afterRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const cur = useRef({ x: 0, y: 0 });
  const raf = useRef(0);

  const paint = () => {
    const box = boxRef.current;
    const after = afterRef.current;
    const ring = ringRef.current;
    if (!box || !after || !ring) return;
    const r = box.clientWidth < 520 ? 60 : 80;
    const { x, y } = cur.current;
    after.style.clipPath = `circle(${r}px at ${x}px ${y}px)`;
    ring.style.width = ring.style.height = `${r * 2}px`;
    ring.style.transform = `translate(${x - r}px, ${y - r}px)`;
  };

  const loop = () => {
    const c = cur.current;
    const t = target.current;
    c.x += (t.x - c.x) * 0.15;
    c.y += (t.y - c.y) * 0.15;
    paint();
    raf.current = Math.abs(t.x - c.x) + Math.abs(t.y - c.y) > 0.5 ? requestAnimationFrame(loop) : 0;
  };

  const aim = (x: number, y: number) => {
    target.current = { x, y };
    if (!raf.current) raf.current = requestAnimationFrame(loop);
  };

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    if (prefersReducedMotion()) return;
    const center = () => {
      const p = { x: box.clientWidth * 0.62, y: box.clientHeight / 2 };
      target.current = { ...p };
      cur.current = { ...p };
      paint();
    };
    const ro = new ResizeObserver(center);
    ro.observe(box);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, []);

  const onPoint = (e: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion()) return;
    if (e.pointerType !== "mouse" && e.type === "pointermove" && e.buttons === 0) return;
    const r = e.currentTarget.getBoundingClientRect();
    aim(e.clientX - r.left, e.clientY - r.top);
  };

  return (
    <div
      ref={boxRef}
      onPointerMove={onPoint}
      onPointerDown={onPoint}
      aria-hidden
      className="relative aspect-[4/3] w-full touch-pan-y overflow-hidden bg-graphite select-none md:aspect-[21/9] md:cursor-none"
    >
      <AssetImage eager src="/img/before.webp" alt="" expected="raw/s4_before_after/before.png" sizes="(min-width: 1024px) 60vw, 100vw" />
      <div
        ref={afterRef}
        className="absolute inset-0 [clip-path:circle(0px_at_50%_50%)] motion-reduce:[clip-path:inset(0_0_0_50%)]"
      >
        <AssetImage eager src="/img/after.webp" alt="" expected="raw/s4_before_after/after.png" sizes="(min-width: 1024px) 60vw, 100vw" />
      </div>
      <div className="absolute inset-y-0 left-1/2 hidden w-px bg-bone motion-reduce:block" />
      <div ref={ringRef} className="pointer-events-none absolute top-0 left-0 rounded-full border border-bone motion-reduce:hidden" />
      <span className="text-label pointer-events-none absolute bottom-4 left-4 text-steel">
        <span className="md:hidden">{materials.lensHintTouch}</span>
        <span className="hidden md:inline">{materials.lensHint}</span>
      </span>
    </div>
  );
}

export default function Materials() {
  const [active, setActive] = useState(0);
  const layerRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const shown = useRef(items[0].finish);
  const z = useRef(finishes.length);

  useEffect(() => {
    const next = items[active].finish;
    if (next === shown.current) return;
    shown.current = next;
    const el = layerRefs.current[next];
    if (!el) return;
    z.current += 1;
    el.style.zIndex = String(z.current);
    if (prefersReducedMotion()) {
      gsap.set(el, { clipPath: "inset(0% 0% 0% 0%)" });
      return;
    }
    gsap.fromTo(
      el,
      { clipPath: "inset(0% 100% 0% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: "power2.inOut", overwrite: true },
    );
  }, [active]);

  const card = (i: number, extra = "") => {
    const m = items[i];
    const on = active === i;
    return (
      <button
        type="button"
        aria-pressed={on}
        onClick={() => setActive(i)}
        onFocus={() => setActive(i)}
        onMouseEnter={() => setActive(i)}
        className={`group relative w-full p-6 text-left transition-colors duration-300 lg:p-8 ${on ? "bg-graphite" : "bg-ink hover:bg-graphite"} ${extra}`}
      >
        <span
          aria-hidden
          className={`absolute inset-y-0 left-0 w-0.5 origin-top bg-signal transition-transform duration-300 ${on ? "scale-y-100" : "scale-y-0"}`}
        />
        <span className="text-h3 block text-bone">{m.name}</span>
        <span className="mt-2 block max-w-sm text-steel">{m.line}</span>
      </button>
    );
  };

  return (
    <section id="materials" aria-labelledby="materials-title" className="section-pad border-t border-line">
      <div className="wrap">
        <SectionHead id="materials-title" title={materials.title} line={materials.line} />
        <div className="mt-16 grid gap-px overflow-hidden rounded-sm border border-line bg-line lg:grid-cols-12">
          <div className="relative aspect-video overflow-hidden bg-graphite lg:col-span-7 lg:aspect-auto lg:min-h-[480px]">
            {finishes.map((f, i) => (
              <div
                key={f}
                ref={(el) => {
                  layerRefs.current[f] = el;
                }}
                className="absolute inset-0"
                style={{ zIndex: i === 0 ? finishes.length : i, clipPath: i === 0 ? "inset(0% 0% 0% 0%)" : "inset(0% 100% 0% 0%)" }}
              >
                <AssetImage
                  eager
                  src={`/img/studio_${f}.webp`}
                  alt={`The coupe with ${finishName[f].toLowerCase()}`}
                  expected={`raw/s7_studio/studio_${f}.png`}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                />
              </div>
            ))}
            <p className="text-label pointer-events-none absolute bottom-5 left-5 z-50 text-bone" aria-live="polite">
              {items[active].name}
            </p>
          </div>
          <div className="lg:hidden">
            <div role="group" aria-label={materials.title} className="grid grid-cols-2 gap-px bg-line">
              {items.map((m, i) => (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={active === i}
                  onClick={() => setActive(i)}
                  className={`text-label relative min-h-14 px-4 text-left transition-colors duration-300 ${
                    active === i ? "bg-graphite text-bone" : "bg-ink text-steel"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 bottom-0 h-0.5 origin-left bg-signal transition-transform duration-300 ${active === i ? "scale-x-100" : "scale-x-0"}`}
                  />
                  {m.name}
                </button>
              ))}
            </div>
            <p className="border-t border-line bg-ink p-5 text-steel">{items[active].line}</p>
          </div>
          <div className="hidden gap-px bg-line lg:col-span-5 lg:grid">
            {items.map((_, i) => (i === 0 ? null : <div key={i}>{card(i, "h-full")}</div>))}
          </div>
          <div className="grid gap-px bg-line lg:col-span-12 lg:grid-cols-12">
            <div className="hidden lg:col-span-4 lg:block">{card(0, "h-full")}</div>
            <div className="lg:col-span-8">
              <Lens />
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h3 className="text-h3 text-bone">{materials.compare.title}</h3>
          <div className="mt-8 overflow-x-auto rounded-sm border border-line" tabIndex={0} role="region" aria-label={materials.compare.title}>
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="text-label sticky left-0 bg-ink px-5 py-4 text-steel">
                    <span className="sr-only">What it does</span>
                  </th>
                  {materials.compare.cols.map((c) => (
                    <th key={c} scope="col" className="text-label px-5 py-4 font-normal text-bone">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {materials.compare.rows.map((r) => (
                  <tr key={r.label} className="border-b border-line last:border-0">
                    <th scope="row" className="text-label sticky left-0 bg-ink px-5 py-4 font-normal text-steel">
                      {r.label}
                    </th>
                    {r.values.map((v, i) => (
                      <td key={materials.compare.cols[i]} className={`px-5 py-4 ${v === "No" || v === "Very little" ? "text-steel" : "text-bone"}`}>
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-2xl text-steel">{materials.compare.note}</p>
        </div>
      </div>
    </section>
  );
}
