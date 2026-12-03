# PLAN.md

Deadline: Sun 6 Dec 2026. Claude Code builds, the user generates assets in Google Flow (see PROMPTS.md Part A) and drops them in `raw/`.

| Step | When | Claude Code does | User does (assets into raw/) | Done when |
|---|---|---|---|---|
| 0 | Thu 3 Dec | Kit files, raw/ folders | Read kit, answer questions | Kit matches HANDOFF + decisions |
| 1 | Thu 3 Dec night | Scaffold, tokens, fonts, Lenis+GSAP, nav, footer, frame script, empty S0-S9 | `car_hero.png` (+ `_m`), `wheel.png`, `showroom_start(_m).png`, `showroom(_m).mp4` | `npm run dev` shows all sections in order |
| 2 | Fri 4 Dec AM | S0 preloader + S1 showroom scrub | S2 part images + 8 clips | Opening scrolls smoothly at 60fps |
| 3 | Fri 4 Dec PM | S2 parts breakdown + S3 application | `apply_end.png`, `apply.mp4`, `after.png`, `before.png`, real spec values | Each part opens, holds with specs, snaps back |
| 4 | Sat 5 Dec AM | S4 before/after + S5 materials + lens | 4 studio images + 4 turntable clips | Slider works on mouse, touch, keyboard |
| 5 | Sat 5 Dec PM | S7 studio finish switcher | Real address, phone, WhatsApp, package prices | Drag + finish wipe works |
| 6 | Sun 6 Dec AM | Packages, booking, estimate, location block | Review on phone | Form and estimate open WhatsApp |
| 7 | Sun 6 Dec PM | Mobile pass, perf, reduced motion, audit, deploy | Final review | Lighthouse mobile perf 85+, live on Vercel |

## Decisions (3 Dec)
- Images and video: Google Flow (Nano Banana for images, Veo 3.1 Frames to Video for clips)
- Car 2 (S6): only if time remains after Step 7
- Earth-zoom map: later. v1 has address + Google Maps link; address method decided later
- Old kit conflicts resolved: Scene A and ZoneMap removed, one before/after slider, asymmetric packages, S7 in scope, Steps 0-7, Lighthouse 85 mobile
- Mobile: S1 has its own 9:16 clip; S2, S3, S7 reuse 16:9 frames in a mobile layout
- S2: one clip per part, played forward then reversed in code
- S7: switching finish returns to the shared front pose, then wipes. Parts separation between finishes is v2
- Budgets: main scroll under 10 MB desktop / 6 MB mobile, S7 lazy-loaded under 4 MB

## Later (not this week)
Earth-zoom map, car 2, S7 parts separation, real Three.js GLB studio.
