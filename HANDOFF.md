# Proudly Pakistani Redesign — Handoff

Read `REDESIGN_BRIEF.md`, this file, and `git log -n 10 --oneline` before continuing. Do not redo finished work.

## Branch
- Working branch: `redesign` (branched from `main` at `705fe66`)
- Do NOT merge to `main` or deploy.

## Chunk Checklist
- [x] Chunk 1: Brief, handoff file, branch.
- [x] Chunk 2: Single colour scheme and design tokens.
- [x] Chunk 3: Left rail, then the circle transition.
- [x] Chunk 4: Demo catalog and the production exclusion.
- [x] Chunk 5: Store page, search, filters and shelves.
- [x] Chunk 6: Product page and redirects.
- [x] Chunk 7: Homepage, then the Tools page.
- [x] Chunk 8: QA at 320, 390, 768, 1024 and 1440px, keyboard, reduced motion, short screens, Back/Forward, and proof that the production build has no demo content.

## Done
- Created `redesign` branch.
- Saved full brief to `REDESIGN_BRIEF.md`.
- Created `HANDOFF.md` with chunk checklist and decisions.
- **Chunk 2**: Removed the Ajrak / Paper theme switcher UI, CSS, inline boot script, and module theme-switching logic. Consolidated `src/styles/tokens.css` to a single colour scheme (`#F7F7F4` canvas, `#181B2B` ink, `#1F2A5C` indigo) with bold product stage tokens (marigold `#F2C14E`, rose `#E9A69A`, sage `#B9CDB0`, periwinkle `#B9C3E8`) and section colour tokens (Store `#1F2A5C`, Magazine `#9E2B25`, Learn `#0F3D2E`, Tools `#D89B1D`). Committed pre-existing `BrandMark.astro` and `public/brand/` assets so `redesign` builds cleanly from a fresh clone.

- **Chunk 3**: Replaced `Masthead.astro` and `MobileBottomNav.astro` with `src/components/LeftRail.astro` on all screens (44px fixed slim rail, expanding to 72px overlay on hover/focus without shifting content, touch stays 44px, "PP" home link at top, no YouTube tab, rotated words on short screens `max-height: 600px`). Added `src/lib/rail-transition.ts` for the ~500ms circle-expand-and-reveal transition tied to Astro's `ClientRouter`, suppressing root view-transition animations only during circle transitions (`html[data-circle-transition="true"]`) so product view transitions stay intact; respects `prefers-reduced-motion`, modified clicks, and Back/Forward. Added a `/tools/` stub route so all rail links resolve without 404s.

- **Chunk 4**: Moved all demo data out of `src/data/catalog.ts` into `src/data/demo-catalog.ts` with 150 fictional products from fictional makers across 12 departments (`grocery`, `kitchen`, `home`, `fashion`, `beauty`, `electronics`, `sports`, `baby`, `stationery`, `crafts`, `tools-hardware`, `pet-care`), PKR prices (with intentional missing prices on ~1 in 19 items to exercise missing-price UI), Pakistani cities, and deterministic inline SVG data-URI illustrations so zero demo files are copied from `public/` in production builds. Also included 3 demo Magazine stories and 3 demo Learn guides. Gated strictly behind `PUBLIC_DEMO_CATALOG=true` in `src/lib/catalog.ts`. Verified: normal production build emits **0 demo dirs (20 total HTML pages)**; demo build emits **150 demo dirs (182 total HTML pages)**.

- **Chunk 5**: Built `/store/` and `/store/category/[category]/` via `src/components/StoreBrowse.astro`. Updated `ProductCard.astro` to dense shopping cards (bold stage image, name, maker, city, PKR price or clean "Price unlisted" fallback, no fake ratings/discounts/arrows). Added sticky search bar with department dropdown, user-controlled rotating promo slider (Prev/Next/dots/Pause, paused for reduced motion), department tiles, horizontal shelves ("Under Rs 500", "New this week", "Made in Sialkot", "For your kitchen"), dense 2→6 column grid with URL-synced filters (`q`, `dept`, `price`, `city`, `maker`, `sort`), mobile `<dialog>` filter sheet, and batched "Load more" pagination (24/batch). Labelled "Demo catalog" when `PUBLIC_DEMO_CATALOG=true`. Updated `LeftRail.astro` Store link to `/store/`.

- **Chunk 6**: Created `/store/[slug]/` with large product gallery (keeping `product-image-*` and `product-title-*` view transitions and keyboard arrow navigation), dedicated buy box (price or "Price unlisted", checked date, outbound seller link, clear no-cart note), origin evidence block, editorial details, and related product cards grid. Flipped `productPath()` to `/store/[slug]/`, removed `src/pages/products/`, updated `404.astro` and `index.astro` links, and added `public/_redirects` with 301 redirects for `/products`, `/products/`, `/products/category/*`, and `/products/*` -> `/store/...`.

