"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { frameUrl, isMobileViewport, loadImage, prefersReducedMotion, resolveManifest } from "@/lib/frames";
import { markReady } from "@/lib/ready";

const MIN_MS = 1300;
const CAP_MS = 1550;
const TINTS = 10;
const FIRST_FRAMES = 10;

type Particle = { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number };

function sprite(c: number[]) {
  const s = document.createElement("canvas");
  s.width = s.height = 64;
  const g = s.getContext("2d");
  if (!g) return s;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},1)`);
  grad.addColorStop(0.4, `rgba(${c[0]},${c[1]},${c[2]},0.45)`);
  grad.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return s;
}

function rgbOf(el: HTMLElement | null) {
  if (!el) return [255, 255, 255];
  const nums = (getComputedStyle(el).color.match(/[\d.]+/g) ?? []).map(Number).slice(0, 3);
  return nums.every((n) => n <= 1) ? nums.map((n) => n * 255) : nums;
}

export default function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLParagraphElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const fromRef = useRef<HTMLSpanElement>(null);
  const toRef = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const wheel = wheelRef.current;
    const pct = pctRef.current;
    const num = numRef.current;
    const ctx = canvas?.getContext("2d");
    if (!root || !canvas || !wheel || !pct || !num || !ctx) return;

    const html = document.documentElement;
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    html.style.overflow = "hidden";

    const reduced = prefersReducedMotion();
    const mobile = isMobileViewport();
    const from = rgbOf(fromRef.current);
    const to = rgbOf(toRef.current);
    const limit = mobile ? 120 : 240;
    const tints = Array.from({ length: TINTS }, (_, i) =>
      sprite(to.map((v, j) => Math.round(v + (from[j] - v) * (i / (TINTS - 1))))),
    );
    const heat = { v: 0 };
    const parts: Particle[] = [];
    const start = performance.now();
    let last = start;
    let target = 0;
    let shown = 0;
    let lastPct = -1;
    let emitting = !reduced;
    let exiting = false;
    let alive = true;
    let raf = 0;
    let w = 0;
    let h = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const spin = reduced ? null : gsap.to(wheel, { rotation: -360, duration: 0.8, ease: "none", repeat: -1 });
    if (reduced) {
      gsap.set([wheel, pct], { opacity: 1 });
    } else if (spin) {
      spin.timeScale(0.15);
      gsap
        .timeline()
        .fromTo(wheel, { opacity: 0, scale: 0.72 }, { opacity: 1, scale: 1, duration: 0.8, ease: "power3.out" }, 0)
        .to(spin, { timeScale: 1, duration: 1, ease: "power2.in" }, 0)
        .to(heat, { v: 1, duration: 0.9, ease: "power2.in" }, 0.15)
        .fromTo(pct, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power3.out" }, 0.3);
    }

    const load = async () => {
      const m = await resolveManifest("showroom", mobile);
      const jobs: Promise<unknown>[] = [document.fonts.ready];
      if (m) for (let i = 0; i < Math.min(FIRST_FRAMES, m.count); i++) jobs.push(loadImage(frameUrl(m, i)));
      let n = 0;
      target = 0.1;
      jobs.forEach((j) =>
        j.catch(() => {}).finally(() => {
          n++;
          target = 0.1 + (0.9 * n) / jobs.length;
        }),
      );
    };
    load();

    const finish = () => {
      if (!alive) return;
      html.style.overflow = "";
      markReady();
      setDone(true);
    };

    const exit = () => {
      exiting = true;
      emitting = false;
      num.textContent = "100";
      if (reduced) {
        finish();
        return;
      }
      const diag = Math.hypot(w, h);
      const scale = (diag / wheel.offsetWidth) * 1.15;
      gsap
        .timeline({ onComplete: finish })
        .to(pct, { opacity: 0, duration: 0.2, ease: "power2.out" }, 0)
        .to(canvas, { opacity: 0, duration: 0.35, ease: "power2.out" }, 0)
        .to(wheel, { scale, duration: 0.8, ease: "power3.in" }, 0)
        .to(root, { "--r": `${diag / 2 + 4}px`, duration: 0.5, ease: "power2.in" }, 0.4);
    };

    const emit = (r: number) => {
      const a = Math.random() * Math.PI * 2;
      const out = 0.5 + Math.random() * 1.1;
      const spinV = 1.2 + Math.random() * 1.4;
      parts.push({
        x: w / 2 + Math.cos(a) * r,
        y: h / 2 + Math.sin(a) * r,
        vx: Math.cos(a) * out + Math.sin(a) * spinV,
        vy: Math.sin(a) * out - Math.cos(a) * spinV - 0.4,
        life: 0,
        max: 26 + Math.random() * 30,
        size: (mobile ? 18 : 26) + Math.random() * (mobile ? 16 : 24),
      });
    };

    const drawFire = (k: number) => {
      const r = (wheel.getBoundingClientRect().width / 2) * 0.9;
      if (emitting) for (let i = 0; i < Math.round(heat.v * 9) && parts.length < limit; i++) emit(r);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.life += k;
        if (p.life >= p.max) {
          parts.splice(i, 1);
          continue;
        }
        p.vx *= 0.96;
        p.vy = p.vy * 0.96 - 0.06 * k;
        p.x += p.vx * k;
        p.y += p.vy * k;
        const t = p.life / p.max;
        const size = p.size * (1 - t * 0.6);
        ctx.globalAlpha = (1 - t) * 0.42;
        ctx.drawImage(tints[Math.min(TINTS - 1, Math.floor(t * TINTS))], p.x - size / 2, p.y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      const k = Math.min((now - last) / 16.67, 3);
      last = now;
      const elapsed = now - start;
      const goal = elapsed >= CAP_MS ? 1 : target;
      shown += (goal - shown) * Math.min(1, (elapsed >= CAP_MS ? 0.35 : 0.1) * k);
      if (goal - shown < 0.004) shown = goal;
      const p = Math.round(shown * 100);
      if (p !== lastPct && !exiting) {
        lastPct = p;
        num.textContent = String(p);
        root.setAttribute("aria-valuenow", String(p));
      }
      if (!exiting && shown >= 1 && elapsed >= MIN_MS) exit();
      if (!reduced) drawFire(k);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      spin?.kill();
      gsap.killTweensOf([root, wheel, pct, canvas, heat]);
      window.removeEventListener("resize", resize);
      html.style.overflow = "";
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      data-preloader
      role="progressbar"
      aria-label="Loading"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
      className="reveal-mask fixed inset-0 z-60 bg-ink"
    >
      <noscript>
        <style>{"[data-preloader]{display:none}"}</style>
      </noscript>
      <span ref={fromRef} className="hidden text-fire-from" />
      <span ref={toRef} className="hidden text-fire-to" />
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />
      <div className="absolute top-1/2 left-1/2 size-42 -translate-1/2 md:size-60">
        <div ref={wheelRef} className="size-full opacity-0 will-change-transform">
          <Image src="/img/wheel.webp" alt="" width={240} height={240} sizes="(min-width: 768px) 240px, 168px" preload className="size-full" />
        </div>
      </div>
      <p
        ref={pctRef}
        aria-hidden
        className="text-spec absolute top-1/2 left-1/2 mt-30 -translate-x-1/2 text-bone tabular-nums opacity-0 md:mt-40"
      >
        <span ref={numRef}>0</span>%
      </p>
    </div>
  );
}
