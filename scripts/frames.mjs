import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { basename, extname, join, relative } from "node:path";
import ffmpeg from "ffmpeg-static";

const ROOT = process.cwd();
const RAW = join(ROOT, "raw");
const OUT_FRAMES = join(ROOT, "public", "frames");
const OUT_IMG = join(ROOT, "public", "img");

const WIDTH = { desktop: 1280, mobile: 720 };
const DERIVED_MOBILE_WIDTH = 640;
const SCENE_WIDTH = { hood: 1088, bumper: 1088, headlights: 1088, mirrors: 1088, doors: 1088, roof: 1088, rear: 1088, explode: 1088, apply: 880, studio_bare: 1120, studio_ceramic: 1120, studio_ppf: 1120, studio_wrap: 1120, studio_tour_1: 1280, studio_tour_2: 1280 };
const QUALITY = { desktop: 60, mobile: 58 };

const COUNTS = {
  showroom: { desktop: 96, mobile: 84 },
  hood: 18,
  bumper: 18,
  headlights: 18,
  mirrors: 18,
  doors: 18,
  roof: 18,
  rear: 26,
  explode: 28,
  apply: 32,
  studio_bare: 30,
  studio_ceramic: 30,
  studio_ppf: 30,
  studio_wrap: 30,
  studio_tour_1: 56,
  studio_tour_2: 48,
};
const DEFAULT_COUNT = 48;

const TRIM = { hood: 4.9, bumper: 5.35, headlights: 5.35, mirrors: 5.35, doors: 5.35, roof: 5.6, explode: 5.35, studio_bare: 3.6, studio_ceramic: 2.3, studio_ppf: 2.8, studio_wrap: 2.5, studio_tour_1: 5.35 };
const MOBILE_FROM_DESKTOP = new Set(["hood", "bumper", "headlights", "mirrors", "doors", "roof", "rear", "explode", "apply", "studio_bare", "studio_ceramic", "studio_ppf", "studio_wrap", "studio_tour_1", "studio_tour_2"]);

const STILLS = /^(wheel|before|after|studio_(bare|ceramic|ppf|wrap)|process_0[1-5]|car_hero(_m)?)$/;
const STILL_WIDTH = { wheel: 640, default: 1600 };

const filter = process.argv[2];

function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

function probe(file) {
  const r = spawnSync(ffmpeg, ["-hide_banner", "-i", file], { encoding: "utf8" });
  const text = r.stderr || "";
  const d = text.match(/Duration: (\d+):(\d+):([\d.]+)/);
  const s = text.match(/Video:.*?(\d{2,5})x(\d{2,5})/);
  if (!d || !s) throw new Error(`Cannot read ${file}`);
  return {
    duration: +d[1] * 3600 + +d[2] * 60 + +d[3],
    width: +s[1],
    height: +s[2],
  };
}

function dirBytes(dir) {
  return readdirSync(dir).reduce((sum, f) => sum + statSync(join(dir, f)).size, 0);
}

function countFor(scene, variant) {
  const c = COUNTS[scene] ?? DEFAULT_COUNT;
  return typeof c === "number" ? c : c[variant];
}

function convertVideo(file, forced) {
  const stem = basename(file, extname(file));
  const variant = forced ?? (stem.endsWith("_m") ? "mobile" : "desktop");
  const scene = stem.endsWith("_m") ? stem.slice(0, -2) : stem;
  const count = countFor(scene, forced ? "desktop" : variant);
  const width = forced ? DERIVED_MOBILE_WIDTH : variant === "desktop" ? (SCENE_WIDTH[scene] ?? WIDTH.desktop) : WIDTH.mobile;
  const info = probe(file);
  const duration = Math.min(info.duration, TRIM[scene] ?? info.duration);
  const height = Math.round((info.height / info.width) * width / 2) * 2;
  const out = join(OUT_FRAMES, scene, variant);
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  const fps = (count / duration).toFixed(4);
  execFileSync(ffmpeg, [
    "-hide_banner", "-loglevel", "error", "-y",
    "-i", file,
    "-t", duration.toFixed(3),
    "-vf", `fps=${fps},scale=${width}:${height}:flags=lanczos`,
    "-frames:v", String(count),
    "-an",
    "-c:v", "libwebp",
    "-quality", String(QUALITY[variant]),
    "-compression_level", "6",
    join(out, "f_%03d.webp"),
  ]);
  const frames = readdirSync(out).filter((f) => f.endsWith(".webp")).length;
  const bytes = dirBytes(out);
  writeFileSync(
    join(out, "manifest.json"),
    JSON.stringify({ scene, variant, count: frames, width, height, pad: 3, ext: "webp", bytes }, null, 2),
  );
  return { name: `${scene}/${variant}`, frames, bytes };
}

