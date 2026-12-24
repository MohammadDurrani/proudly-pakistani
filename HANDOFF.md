# Proudly Pakistani Redesign — Handoff

Read `REDESIGN_BRIEF.md`, this file, and `git log -n 10 --oneline` before continuing. Do not redo finished work.

## Branch
- Working branch: `redesign` (branched from `main` at `705fe66`)
- Do NOT merge to `main` or deploy.

## Chunk Checklist
- [x] Chunk 1: Brief, handoff file, branch.
- [ ] Chunk 2: Single colour scheme and design tokens.
- [ ] Chunk 3: Left rail, then the circle transition.
- [ ] Chunk 4: Demo catalog and the production exclusion.
- [ ] Chunk 5: Store page, search, filters and shelves.
- [ ] Chunk 6: Product page and redirects.
- [ ] Chunk 7: Homepage, then the Tools page.
- [ ] Chunk 8: QA at 320, 390, 768, 1024 and 1440px, keyboard, reduced motion, short screens, Back/Forward, and proof that the production build has no demo content.

## Done
- Created `redesign` branch.
- Saved full brief to `REDESIGN_BRIEF.md`.
- Created `HANDOFF.md` with chunk checklist and decisions.

## In Progress
- None (ready to start Chunk 2).

## Next Step
- Chunk 2: Remove the Ajrak / Paper theme switcher and its inline/module script; consolidate `src/styles/tokens.css` to the single colour scheme with bold stage tokens (`#F2C14E`, `#E9A69A`, `#B9CDB0`, `#B9C3E8`); update `src/components/Masthead.astro`, `src/layouts/BaseLayout.astro`, and `src/styles/global.css`. Run `npm run check` and `npm run build`, update `HANDOFF.md`, commit and push.

## Decisions Made
- Pre-existing uncommitted files in the working tree at start of session (`public/brand/`, `public/apple-touch-icon.png`, `public/favicon.*`, `public/site.webmanifest`, `src/components/BrandMark.astro`, and small edits to `Masthead.astro`, `BaseLayout.astro`, `global.css`) were left intact and not bundled into the Chunk 1 commit.
- Tool URLs for TayziTax, TayziVisa, and Paper Trading are NOT invented; they will show "Coming soon" until the user supplies URLs.
- Production builds exclude demo content completely unless `PUBLIC_DEMO_CATALOG=true`.

## Known Problems / Notes
- Pre-existing uncommitted brand asset edits exist on disk from before the redesign started.
- Existing `src/data/catalog.ts` currently includes 24 fictional demo products mixed in directly after `...sourcedProducts`. In Chunk 4 we will move all demo data into its own dedicated file (`src/data/demo-catalog.ts`) and gate it strictly behind `PUBLIC_DEMO_CATALOG=true`.
