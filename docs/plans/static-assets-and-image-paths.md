# Plan — Static Assets & DB-Driven Image Paths

**Status:** Accepted  
**Repos:** UI, mock (DB + fixtures), BFF (pass-through)  
**Related:** `docs/ASSETS.md`, `docs/MODULE-CATALOG.md` M04–M05

---

## Objective

1. Organise `public/assets/` for seller product and category images.  
2. Store all commerce image **paths** in the database; UI resolves via BFF.  
3. Confirm **SSR stays in Next.js**; BFF remains JSON-only.

---

## Architecture decisions

### AD-1: Image paths from DB only

- Mock `catalogue.products.media` and `catalogue.categories.media` hold JSON arrays with `url`, `alt`, `primary`.  
- BFF returns paths unchanged in `/bff/v1` responses.  
- UI calls `resolveMediaUrl(url)` — no path construction in React components.

### AD-2: Seller-scoped asset tree

```text
/assets/sellerproductimages/{sellerId}/categories/{categorySlugPath}/...
/assets/sellerproductimages/{sellerId}/products/{productSlug}/...
```

Aligns folder layout with marketplace multi-seller model.

### AD-3: SSR boundary

- **Next.js Server Components** fetch BFF → render `<img>` / `next/image` in server HTML.  
- BFF does not render pages or embed images in HTML responses.

---

## Folder scaffold (local)

Demo seller: `sel_demo_001`

| Path | Purpose |
|------|---------|
| `sellerproductimages/sel_demo_001/categories/electronics/` | Top-level category assets |
| `sellerproductimages/sel_demo_001/categories/electronics/audio/` | Nested category assets |
| `sellerproductimages/sel_demo_001/products/wireless-headphones/` | PDP images for prod_001 |
| `sellerproductimages/sel_demo_001/products/usb-c-hub/` | PDP images for prod_002 |

Placeholder SVGs committed for local dev until real photography is added.

---

## Database changes (mock)

| Table | New columns |
|-------|-------------|
| `catalogue.categories` | `slug`, `seller_id`, `media` JSONB |
| `catalogue.products` | `seller_id` |

Seed data updated to new `/assets/sellerproductimages/...` paths.

---

## BFF impact

**None for foundation** — BFF passes `media` arrays from gateway as-is when catalogue slice is built.

---

## UI impact

- `src/lib/assets.ts` — `resolveMediaUrl()`  
- `docs/ASSETS.md` — conventions  
- PDP/category pages (M04–M05) use BFF `media.url` + `resolveMediaUrl()`

---

## Acceptance criteria

- [x] `public/assets/` tree scaffolded per seller/category/product slugs  
- [x] DB seed uses new paths  
- [x] Fixtures aligned with DB  
- [x] `resolveMediaUrl()` helper in UI  
- [x] SSR boundary documented  
- [ ] BFF catalogue endpoint returns `sellerId` + `media` (when M05 ships)  
- [ ] PDP renders images from BFF response (when M05 ships)

---

## Out of scope

- CDN upload pipeline  
- Image processing / resizing service  
- Binary JPEG production assets (use SVG placeholders locally)
