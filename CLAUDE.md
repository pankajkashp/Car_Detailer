# CLAUDE.md

## Project
NOIR&GLOSS: cinematic scroll website for a car detailing studio (PPF, ceramic, wrap, paint correction). Built in Steps 0-7 (see PLAN.md). Read BRIEF.md, DESIGN.md and PLAN.md before every step. HANDOFF.md is the source of the decisions; if a kit file and HANDOFF.md disagree, ask.

## Stack
- Next.js App Router, TypeScript, Tailwind CSS
- GSAP + ScrollTrigger, Lenis smooth scroll (synced with ScrollTrigger)
- Canvas frame-sequence scrubbing for S1, S2, S3, S7
- No Three.js / R3F in v1
- ffmpeg is not installed on this Mac: use the `ffmpeg-static` npm package in the frame script
- Deploy: Vercel

## Setup note
The project root already holds the kit files and `raw/`. `create-next-app` refuses non-empty folders, so scaffold into a temp folder and move the files in, keeping the kit files and `raw/` untouched.

## Hard rules
- No comments in code
- Minimal diffs. Never rewrite a whole file unless asked
- Colors, fonts, spacing only from DESIGN.md tokens. No hex in components
- The fire gradient is allowed only inside the preloader
- No real car brand names, logos or badges in copy or assets
- Placeholder business data must be marked clearly, never invented as fact (prices, warranty years, specs, review counts)
- Respect prefers-reduced-motion everywhere
- Every interactive element works with keyboard and touch
- Banned list in DESIGN.md applies

## Asset pipeline
- User drops images and videos in `raw/<section>/` with the exact names from PROMPTS.md
- `npm run frames` converts every mp4 in `raw/` to WebP sequences in `public/frames/<scene>/desktop|mobile/` with a `manifest.json` (count, width, height, poster)
- Missing assets: render a graphite placeholder with the expected file name in mono, never crash
- `raw/` is not deployed

## Acceptance checklist (every step is judged on this)
1. Point of view: dark-luxury, cinematic, one committed direction
2. Typography does work: Syne + Manrope + Mono, scale carries hierarchy
3. Restrained color: the 6 tokens only, signal once per screen
4. Hierarchy breathes: one clear primary per screen, generous whitespace
5. Imagery with intent: only the generated assets, one car, one art direction
6. Motion whispers: hand-crafted scroll, no fade-up slop, no bounce
7. Mobile designed, not shrunk: separate layouts, sticky CTA bar
8. Invisible quality: LCP under 2s, WCAG AA, keyboard nav, semantic HTML, real meta + OG image

## Design skills
`frontend-design` and `ui-ux-pro-max` are installed. Use them for review and UX checks. The locked look in DESIGN.md wins over any skill suggestion.

## Workflow
- One step at a time. Stop at the end of the step
- Run lint and build before reporting
- Take a screenshot in the browser (desktop and 390px mobile) before reporting
- Report, max 15 lines: files changed, what to test in the browser, checklist items touched, assets still missing, known gaps

## Structure
- app/ pages and layout
- components/sections (one file per S0-S9), components/motion (FrameSequence, Pin, Preloader), components/ui
- lib/ tokens, frames loader, whatsapp + tel helpers
- content/site.ts all copy, specs and business data
- scripts/frames.mjs video to WebP frames
- raw/ source assets (not deployed), public/frames/ generated frames
