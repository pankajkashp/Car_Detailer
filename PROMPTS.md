# PROMPTS.md

Part A = assets you generate in Google Flow (images + Veo video).
Part B = prompts you paste to Claude Code, one per step.

---

## Part A: Asset generation (Google Flow)

### How to use Flow for this project
- **Images:** Flow image generation (Nano Banana / Imagen). For every image after the first, upload `car_hero.png` as the reference and start the prompt with "Same car, same lighting".
- **Edits that must keep the same shot** (part lifted, before/after, finishes): use Nano Banana edit mode on the reference image. It keeps the car and camera, only changes what you ask.
- **Video:** Flow → **Frames to Video** → upload START frame + END frame → paste the video prompt → model Veo 3.1 (Quality) → 16:9 (or 9:16 for files ending `_m`) → generate 2-4 versions → pick the one where the car shape never melts or changes → download 1080p mp4.
- Audio from Veo does not matter, it is removed.
- Reject a clip if: car shape morphs, extra parts appear, text or logos appear, camera shakes, a cut happens.
- Save every file into `car/raw/<folder>/` with the exact name below. Wrong name = the code will not find it.

### Art direction (paste at the start of every image prompt)
> Cinematic automotive photography, dark luxury detailing showroom at night, low-key lighting, single red rim light from the left, polished dark concrete floor with soft reflections, light haze, overhead linear strip lights, 35mm lens, high contrast, photorealistic. A sleek unbranded two-door sports coupe, deep gloss black paint, dark multi-spoke wheels, slim LED headlights. No logos, no badges, no readable text, no license plate.

### Car description lock
Never change these words between prompts: "sleek unbranded two-door sports coupe, deep gloss black paint, dark multi-spoke wheels, slim LED headlights".

---

### 1. Master car (do this FIRST) → `raw/ref/`
| File | Size | Prompt |
|---|---|---|
| `car_hero.png` | 16:9 | [Art direction]. Front three-quarter view of the coupe parked inside a glass-walled showroom, camera slightly above roof height looking down about 15 degrees so the hood and roof are visible, car centred and filling about 70% of the frame, other unbranded cars softly blurred in the background. |
| `car_hero_m.png` | 9:16 | Same car, same lighting, same showroom. Vertical frame, front three-quarter view, car centred in the middle third, same camera height. |

Show me `car_hero.png` before you go further. Every other asset depends on it.

### 2. Preloader wheel → `raw/s0_wheel/`
| File | Size | Prompt |
|---|---|---|
| `wheel.png` | 1:1 | Reference: car_hero.png. A single wheel from this exact car seen straight from the side, perfectly round and centred, dark multi-spoke rim, low-profile tyre, soft studio rim light, isolated on a pure black background, nothing else in frame, no logo on the centre cap. |

Pure black background is fine, the code blends it. If Flow gives a grey background, regenerate.

### 3. S1 Showroom push → `raw/s1_showroom/`
| File | Size | Prompt |
|---|---|---|
| `showroom_start.png` | 16:9 | Reference: car_hero.png. [Art direction]. Wide exterior shot at night from the street: a modern glass-fronted detailing showroom, floor-to-ceiling glass, warm interior light, several unbranded cars parked inside, the black coupe centred behind the glass, wet street reflections in the foreground, camera at eye level. |
| `showroom_start_m.png` | 9:16 | Same as above, vertical frame, showroom glass facade centred. |

| Video | Start | End | Prompt |
|---|---|---|---|
| `showroom.mp4` | showroom_start.png | car_hero.png | One smooth continuous dolly forward from the street, through the glass facade into the showroom, gliding toward the black coupe and ending framed exactly as the last frame. Constant slow speed, no cuts, no shake, lighting unchanged. |
| `showroom_m.mp4` | showroom_start_m.png | car_hero_m.png | Same prompt, vertical. |

### 4. S2 Parts breakdown → `raw/s2_parts/`
All images are Nano Banana edits of `car_hero.png`. Start every prompt with: "Same image, same car, same lighting, same background. Change only this:"