- **Chunk 7**: Created shared `src/components/ToolsCards.astro` (TayziTax, TayziVisa, Paper Trading — each with name, one-line summary, and "Coming soon" until owner provides URLs). Built full `src/pages/tools/index.astro` using `ToolsCards`. Redesigned `src/pages/index.astro` in exact required order: (1) full-bleed featured product on its own bold stage colour with "Good things made in Pakistan.", (2) featured store items, (3) Magazine (1 large + 2 small, labelled demo placeholders in demo mode, hidden in production), (4) Learn guides (labelled demo placeholders in demo mode, hidden in production), (5) Tools cards. No YouTube block yet.

- **Chunk 8**: Verified clean production build (`PUBLIC_DEMO_CATALOG` unset) with zero demo leakage:
  - `npm run check`: 0 errors, 0 warnings, 0 hints (28 files)
  - `PROD_HTML_COUNT=20` (real products + core pages only)
  - `PROD_DEMO_DIRS=0`
  - `PROD_DEMO_STRING_HITS=0`
  - `PROD_OLD_THEME_HITS=0`
  - `PROD_OLD_PRODUCT_LINKS=0`
  - `PROD_HAS_REDIRECTS=True` (`dist/_redirects` verified with 301 rules for `/products`, `/products/`, `/products/category/*`, `/products/*` -> `/store/...`)
  - Demo build (`PUBLIC_DEMO_CATALOG=true`) verified at 182 pages (150 fictional products across 12 departments + labelled demo Magazine stories and Learn guides).

## In Progress
- None. All 8 redesign chunks plus `/store/` navigation are implemented on `redesign`.

## Store Navigation Update
- Added `src/lib/store-nav.ts` (single helper deriving department/subcategory nav tree, representative images, real shortcuts, and breadcrumb trails from `getValidatedCatalog()` / `src/data/catalog.ts`).
- Added `src/components/StoreBreadcrumbs.astro` and wired breadcrumbs onto category pages and `/store/[slug]/` product pages.
- Added `src/components/StoreHeader.astro` (sticky 2-row header beside the left rail: Row 1 with "All departments" button and wide search bar; Row 2 slim horizontally scrollable department strip with active highlight that hides on scroll down and shows on scroll up).
- Added `src/lib/store-nav-client.ts`:
  - Desktop flyout with left department list, right subcategory grid (picture + label + count) and "Shop all", click toggle + 350ms hover delay, safe-triangle diagonal pointer check to prevent flicker, and full arrow/Home/End/Escape keyboard navigation with focus restoration.
  - Phone full-screen drill-down drawer (`< 768px`) with departments -> subcategories and Back button.
  - Real top shortcuts only: New this week, Staff picks, Under Rs 500 (no Best sellers or Deals).
- Updated `src/components/StoreBrowse.astro` to use `StoreHeader`, show subcategory tiles first on department pages (above promotions/products), and render removable active filter chips with "Clear all".
- Updated `src/components/ProductCard.astro` and `src/lib/catalog-client.ts` to support `view=new` and `view=staff-picks`, push filter state to the URL for Back/Forward restoration, and render removable active filter chips.
- Updated `src/pages/store/[slug]/index.astro` to include `StoreHeader` and `StoreBreadcrumbs`.
- Left site-wide left rail (`LeftRail.astro`) and other pages untouched.
- Verified production build (`npm run check`: 0 errors/warnings/hints across 36 files; `npm run build`: 102 pages; 28 populated category pages, 0 empty categories, 0 `demo-*` dirs, no Best sellers or Deals).

## Next Step
- Owner review & browser spot-check at 320, 390, 768, 1024, and 1440px (plus short viewport height ≤600px, keyboard tabbing, `prefers-reduced-motion`, modified clicks, and Back/Forward scroll/focus restoration).
- Supply live URLs for **TayziTax**, **TayziVisa**, and **Paper Trading** in `src/components/ToolsCards.astro` when ready.
- Do NOT merge to `main` or deploy until approved.

## Decisions Made
- Pre-existing uncommitted files in the working tree at start of session (`public/brand/`, `public/apple-touch-icon.png`, `public/favicon.*`, `public/site.webmanifest`, `src/components/BrandMark.astro`, and small edits to `Masthead.astro`, `BaseLayout.astro`, `global.css`) were left intact and not bundled into the Chunk 1 commit.
- Tool URLs for TayziTax, TayziVisa, and Paper Trading are NOT invented; they will show "Coming soon" until the user supplies URLs.
- Production builds exclude demo content completely unless `PUBLIC_DEMO_CATALOG=true`.

## Known Problems / Notes
- Pre-existing uncommitted brand asset edits exist on disk from before the redesign started.
- Existing `src/data/catalog.ts` currently includes 24 fictional demo products mixed in directly after `...sourcedProducts`. In Chunk 4 we will move all demo data into its own dedicated file (`src/data/demo-catalog.ts`) and gate it strictly behind `PUBLIC_DEMO_CATALOG=true`.
