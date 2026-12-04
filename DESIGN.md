# DESIGN.md

## Direction
Dark-luxury workshop. Black studio, one red rim-light, clinical precision. Feels like a film title sequence, not a template. Concept line: "Armor for your paint." Spend the boldness on the scroll scenes (S1, S2); keep everything around them quiet.

## Color (locked)
- ink `#07080A` page background
- graphite `#121418` surfaces, panels, spec box
- line `#262A31` hairlines, borders
- bone `#EDEAE4` primary text
- steel `#8B919A` secondary text, labels
- signal `#F0443A` single accent: primary CTA, active state, key numbers

Rules:
- signal on at most one element per screen
- text on a signal button is ink, never bone
- body text bone on ink must pass WCAG AA; steel only for 14px+ labels, check contrast
- fire gradient `#F0443A` to `#FF9A3C` exists only inside the S0 preloader canvas. Nowhere else

## Typography
- Display: Syne 700 / 800, uppercase, tracking -0.02em, line height 0.95
- Body: Manrope 400 / 500 / 600, line height 1.6, max 65ch
- Labels, specs, numbers: JetBrains Mono 400 / 500, uppercase, tracking 0.14em
- Scale (clamp): h1 clamp(3rem, 9vw, 8.5rem); h2 clamp(1.75rem, 5vw, 4.5rem); h2s clamp(2rem, 3.6vw, 3.5rem) for S2 part names beside the car; h3 clamp(1.25rem, 2vw, 1.75rem); body 1rem-1.125rem; label 0.75rem
- next/font, display swap, latin subset

## Spacing and shape
- 8px base. Section padding 120px desktop, 72px mobile
- Radius 2px max. Hairline 1px borders in line
- Film grain overlay on S1 only, opacity under 6%

## Layout
- 12-column grid, max width 1440, generous side margins
- Section pattern: mono label with index only where content is a sequence (S2 parts, S3 steps); headline, one supporting line, then content
- Asymmetric layouts. No rows of identical equal cards

## Motion
- Easing: power3.out entrances, power2.inOut scrubs, none for frame scrubs. No bounce, no elastic
- Pinned scenes: ScrollTrigger scrub 0.6
- Text entrances: line mask reveal (translateY 100% to 0), 0.9s, stagger 0.08. Only on S1 headline, S2 part text, section headlines. Not on every block
- Hover: 0.3s, one property (color or underline draw)
- Custom cursor on desktop only, hidden on touch
- Reduced motion: no scrub, show end frame of each scene, instant transitions, no preloader fire

## Component specs

### Preloader (S0)
- Full screen ink. Wheel image centred, 240px desktop / 168px mobile. Enters with a scale-in and spins up
- Fire: canvas particles around the whole rim, thrown off with the spin and rising, fire gradient, additive blend, ~240 particles desktop, ~120 mobile. Ignites gradually
- Mono % under the wheel in bone
- Exit: wheel scales up (power3.in, 0.8s) until it covers the viewport, then the page is revealed through it (clip-path circle)
- Hard cap: exits by 2.5s even if frames are still loading (poster frame shown)

### Spec box (S2)
- Desktop: clear-film panel over the car (bone 4% fill, backdrop blur, bone 15% hairline, a light sheen line on top and one light sweep when it enters). It reads as a layer of film, the only glass surface on the site. Bottom-left, above the rail. Mobile: graphite panel
- 1px border, 2px radius, 280px wide desktop, full width mobile
- Header row: part index "03 / 07" in steel mono, part name in bone mono
- Rows: label left (steel mono 0.75rem), value right (bone mono 0.875rem), 1px line divider between rows
- Placeholder values shown in steel inside square brackets until filled
- Enters with a mask reveal when the part reaches its hold, exits on reverse

### Before / after slider (S4)
- Panel 16:9 desktop, 4:5 mobile (object-fit cover, same crop for both images)
- Divider: 1px bone line, 40px round handle (graphite fill, line border, two mono arrows)
- Labels BEFORE (top left) / AFTER (top right), steel mono
- Focus ring: 2px signal outline on the handle
- Follows cursor on desktop hover, drag on touch, arrows on keyboard

### Lens (S5)
- 160px circle, 1px bone ring, shows `after.png` clipped to the ring over `before.png`
- Follows the cursor with a light lerp (0.15). Touch: drag. Hidden when reduced motion, static split shown instead

### Studio (S7)
- Not pinned. A 16:9 stage opens on a wide shot of two cars: Gloss (left) and Matte (right). Small hint on top: "Move your cursor to a car" / "Tap a car to step closer"
- Cursor over a car plays only that car's clip, the camera walks up to it. Leaving or moving to the other car walks back to the wide shot first, then to the other car
- On arrival a card enters bottom-left: index, finish name (h2s), one line, clear-film spec box with one light sweep. Mobile: the card text sits under the stage
- Gloss / Matte buttons under the stage do the same for touch and keyboard, active one in bone with a signal underline. 48px tap targets
- Reduced motion: cuts straight to the car, no walk

### Location block (S9 for now)
- Address, hours in mono, "Open in Google Maps" text link. No embedded map in v1

## Mobile rules
- Separate layouts, not compressed desktop
- S1 uses 9:16 frames. S2 / S3 / S7: 16:9 frames in the top of the viewport, panels below
- Sticky bottom bar (Call / WhatsApp / Book) after S1, thumb reachable
- Tap targets 48px min. No custom cursor, no hover-only info

## Performance budget
- LCP under 2s on a mid phone; S1 poster preloaded
- Frame sequences WebP, lazy-loaded in chunks, poster first
- Main scroll (S1-S5): under 10 MB desktop, under 6 MB mobile
- S7 studio: loaded only when the user is near it, under 4 MB
- Lighthouse mobile: performance 85+, accessibility 95+, SEO 95+

## Banned
Purple/blue gradients, generic glassmorphism cards, bounce easing, Inter/Roboto/Arial, emoji icons, Unsplash stock, lorem ipsum, AOS-style fade-up on everything, real car brands or logos.
