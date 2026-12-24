# Proudly Pakistani Redesign — Handoff

Read `REDESIGN_BRIEF.md`, this file, and `git log -n 10 --oneline` before continuing. Do not redo finished work.

## Branch
- Working branch: `redesign` (branched from `main` at `705fe66`)
- Do NOT merge to `main` or deploy.

## Chunk Checklist
- [x] Chunk 1: Brief, handoff file, branch.
- [x] Chunk 2: Single colour scheme and design tokens.
- [x] Chunk 3: Left rail, then the circle transition.
- [ ] Chunk 4: Demo catalog and the production exclusion.
- [ ] Chunk 5: Store page, search, filters and shelves.
- [ ] Chunk 6: Product page and redirects.
- [ ] Chunk 7: Homepage, then the Tools page.
- [ ] Chunk 8: QA at 320, 390, 768, 1024 and 1440px, keyboard, reduced motion, short screens, Back/Forward, and proof that the production build has no demo content.

## Done
- Created `redesign` branch.
- Saved full brief to `REDESIGN_BRIEF.md`.
- Created `HANDOFF.md` with chunk checklist and decisions.
- **Chunk 2**: Removed the Ajrak / Paper theme switcher UI, CSS, inline boot script, and module theme-switching logic. Consolidated `src/styles/tokens.css` to a single colour scheme (`#F7F7F4` canvas, `#181B2B` ink, `#1F2A5C` indigo) with bold product stage tokens (marigold `#F2C14E`, rose `#E9A69A`, sage `#B9CDB0`, periwinkle `#B9C3E8`) and section colour tokens (Store `#1F2A5C`, Magazine `#9E2B25`, Learn `#0F3D2E`, Tools `#D89B1D`). Committed pre-existing `BrandMark.astro` and `public/brand/` assets so `redesign` builds cleanly from a fresh clone.

- **Chunk 3**: Replaced `Masthead.astro` and `MobileBottomNav.astro` with `src/components/LeftRail.astro` on all screens (44px fixed slim rail, expanding to 72px overlay on hover/focus without shifting content, touch stays 44px, "PP" home link at top, no YouTube tab, rotated words on short screens `max-height: 600px`). Added `src/lib/rail-transition.ts` for the ~500ms circle-expand-and-reveal transition tied to Astro's `ClientRouter`, suppressing root view-transition animations only during circle transitions (`html[data-circle-transition="true"]`) so product view transitions stay intact; respects `prefers-reduced-motion`, modified clicks, and Back/Forward. Added a `/tools/` stub route so all rail links resolve without 404s.

## In Progress
- None (ready to start Chunk 4).

## Next Step
- Chunk 4: Create `src/data/demo-catalog.ts` with ~150 fictional products from fictional makers across 12 departments (grocery, kitchen, home, fashion, beauty, electronics, sports, baby, stationery, crafts, personal-care, outdoors), PKR prices and Pakistani cities, plus labelled placeholder Magazine stories and Learn guides for demo mode. Use local generated SVG art on bold coloured stages. Gate all demo content strictly behind `PUBLIC_DEMO_CATALOG=true` so production builds contain ONLY real products with zero demo pages.

## Decisions Made
- Pre-existing uncommitted files in the working tree at start of session (`public/brand/`, `public/apple-touch-icon.png`, `public/favicon.*`, `public/site.webmanifest`, `src/components/BrandMark.astro`, and small edits to `Masthead.astro`, `BaseLayout.astro`, `global.css`) were left intact and not bundled into the Chunk 1 commit.
- Tool URLs for TayziTax, TayziVisa, and Paper Trading are NOT invented; they will show "Coming soon" until the user supplies URLs.
- Production builds exclude demo content completely unless `PUBLIC_DEMO_CATALOG=true`.

## Known Problems / Notes
- Pre-existing uncommitted brand asset edits exist on disk from before the redesign started.
- Existing `src/data/catalog.ts` currently includes 24 fictional demo products mixed in directly after `...sourcedProducts`. In Chunk 4 we will move all demo data into its own dedicated file (`src/data/demo-catalog.ts`) and gate it strictly behind `PUBLIC_DEMO_CATALOG=true`.
