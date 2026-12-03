# NOIR&GLOSS — Project Handoff (paste this at the start of the new chat)

Goal: a premium, cinematic, scroll-animated website for a car detailing studio (PPF, ceramic coating, wrap, polish). It is a SHOWCASE site: sells my skill to local detailers and freelance clients. Built in 4 days (Thu 3 Dec to Sun 6 Dec 2026). I (user) generate AI images/video. Claude Code (Opus) builds. This chat's job: give me prompts and review.

Reply style for the new chat: short Hinglish, full info, no long essays. Tell me in steps: what YOU do, what I create, done-when.

Design canvas (already made, 9 boards): https://claude.ai/artifact/8s6qYe4NeTg8hHk2pdBhiu
Existing kit files in project root: CLAUDE.md, DESIGN.md, BRIEF.md, PROMPTS.md (need the updates listed in section 9).

---

## 1. Locked decisions

| Item | Decision |
|---|---|
| Brand | NOIR&GLOSS (placeholder, easy to swap) |
| Stack | Next.js App Router + TypeScript + Tailwind, GSAP + ScrollTrigger, Lenis, canvas frame-sequence scrubbing, Vercel |
| Colors | ink #07080A (bg), graphite #121418 (cards), line #262A31, bone #EDEAE4 (text), steel #8B919A (muted), signal #F0443A (accent; button text must be ink) |
| Preloader fire only | gradient #F0443A to #FF9A3C, used nowhere else |
| Fonts | Syne 700/800 (display, uppercase, tight), Manrope 400/500/600 (body), JetBrains Mono (labels, specs, numbers) |
| Fire preloader | made in code (canvas particles), not AI video |
| Parts breakdown | AI video frames scrubbed by scroll (not real 3D) |
| Studio 360 | one frame set per finish, drag + scroll, wipe transition |
| Map | Mapbox globe flyTo, placeholder location until I give the real one |
| Car | one generic, unbranded car. No real brand names/logos |
| Mobile | designed separately (9:16 frames, sticky Call / WhatsApp / Book bar) |

## 2. The experience (what I asked for, in order)

**S0 Preloader.** Every time the site opens: a round wheel, fire coming off its side, loading %. Then the wheel expands and fills the whole screen, revealing the site.

**S1 Showroom opening (Klausen style).** A full glass showroom from outside, cars parked inside. As I scroll, the camera pushes forward through the glass toward one car until the full car fills the screen. Headline: ARMOR FOR YOUR PAINT.

**S2 Parts breakdown (this is the main experience, it is the landing page).** The car comes apart part by part as I scroll (hood, bumper, headlights, mirrors, doors, roof, rear). Each part stops, opens up, and a short text beside it shows how PPF/ceramic goes on that part and why it is worth it. Then the parts snap back together. Each part: a left spec box in mono (thickness, GSM, warranty, finish) plus 1-2 lines of copy.
Copy rules: short, persuasive, plain words. Format: what hits this part, what the film does, one result.
- Hood: "Takes stone chips at speed. The film takes the hit, your paint stays untouched."
- Bumper: "First thing to scrape. Self-healing film closes light scratches by itself."
- Headlights: "Stops yellowing and haze. Stays clear."
- Mirrors: "Small, exposed, always chipped. Cheap to protect."
- Doors: "Door edges and handles collect swirls. Film keeps them smooth."
- Roof: "Sun and bird drops fade paint. Coating makes them wipe off."
- Rear: "Bumper-lip and trunk edge scratches from loading. Covered."
Specs shown as placeholders: [THICKNESS], [GSM], [WARRANTY YEARS], [FINISH], [SELF-HEALING YES/NO]. I fill the real values.

**S3 Application scene.** Film is applied across the car as I scroll (wipe from rear to front). Process steps along the side: Decontaminate, Correct, Coat, Film, Reveal.

**S4 BEFORE / AFTER WITH CURSOR (required).** A split-view car panel. Move the cursor (or drag on touch) and a vertical line moves with it. Left of the line = dull, swirled, chipped paint. Right = gloss with film. Small labels: BEFORE / AFTER. Must work with keyboard arrows and touch. Also a lens version on materials (ring follows the cursor showing the film).

**S5 Materials cards.** 4 cards: Clear gloss PPF, Satin PPF, Colour PPF, Ceramic top coat. Hover changes the car finish. Cursor-lens on a scratched panel.

