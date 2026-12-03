export type FrameVariant = "desktop" | "mobile";

export type FrameManifest = {
  scene: string;
  variant: FrameVariant;
  count: number;
  width: number;
  height: number;
  pad: number;
  ext: string;
};

const manifestCache = new Map<string, Promise<FrameManifest | null>>();

export function frameUrl(m: FrameManifest, index: number) {
  const n = String(index + 1).padStart(m.pad, "0");
  return `/frames/${m.scene}/${m.variant}/f_${n}.${m.ext}`;
}

export function loadManifest(scene: string, variant: FrameVariant) {
  const key = `${scene}/${variant}`;
  const hit = manifestCache.get(key);
  if (hit) return hit;
  const p = fetch(`/frames/${key}/manifest.json`)
    .then((r) => (r.ok ? (r.json() as Promise<FrameManifest>) : null))
    .catch(() => null);
  manifestCache.set(key, p);
  return p;
}

export async function resolveManifest(scene: string, preferMobile: boolean) {
  if (preferMobile) {
    const m = await loadManifest(scene, "mobile");
    if (m) return m;
  }
  return loadManifest(scene, "desktop");
}

export function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isMobileViewport() {
  return typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;
}
