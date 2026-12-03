# BRIEF.md

## Goal
A showcase website for a car detailing studio (PPF, ceramic coating, wrap, paint correction). It proves premium detailing deserves a premium website and sells the builder's skill to local detailers. Primary action: book an inspection (WhatsApp / call). The site must be easy to re-brand: swap name, copy and assets.

## Working brand (placeholder)
NOIR&GLOSS Detail Studio. All business data lives in `content/site.ts`, marked PLACEHOLDER until the real values arrive.

## Audience
Owners of premium cars who care about paint, compare studios on Instagram, and decide on trust and proof.

## Concept
"Armor for your paint." The scroll is a camera: it walks from the street, through the glass, into the car, and shows what the film does to each part.

## Page flow (in this order)

### S0 Preloader (every visit)
A wheel (`wheel.png`) in the centre, fire particles streaming off one side as it spins (canvas, code-made, fire gradient only here). Mono loading % below. When the first assets are ready, the wheel scales up until it fills the screen and reveals S1. Max ~2.5 s on a normal connection. Reduced motion: no spin, no fire, quick fade.

### S1 Showroom opening (pinned, frame scrub)
A full glass showroom at night, seen from outside, cars parked inside. Scroll pushes the camera through the glass to one car until it fills the screen. Headline: "ARMOR FOR YOUR PAINT." Supporting line: "PPF, ceramic coating and paint correction, done in a controlled studio." The last frame of S1 is the same image as the first frame of S2, so the handoff is seamless.

### S2 Parts breakdown (pinned, main experience)
Seven parts, one after another: hood, bumper, headlights, mirrors, doors, roof, rear.
For each part:
- 0-40% of its scroll: clip plays forward, the part lifts off and the camera pushes toward it
- 40-70%: hold. Left: spec box (mono). Right: part name + 1-2 lines of copy
- 70-100%: the same clip plays in reverse, the part snaps back
Finale: all parts separate at once (exploded view), then snap back together. Line: "Every panel, covered."
Progress rail shows 7 dots with part names.

Copy (what hits it, what the film does, one result):
- Hood: "Takes stone chips at speed. The film takes the hit, your paint stays untouched."
- Bumper: "First thing to scrape. Self-healing film closes light scratches by itself."
- Headlights: "Stops yellowing and haze. Stays clear."
- Mirrors: "Small, exposed, always chipped. Cheap to protect."
- Doors: "Door edges and handles collect swirls. Film keeps them smooth."
- Roof: "Sun and bird drops fade paint. Coating makes them wipe off."
- Rear: "Bumper lip and engine-cover edges take grit and scratches. Covered."

Spec box fields (placeholders, user fills): THICKNESS [THICKNESS], GSM [GSM], WARRANTY [WARRANTY YEARS], FINISH [FINISH], SELF-HEALING [YES/NO].

### S3 Application (pinned, frame scrub)
Film is laid over the car from rear to front as you scroll. Five steps on the side, active step follows progress: Decontaminate, Correct, Coat, Film, Reveal. Each step: one line of what is done. Optional small macro still per step (`process_01..05`).

### S4 Before / after (required)
One panel close-up, split by a vertical line that follows the cursor (drag on touch). Left = dull, swirled, chipped. Right = gloss with film. Labels BEFORE / AFTER. Keyboard: the divider is a focusable slider, arrows move it 5%, Home/End jump. ARIA: role="slider" with value text.

### S5 Materials
Four cards: Clear gloss PPF, Satin PPF, Colour PPF, Ceramic top coat. Hover/focus/tap a card and the car image above switches finish (reuses the S7 front frames). One card also holds the lens: a ring follows the cursor over a scratched panel (`before.png`) and shows the filmed panel (`after.png`) inside the ring. Layout is asymmetric, not four equal boxes.

### S6 Second car (only if time remains)
Car 2: light paint with ceramic, short scene after S5. Skipped in v1 unless Steps 1-7 finish early.

### S7 Studio view
One car pinned in a dark studio. Bottom option bar: Bare paint / Ceramic / PPF / Colour wrap (more later). Drag rotates the car any time (frame index follows drag). Scroll also steps through the finishes in order, and the bar is clickable.
Switching finish: car scrubs back to the front pose, a vertical wipe reveals the new finish, then rotation continues. All four finishes share the same front frame, so the wipe lines up.
v2 (not now): parts separate and re-assemble between finishes.

### S8 Packages and booking
Three packages: Gloss Care, Ceramic 9H (recommended, visually larger), PPF Shield. Asymmetric layout. Each lists what is included. Price and warranty: PLACEHOLDER.
Then "Book your inspection":
- Form: name, phone, car model, car size (hatch / sedan / SUV), service, preferred date, notes. Submit opens WhatsApp with a prefilled message
- "Get an estimate" mode on the same form: service + car size, opens WhatsApp asking for a price
- Call button (tel link) and WhatsApp button
Optional (priority B): short FAQ (6 questions) and a number row (cars finished, years, rating) marked PLACEHOLDER.

### S9 Location (simple for now)
Address, hours and an "Open in Google Maps" link. The earth-zoom map is moved to Later; the user will decide the address method afterwards.

### Footer
Brand, links, social, legal line.

### Mobile
Sticky bottom bar after S1: Call / WhatsApp / Book. S1 uses its own 9:16 frames. S2, S3, S7 use the 16:9 frames in the top part of the screen with the spec box / steps / option bar below (designed layout, not a squeezed desktop).

## Out of scope for v1
Real-time 3D, physics, payments, admin, database, auth, earth-zoom map, S6 unless time, parts separation in S7.

## Definition of done
Live on Vercel, smooth on a mid-range phone, booking and estimate open WhatsApp correctly, Lighthouse mobile perf 85+, a11y 95+, SEO 95+, the 8-item checklist in CLAUDE.md passes.