| File | Edit prompt (after the line above) |
|---|---|
| `part_hood.png` | The hood panel is detached and floats about 40 cm above the car, slightly tilted toward camera, clean gap underneath. Camera slightly closer to the hood. |
| `part_bumper.png` | The front bumper is detached and has slid about 40 cm forward, floating just above the floor. |
| `part_headlights.png` | Both headlight units have slid forward out of their housings and float in front of the car, LEDs glowing softly. Camera slightly closer to the front. |
| `part_mirrors.png` | The near side mirror is detached and floats about 30 cm outward from the door. Camera slightly closer to the mirror. |
| `part_doors.png` | The near door is detached and has moved about 50 cm outward sideways, parallel to the car. |
| `part_roof.png` | The roof panel is detached and floats about 40 cm above the car. |
| `part_rear.png` | Camera has moved around to a rear three-quarter view at the same height. The rear bumper and the rear engine cover are detached and have pulled about 40 cm back from the car. |
| `car_exploded.png` | Technical exploded view: hood, front bumper, headlights, mirrors, doors, roof, trunk lid and rear bumper all detached and floating evenly spaced around the car body, same camera. |

| Video (Frames to Video, start = `car_hero.png`) | End | Prompt |
|---|---|---|
| `hood.mp4` | part_hood.png | The hood slowly lifts off and floats upward, the camera gently pushes in toward it. The rest of the car stays perfectly still, nothing else moves, no morphing, steady camera, studio light unchanged. |
| `bumper.mp4` | part_bumper.png | Same prompt, "the front bumper slowly slides forward off the car". |
| `headlights.mp4` | part_headlights.png | Same prompt, "both headlights slowly slide forward out of their housings". |
| `mirrors.mp4` | part_mirrors.png | Same prompt, "the side mirror slowly moves outward off the door". |
| `doors.mp4` | part_doors.png | Same prompt, "the door slowly detaches and moves outward sideways". |
| `roof.mp4` | part_roof.png | Same prompt, "the roof panel slowly lifts upward". |
| `rear.mp4` | part_rear.png | The camera orbits smoothly around to the rear of the car while the rear bumper and trunk lid slowly pull back off the body. Nothing else moves, no morphing. |
| `explode.mp4` | car_exploded.png | All panels slowly separate from the body at the same time into an exploded technical view, controlled and symmetrical, camera still. |

You only make the "coming apart" clip. The code plays it backwards for the "snap back".

### 5. S3 Application → `raw/s3_apply/`
| File | Prompt |
|---|---|
| `apply_end.png` | Edit of car_hero.png. Same image. The paint now looks deeper and wetter, sharper mirror reflections of the strip lights, a faint clear-film sheen along the panel edges. |
| `apply.mp4` | Frames to Video, start car_hero.png, end apply_end.png. A transparent glossy protection film sweeps across the car from the rear to the front, a thin bright light line travels with the film edge, the paint behind it turns into deep mirror gloss. Camera locked, car still. |

Priority B (only if time), macro stills 16:9, reference car_hero.png:
| File | Prompt |
|---|---|
| `process_01.png` | Gloved hands wiping a clay bar over the black hood, foam and water beads, close macro. |
| `process_02.png` | Polishing machine on the paint, left half hazy, right half mirror clear, inspection light, close macro. |
| `process_03.png` | Applicator spreading ceramic coating on the fender, liquid sheen, close macro. |
| `process_04.png` | Transparent film being squeegeed over the bumper edge, clean lines, close macro. |
| `process_05.png` | Water beading on the finished hood, red rim light, close macro. |

### 6. S4 Before / after → `raw/s4_before_after/`
Make AFTER first, then edit it into BEFORE so the crop is identical.
| File | Prompt |
|---|---|
| `after.png` | [Art direction]. 16:9 extreme close-up of the coupe's black door panel with a sharp body line, deep mirror gloss, crisp reflections of the strip lights, red rim light along the edge. |
| `before.png` | Edit of after.png. Same image, same crop. Paint is now dull and hazy with circular swirl marks, fine scratches, a few small stone chips, flat blurry reflections. |

### 7. S7 Studio finishes → `raw/s7_studio/`
The four `studio_*.png` stills are done (Materials uses them). The S7 scene is a camera tour with two cars: Gloss and Matte. No 360 needed.

