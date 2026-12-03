"use client";

import { useEffect, useEffectEvent, useImperativeHandle, useRef, useState, type Ref } from "react";
import {
  frameUrl,
  isMobileViewport,
  loadImage,
  prefersReducedMotion,
  resolveManifest,
  type FrameManifest,
} from "@/lib/frames";
import AssetImage from "@/components/ui/AssetImage";

export type FrameSequenceHandle = {
  setProgress: (p: number) => void;
  ready: () => boolean;
};

type Props = {
  scene: string;
  expected: string;
  mobileFrames?: boolean;
  fit?: "cover" | "contain";
  eager?: boolean;
  className?: string;
  label?: string;
  poster?: string;
  ref?: Ref<FrameSequenceHandle>;
};

const FIRST_BATCH = 10;
const CHUNK = 12;

export default function FrameSequence({
  scene,
  expected,
  mobileFrames = false,
  fit = "cover",
  eager = false,
  className = "",
  label,
  poster,
  ref,
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | undefined)[]>([]);
  const manifestRef = useRef<FrameManifest | null>(null);
  const progressRef = useRef(0);
  const drawnRef = useRef(-1);
  const [state, setState] = useState<"idle" | "loading" | "ready" | "missing">("idle");

  const draw = (force = false) => {
    const m = manifestRef.current;
    const canvas = canvasRef.current;
    if (!m || !canvas) return;
    const target = Math.round(progressRef.current * (m.count - 1));
    let i = target;
    while (i > 0 && !framesRef.current[i]) i--;
    const img = framesRef.current[i];
    if (!img || (!force && i === drawnRef.current)) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const cw = canvas.width;
    const ch = canvas.height;
    const scale = fit === "cover" ? Math.max(cw / m.width, ch / m.height) : Math.min(cw / m.width, ch / m.height);
    const w = m.width * scale;
    const h = m.height * scale;
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
    drawnRef.current = i;
  };

  const fitCanvas = () => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const r = wrap.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const m = manifestRef.current;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (m) {
      const rx = m.width / r.width;
      const ry = m.height / r.height;
      dpr = Math.min(dpr, Math.max(1, 1.15 * (fit === "cover" ? Math.min(rx, ry) : Math.max(rx, ry))));
    }
    const w = Math.round(r.width * dpr);
    const h = Math.round(r.height * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    draw(true);
  };

  const redraw = useEffectEvent((force: boolean) => draw(force));
  const refit = useEffectEvent(() => fitCanvas());

  useImperativeHandle(ref, () => ({
    setProgress(p: number) {
      progressRef.current = Math.min(1, Math.max(0, p));
      draw();
    },
    ready: () => manifestRef.current !== null,
  }));

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const ro = new ResizeObserver(() => refit());
    ro.observe(wrap);
    refit();
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    const wrap = wrapRef.current;
    if (!wrap) return;

    const start = async () => {
      setState("loading");
      const m = await resolveManifest(scene, mobileFrames && isMobileViewport());
      if (cancelled) return;
      if (!m) {
        setState("missing");
        return;
      }
      manifestRef.current = m;
      framesRef.current = new Array(m.count);
      refit();
      const reduced = prefersReducedMotion();
      const order = reduced ? [m.count - 1] : Array.from({ length: m.count }, (_, i) => i);
      if (reduced) progressRef.current = 1;

      const load = async (i: number) => {
        try {
          framesRef.current[i] = await loadImage(frameUrl(m, i));
          if (!cancelled) redraw(false);
        } catch {}
      };

      await load(order[0]);
      if (cancelled) return;
      setState("ready");
      await Promise.all(order.slice(1, FIRST_BATCH).map(load));
      for (let i = FIRST_BATCH; i < order.length && !cancelled; i += CHUNK) {
        await new Promise<void>((r) =>
          "requestIdleCallback" in window ? window.requestIdleCallback(() => r()) : setTimeout(r, 16),
        );
        await Promise.all(order.slice(i, i + CHUNK).map(load));
      }
    };

    if (eager) {
      start();
      return () => {
        cancelled = true;
      };
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          start();
        }
      },
      { rootMargin: "150% 0px" },
    );
    io.observe(wrap);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, [scene, mobileFrames, eager]);

  return (
    <div ref={wrapRef} className={`relative overflow-hidden bg-graphite ${className}`}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={label ?? scene}
        className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${state === "ready" ? "opacity-100" : "opacity-0"}`}
      />
      {state === "missing" && poster && (
        <>
          <AssetImage src={poster} alt={label ?? scene} expected={expected} sizes="100vw" />
          <span className="text-label absolute top-4 right-4 bg-ink/70 px-2 py-1 text-steel">Video pending: {expected}</span>
        </>
      )}
      {state === "missing" && !poster && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 border border-line p-6 text-center">
          <span className="text-label text-steel">Waiting for asset</span>
          <span className="text-spec text-bone">{expected}</span>
        </div>
      )}
    </div>
  );
}