function convertStill(file) {
  const stem = basename(file, extname(file));
  const width = STILL_WIDTH[stem] ?? STILL_WIDTH.default;
  mkdirSync(OUT_IMG, { recursive: true });
  const target = join(OUT_IMG, `${stem}.webp`);
  execFileSync(ffmpeg, [
    "-hide_banner", "-loglevel", "error", "-y",
    "-i", file,
    "-vf", `scale='min(${width},iw)':-2:flags=lanczos`,
    "-c:v", "libwebp",
    "-quality", "78",
    target,
  ]);
  return { name: `img/${stem}.webp`, frames: 1, bytes: statSync(target).size };
}

const files = walk(RAW).filter((f) => !basename(f).startsWith("_") && (!filter || relative(RAW, f).includes(filter)));
const videos = files.filter((f) => /\.(mp4|mov|webm)$/i.test(f));
const stills = files.filter((f) => /\.(png|jpe?g|webp)$/i.test(f) && STILLS.test(basename(f, extname(f))));

if (!videos.length && !stills.length) {
  console.log(`Nothing to convert in raw/${filter ? ` matching "${filter}"` : ""}.`);
  process.exit(0);
}

const results = [];
for (const f of videos) {
  process.stdout.write(`frames  ${relative(ROOT, f)} ... `);
  const r = convertVideo(f);
  console.log(`${r.frames} frames, ${(r.bytes / 1024 / 1024).toFixed(2)} MB`);
  results.push(r);
  const stem = basename(f, extname(f));
  if (MOBILE_FROM_DESKTOP.has(stem)) {
    process.stdout.write(`frames  ${relative(ROOT, f)} (mobile) ... `);
    const m = convertVideo(f, "mobile");
    console.log(`${m.frames} frames, ${(m.bytes / 1024 / 1024).toFixed(2)} MB`);
    results.push(m);
  }
}
for (const f of stills) {
  process.stdout.write(`still   ${relative(ROOT, f)} ... `);
  const r = convertStill(f);
  console.log(`${(r.bytes / 1024).toFixed(0)} KB`);
  results.push(r);
}

const total = (variant) =>
  existsSync(OUT_FRAMES)
    ? readdirSync(OUT_FRAMES)
        .filter((s) => !s.startsWith("studio_"))
        .map((s) => join(OUT_FRAMES, s, variant))
        .filter(existsSync)
        .reduce((sum, d) => sum + dirBytes(d), 0)
    : 0;
const studio = existsSync(OUT_FRAMES)
  ? readdirSync(OUT_FRAMES)
      .filter((s) => s.startsWith("studio_"))
      .map((s) => join(OUT_FRAMES, s, "desktop"))
      .filter(existsSync)
      .reduce((sum, d) => sum + dirBytes(d), 0)
  : 0;

const mb = (b) => (b / 1024 / 1024).toFixed(2);
const desk = total("desktop");
const mob = total("mobile");
console.log("");
console.log(`main scroll desktop ${mb(desk)} MB / 10 MB${desk > 10 * 1048576 ? "  OVER BUDGET" : ""}`);
console.log(`main scroll mobile  ${mb(mob)} MB / 6 MB${mob > 6 * 1048576 ? "  OVER BUDGET" : ""}`);
console.log(`studio (lazy)       ${mb(studio)} MB / 4 MB${studio > 4 * 1048576 ? "  OVER BUDGET" : ""}`);
