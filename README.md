# ProudlyPakistani

A curated, mobile-first product discovery directory for goods made in Pakistan, paired with upcoming **Learn** guides and **Magazine** editorial coverage. Built as a static Astro site for Cloudflare Pages (`dist/`).

## Local Commands

```bash
npm install
npm run dev      # Start local Astro dev server (http://localhost:4321)
npm run check    # Run Astro & TypeScript diagnostics
npm run build    # Validate catalog and output static site to dist/
npm run preview  # Preview the built dist/ output locally
```

## Where Catalog Data and Images Live

- **Departments and categories**: `src/data/catalog.ts`
- **Published products and homepage picks**: `src/data/sourced-products.ts`
- **Product images**: `public/product-images/` (referenced in `catalog.ts` as `/product-images/<filename>`)

## Routine Publishing Workflow

Edit `src/data/sourced-products.ts`, add product photos in `public/product-images/`, preview with `npm run dev`, and build with `npm run build`.

### 1. Adding a Product

1. Copy a matching record into the `sourcedProducts` array and set `isDemo: false`.
2. Choose a unique, stable `slug` (for example, `multan-clay-water-jug`). Keep `slug` unchanged if you later edit `name`.
3. Set `categoryId` to the most specific applicable category in `src/data/catalog.ts` and record the pack size or size range in `size`.
4. Add `images` pointing to local files inside `public/product-images/`:
   - Use `fit: 'cover'` for full-bleed studio photographs.
   - Use `fit: 'contain'` when packaging labels or silhouettes need ~12% breathing room.
   - Omit `images` to automatically display the category's two-tone fallback illustration.
5. Add `price: { amountPkr: 2450, checkedDate: '2026-12-10' }` when you have a checked price for the exact listing.
6. Run `npm run check` and `npm run build`. The new product appears in `/products/`, in its category, and at `/products/[slug]/`. Search matches the product name, maker, size, category and department.

To feature a product, add its slug to `featuredProductSlugs` in the order you want it displayed. The first slug is the lead feature. Products in the catalog appear on the homepage only when listed here.

### 2. Adding a Category

1. Add a new object to `categories` in `src/data/catalog.ts`:
   ```ts
   {
     id: 'leather-goods',
     label: 'Leather Goods',
     parentId: 'clothing-accessories',
     fallbackIllustration: 'clothing-accessories', // optional
   }
   ```
2. Keep `id` unique and never use `'all'` (reserved for the UI filter).
3. Omit `parentId` for a top-level department. Once a published product uses the category, its browse page appears at `/products/category/[id]/` and its department is added to navigation.

### 3. Checking Sources (Origin & Comparisons)

- **Made in Pakistan**: Do not assume local manufacture from a Pakistani brand name alone. Add `originEvidence` (`statement`, `sourceUrl`, `checkedDate`) only after confirming the specific product is manufactured or assembled in Pakistan.
- **Comparisons**: Keep `verdict` independent editorial copy. When naming an imported alternative in `comparison.text` on a real product, provide `comparison.sourceUrl`.
- **Purchase links**: Include `buyUrl` only for verified, genuine merchant or maker destinations.

### 4. Existing Sample Pages

Fictional entries marked `isDemo: true` are available at their existing direct URLs and carry a `Fictional product` label. The homepage and catalog use published products.

### 5. Build-Time Validation

`src/lib/catalog.ts` validates `src/data/catalog.ts` during `npm run build` and throws actionable errors if:

- Two products share the same `slug`
- Two categories share the same `id`
- A category uses the reserved id `'all'`
- A product references an undefined `categoryId`
- A subcategory references a missing department or another subcategory
- A homepage pick is repeated or references a missing or fictional product

## Deployment (Cloudflare Pages)

- **Build command**: `npm run build`
- **Build output directory**: `dist`
- No database, environment secrets, or SSR adapter required.