| File | Prompt |
|---|---|
| `tour_wide.png` | Upload car_hero.png and studio_bare.png as reference. [Art direction]. High wide shot of a dark detailing studio at night. Two identical unbranded two-door coupes, the same car as the reference, parked side by side with generous space between them on two round dark turntable platforms, each under its own soft overhead light pool. Left car: deep mirror gloss black paint, crisp reflections. Right car: wrapped in satin matte cement grey, soft low sheen. Polished dark concrete floor, single red rim light from the left, light haze. Camera high and far, looking down about 25 degrees. No logos, no text, no signs, no posters. |
| `tour_gloss.png` | Edit of tour_wide.png. Same scene, same two cars, same lighting. The camera is now low and close to the left gloss car, front three-quarter view at headlight height, the car fills about 60% of the frame, the matte car softly visible in the background on the right. |
| `tour_matte.png` | Edit of tour_wide.png. Same scene, same two cars, same lighting. The camera is now low and close to the right matte car, front three-quarter view at headlight height, the car fills about 60% of the frame, the gloss car softly visible in the background on the left. |

| Video | Start → End | Prompt |
|---|---|---|
| `studio_tour_1.mp4` | tour_wide → tour_gloss | The camera cranes down from the high wide shot and glides smoothly toward the gloss car, slowly arcing to its front three-quarter view. One continuous move, constant speed, no cuts, the cars never change shape, no text. |
| `studio_tour_2.mp4` | tour_gloss → tour_matte | The camera dollies smoothly sideways from the gloss car to the matte car at the same height, ending on its front three-quarter view. One continuous move, constant speed, no cuts, the cars never change, no text. |

### 8. S6 Second car → `raw/s6_car2/` (only if time)
Later. Light pearl white coupe with ceramic. Prompts will be added if we get there.

### Generation order
1. `car_hero.png` + `car_hero_m.png` → show me
2. `wheel.png`, `showroom_start(_m).png`, `showroom(_m).mp4`
3. All S2 part images, then the 8 S2 clips
4. `apply_end.png`, `apply.mp4`, `after.png`, `before.png`
5. 4 studio images, then 4 studio clips
6. Priority B: process stills

---

## Part B: Prompts for Claude Code (paste one per step)

### Step 1: Foundation
"Read CLAUDE.md, DESIGN.md, BRIEF.md, PLAN.md. Do Step 1 only. Scaffold Next.js (App Router, TS, Tailwind) without touching the kit files or raw/. Install gsap, lenis, ffmpeg-static. Tokens into Tailwind + CSS variables, fonts via next/font. content/site.ts with all copy and PLACEHOLDER data. Lenis + ScrollTrigger sync, off for reduced motion. Navbar, Footer, MobileCtaBar, whatsapp/tel helpers. scripts/frames.mjs (`npm run frames`) that turns raw mp4s into WebP sequences + manifest. FrameSequence canvas component that shows a named placeholder when frames are missing. Every section S0-S9 as an empty shell in order. Metadata + OG + favicon. Stop and report."

### Step 2: Preloader + S1
"Do Step 2 only. Run `npm run frames` for s1. Build the S0 preloader (wheel.png, canvas fire, %, wheel expands and reveals, 2.5s cap) and S1 showroom scrub with the headline mask reveal, desktop 16:9 and mobile 9:16 frames. Check 60fps in the browser. Stop and report."

### Step 3: S2 + S3
"Do Step 3 only. Run `npm run frames` for s2 and s3. Build S2: seven parts, each forward / hold with spec box and copy / reverse, then the explode finale, progress rail. Build S3: apply scrub with the 5 steps. Specs from content/site.ts. Stop and report."

### Step 4: S4 + S5
"Do Step 4 only. Build the S4 before/after slider (cursor, touch, keyboard, ARIA) and S5 materials cards with finish switching and the cursor lens. Stop and report."

### Step 5: S7 Studio
"Do Step 5 only. Run `npm run frames` for s7. Build the studio: drag to rotate, scroll and option bar switch finishes via front pose + wipe, lazy-load near the section. Stop and report."

### Step 6: Packages, booking, location
"Do Step 6 only. Packages (Ceramic 9H recommended), booking form + estimate mode that open WhatsApp, call button, location block with Google Maps link, JSON-LD LocalBusiness. Optional FAQ. Stop and report."

### Step 7: Mobile, performance, deploy
"Do Step 7 only. Audit at 360, 390, 768. Reduced motion and keyboard pass. Lighthouse mobile until perf 85+, a11y 95+, SEO 95+. Check frame budgets. OG image. Deploy steps for Vercel. Report remaining issues honestly."

### Final audit
"Audit the site against the 8-item checklist in CLAUDE.md. Pass or fail per item with file:line evidence and the one fix needed. Do not change code."
