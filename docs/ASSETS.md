# Static Assets

**Repository:** `buyer-web-app-ui-v1`  
**Last updated:** 2026-07-15

All commerce and seller imagery is served from `/assets/*`. **Image paths are
stored in the database** (mock Postgres locally; domain APIs in cloud) and
returned through the BFF — the UI never invents product or category image URLs.

---

## SSR and where rendering happens

```text
Browser  →  Next.js (SSR HTML)  →  BFF (JSON)
Browser  →  /assets/* or CDN     →  static files (NOT in the JS build)
```

**Images are never bundled into the Next.js build.** They live under `public/assets/` and are served as static files locally, or from CDN in cloud (`NEXT_PUBLIC_CDN_BASE_URL`).

| Do | Don't |
|----|--------|
| Put files in `public/assets/...` | Put images under `src/` |
| Use `getAssetUrl()` / `resolveMediaUrl()` | `import logo from './logo.png'` |
| Render with `<MediaImage />` | Use `next/image` for brand/commerce media |
| Browser loads `/assets/...` or CDN URL | Route through `/_next/image` optimizer |

Validate: `node scripts/validate-static-assets.mjs`

---

## HTML rendering layers

| Layer | Role | SSR? |
|-------|------|------|
| **UI (Next.js)** | Server Components fetch BFF on the server; HTML sent to browser | **Yes — SSR here** |
| **BFF (Spring Boot)** | JSON orchestration, session, aggregation | **No** — REST API only |
| **Mock / Domain APIs** | Data + image **paths** from DB | **No** |

The BFF never renders HTML. Stick to: **SSR in the UI, data from the BFF**.

Use Server Components + `getAssetUrl()` / `resolveMediaUrl()` for every image.
Do not client-fetch image paths for primary page content.

---

## Local vs cloud delivery

| Profile | Source | Resolver |
|---------|--------|----------|
| `local` | `public/assets/` | `getAssetUrl()` → `/assets/...` |
| `cloud-dev`, `on-prem-dev`, `cloud-prod` | CDN (`NEXT_PUBLIC_CDN_BASE_URL`) | `getAssetUrl()` → `{cdn}/assets/...` |

DB and BFF always store **site-relative** paths starting with `/assets/`.

---

## Folder layout (`public/assets/`)

```text
public/assets/
├── site/                                    # Global UI chrome (not from DB)
│   ├── logo.svg
│   └── og-default.svg
├── brand/                                   # Brand kit (logos, shared marks)
│   └── logos/
├── home/                                    # Homepage merchandising by SECTION
│   ├── hero/                                # Primary story slides
│   ├── secondary-promos/                    # Side / stacked promo tiles
│   ├── deal-cards/                          # Deal strip artwork
│   ├── department-tiles/                    # Circular / quad department tiles
│   └── outlet/                              # Outlet / open-box band
├── catalogue/                               # Platform (non-seller) catalogue art
│   └── categories/
└── sellerproductimages/
    └── {sellerId}/                          # e.g. sel_demo_001
        ├── categories/
        │   └── {categoryPath}/              # slug trail: electronics/audio
        │       ├── banner.svg               # category PLP hero
        │       └── thumbnail.svg
        └── products/
            └── {productSlug}/               # e.g. wireless-headphones
                ├── primary.svg              # PDP main image
                └── gallery-01.svg             # optional gallery
```

### Path rules

| Asset type | Path pattern | Driven by |
|------------|--------------|-----------|
| Home hero | `/assets/home/hero/{slug}.svg` | `home_feed.payload.heroSlides[].imageUrl` |
| Home side promo | `/assets/home/secondary-promos/{slug}.svg` | `home_feed.payload.dealCards[].imageUrl` |
| Home deal card | `/assets/home/deal-cards/{slug}.svg` | `home_feed.payload.dealCards[].imageUrl` |
| Home department tile | `/assets/home/department-tiles/{categorySlug}.svg` | Mock maps featured categories → this path |
| Home outlet | `/assets/home/outlet/{slug}.svg` | UI / feed |
| Product primary | `/assets/sellerproductimages/{sellerId}/products/{productSlug}/primary.svg` | product `media` |
| Product gallery | `/assets/sellerproductimages/{sellerId}/products/{productSlug}/gallery-{nn}.svg` | product `media` |
| Category banner (PLP) | `/assets/sellerproductimages/{sellerId}/categories/{categoryPath}/banner.svg` | category `media` |

**Rule:** Homepage campaign art lives under `home/{section}/`. Seller/product/PLP art stays under `sellerproductimages/`. Do not reuse text-watermark category banners inside hero overlays.

### Global UI assets (not DB-driven)

Under `brand/logos/` — Eythal logo kit (see `brand/logos/README.md`). Header/footer use `eythal-logo-light.svg`. Use `getAssetUrl('brand/logos/eythal-logo-light.svg')` or `<BrandLogo />`.

---

## UI usage

```typescript
import { resolveMediaUrl } from '@/lib/assets';

// Prefer resolving on the server; pass final `imageSrc` into client components.
const src = resolveMediaUrl(slide.imageUrl);
```

Never hardcode seller or product image paths in components. Homepage section paths may be referenced from `home_feed` JSON only.

---

## Related

- `docs/plans/static-assets-and-image-paths.md` — implementation plan  
- `docs/ARCHITECTURE.md` — SSR strategy  
- `buyer-web-app-api-local-mock/docs/DATABASE.md` — `media` JSONB columns  