**S6 Two cars (if time).** Car 1: dark paint with PPF. Car 2: light paint with ceramic. Optional for v1.

**S7 Studio view (below the main scroll).** One car pinned. Bottom option bar: Bare paint / Ceramic / PPF / Colour wrap (and more technologies later). Each option changes the finish with a wipe. Car is NOT a flat spin: it turns like a 3D object, with parts separating and re-assembling between finishes. Drag rotates any time.

**S8 Packages and Booking.** 3 package cards (Gloss Care, Ceramic 9H recommended, PPF Shield). "Book your inspection" form, Call, WhatsApp, and an estimate-pricing request.

**S9 Map.** Scroll: Earth view zooms in and lands on the studio. Click the pin opens Google Maps with the location.

## 3. Section map (design canvas boards)

01 Hero, 02 Process, 03 PPF scene, 04 Protection zones, 05 Materials + lens, 06 Packages, 07 Booking, 08 Studio view, Mobile.
NOT yet in canvas, to add: S0 preloader, S1 showroom opening, S2 parts breakdown as the landing page, S4 before/after slider as its own board, S9 earth-zoom map, car 2.

## 4. Performance and quality rules
- Frame sequences: desktop 16:9 WebP, mobile 9:16 WebP. Budget: desktop <= 10 MB, mobile <= 6 MB total. Lazy load chunks, poster first.
- prefers-reduced-motion: show the end frame, no scrub.
- Preloader must not block more than ~2.5 s on a normal connection.
- No code comments. Design tokens only, no inline colors. 15-line report after each phase with a screenshot.
- Banned: purple gradients, generic glass cards, bounce easing, stock fonts (Inter/Roboto), emoji icons.

## 5. Assets I must generate (Part A of PROMPTS.md, final names)
1. `showroom_push_start.png` and `showroom_push_end.png` (outside glass showroom, then full car) -> video -> frames
2. `car_assembled.png`, `car_exploded.png` (same car, same angle, parts separated) -> video -> frames
3. `process_01..05.png` (one per beat)
4. `before.png` and `after.png` (same panel, same crop, dull vs gloss) for the slider
5. `studio_bare / ceramic / ppf / wrap` turntables (36-72 frames each, same car, same camera)
6. Earth to store map: not an asset, code only
7. Wheel image for preloader (`wheel.png`, transparent bg)

Consistency rule: always give the AI the same reference car image, and fix camera angle/height.

## 6. Step plan (who does what)

| Step | Claude Code does | I do | Done when |
|---|---|---|---|
| 0 | Update CLAUDE/DESIGN/BRIEF/PROMPTS from this handoff | Put this file in the project root | Kit matches this file |
| 1 | Scaffold, tokens, fonts, Lenis+GSAP, layout, nav, footer | Start generating assets (items 1-4) | `npm run dev` shows empty sections in the right order |
| 2 | Preloader (code fire + wheel expand) + S1 showroom scrub | Give `showroom_*` frames | Opening scrolls smoothly, 60fps |
| 3 | S2 parts breakdown + S3 application | Give exploded frames, real spec values | Each part opens with text and specs |
| 4 | S4 before/after slider + S5 materials + lens | Give before/after images | Slider works on mouse, touch, keyboard |
| 5 | S7 studio finish switcher | Give 4 turntable sets | Drag + option wipe works |
| 6 | Packages, booking, map | Real address, phone, WhatsApp, prices | Form + map click works |
| 7 | Mobile pass, perf budget, reduced-motion, audit, deploy | Review on my phone | Lighthouse perf >= 85 mobile, deployed on Vercel |

## 7. Defaults I assumed (change if wrong)
- Brand NOIR&GLOSS; code-made fire; frames not real 3D; Mapbox placeholder; car 2 only if time remains.

## 8. Later (not this week)
Clothing store site (door-open scroll), garage/IELTS-tuition site, real Three.js GLB version of the studio, RecoverAI and CodeSage improvements, DSA/system-design study (5 hours/day).

## 9. Updates the kit needs
- BRIEF.md: replace old hero with S0 + S1 + S2 as the landing flow; add S4 slider, S9 map, car 2 optional.
- DESIGN.md: add preloader fire gradient, slider spec, parts-breakdown spec box style, map style.
- PROMPTS.md: add showroom push, exploded car, before/after pair, studio turntable sets, wheel.png prompts.
