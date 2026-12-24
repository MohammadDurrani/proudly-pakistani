# Proudly Pakistani redesign

You are redesigning the existing Astro site in `MohammadDurrani/proudly-pakistani` (static build, Cloudflare, live at proudlypakistani.com). Read the repo and README before changing anything. Keep what works: the catalog data model, build validation, search and filters, scroll and focus restoration, and the product image view transitions.

## The ambition
A store that one day stands beside Amazon, Walmart and noon: everything you want, made in Pakistan, local prices, international quality, so Pakistan becomes the bar for the rest of the world, inshallah. Design the full-scale version now. It should feel like a bold, sexy app, not a restrained brochure.

## Rules for working (my credits may run out)
Another agent must be able to continue from the repo alone.

1. Work on a branch called `redesign`. Do not merge to `main` or deploy.
2. First, save this whole brief as `REDESIGN_BRIEF.md` and create `HANDOFF.md` with the chunk checklist. Commit and push.
3. Do one chunk at a time, in order. Each must leave the site working, with `npm run check` and `npm run build` passing.
4. After each chunk, update `HANDOFF.md` (done, in progress, next step, decisions made, known problems), then commit and push.
5. Within a long chunk, commit and push small working steps, keeping `HANDOFF.md` current.
6. If resuming, read `REDESIGN_BRIEF.md`, `HANDOFF.md` and `git log` first. Do not redo finished work.

## Demo content
I need to see a full store. Generate about 150 fictional products from fictional makers across at least 10 departments (grocery, kitchen, home, fashion, beauty, electronics, sports, baby, stationery, crafts and more), with PKR prices and Pakistani cities.

- Show them only when `PUBLIC_DEMO_CATALOG=true`. A normal production build must contain real products only, with no demo pages.
- Keep demo data in its own file and label the preview "Demo catalog".
- Never attach invented prices, claims or ratings to real brands.
- Use generated or local SVG art on coloured stages. Do not hotlink images or copy any retailer's images, logos or layout pixel for pixel.

## Design system
- One colour scheme. Remove the Ajrak / Paper switcher and its script.
- Base: ink `#181B2B`, canvas `#F7F7F4`, indigo `#1F2A5C`.
- Bold product stages: marigold `#F2C14E`, rose `#E9A69A`, sage `#B9CDB0`, periwinkle `#B9C3E8`.
- Keep Bricolage Grotesque for display and Instrument Sans for text.
- One big moment per screen. Dense and scannable where people shop. No fade-in on every section, no decorative arrows.

## Navigation: left rail
Replace the top nav and mobile bottom tabs with a slim left rail on all screens.

- Store, Magazine, Learn and Tools spelled out in upright stacked letters, each on its own colour: Store indigo `#1F2A5C`, Magazine madder `#9E2B25`, Learn green `#0F3D2E`, Tools mustard `#D89B1D` (dark text on mustard).
- About 44px wide, expanding to about 72px on hover or keyboard focus, overlaying content so nothing shifts.
- On touch screens it stays at 44px and one tap navigates.
- A small "PP" at the top links home. No YouTube tab.
- On short screens, switch to rotated words so all four fit.

Clicking a section grows a circle of its colour from the click point until it covers the page, swaps the page, then reveals it (about 500ms total). It must work with Astro's client router and not break product transitions. With reduced motion, navigate instantly. Modified clicks (new tab) and Back behave normally.

## Store (`/store/`)
Borrow patterns, not looks, from the big retailers.

- Large sticky search across the top, with department browsing beside it.
- A rotating but user-controlled promo area for collections.
- Department tiles, then horizontal shelves: "Under Rs 500", "New this week", "Made in Sialkot", "For your kitchen".
- A dense grid (2 columns on phones, 5 or 6 on wide screens) with filters for department, price, city and maker, plus sorting. Filters open as a sheet on phones and live in the URL.
- Cards show image, name, maker, city and price. Handle a missing price cleanly.
- Product page: large gallery, a buy box with price, date checked and outbound seller link, origin evidence, details and related products.
- Load results in batches so hundreds of products stay fast.

There is no checkout yet. No cart, fake ratings, fake reviews, fake discounts or countdown timers.

Move `/products/` to `/store/` and add redirects for every old URL in `public/_redirects`.

## Homepage
In this order:
1. Full-bleed featured product on its own colour, with "Good things made in Pakistan."
2. Featured store items.
3. Featured magazine stories (one large, two small).
4. Featured tutorials and guides.
5. Tools as cards: TayziTax, TayziVisa and Paper Trading, each with its name and one line on what it does.

Magazine and Learn may use labelled placeholders in demo mode. In production, hide empty blocks. Do not invent tool URLs: ask me, and show "Coming soon" until then. Add a `/tools/` page using the same cards.

YouTube comes later as one featured video inside the homepage or Magazine. Do not build it yet.

## Chunks
1. Brief, handoff file, branch.
2. Single colour scheme and design tokens.
3. Left rail, then the circle transition.
4. Demo catalog and the production exclusion.
5. Store page, search, filters and shelves.
6. Product page and redirects.
7. Homepage, then the Tools page.
8. QA at 320, 390, 768, 1024 and 1440px: keyboard, reduced motion, short screens, Back/Forward, and proof that the production build has no demo content.

After each chunk, tell me what changed and how to preview it.
