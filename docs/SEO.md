# SEO Standards

**Repository:** `buyer-web-app-ui-v1`  
**Status:** Canonical for buyer web UI  
**Last updated:** 2026-07-17

The buyer storefront must be **discoverable, crawlable, and fast**. SEO is a
first-class concern for every **public** route. Account, checkout, and
non-production environments must not pollute search indexes.

---

## Principles

1. **Server-render primary content** — indexable pages use Server Components and
   SSR so crawlers receive meaningful HTML without executing client JavaScript.
2. **Metadata from BFF data** — titles, descriptions, and structured data for
   commerce entities come from BFF responses at request time, not hardcoded
   business truth in the UI repo.
3. **One canonical URL per page** — use `NEXT_PUBLIC_SITE_URL` + path; never
   duplicate content across query-string variants without `rel="canonical"`.
4. **Noindex non-public surfaces** — login, account, checkout, and all
   non-production profiles stay out of search indexes.
5. **Semantic HTML** — one `<h1>` per page, logical heading order, `<main>`,
   `<nav>`, `<article>` where appropriate.
6. **Performance is SEO** — Core Web Vitals matter; use `next/image`, font
   `display: swap`, and avoid layout shift.

---

## Rendering strategy by page type

| Page type | Rendering | Indexable |
|-----------|-----------|-----------|
| Home, category, product detail, search results | SSR (Server Components) | Yes (production only) |
| Marketing / content pages | SSR or ISR when content is stable | Yes (production only) |
| Login, account, orders, checkout | SSR acceptable; **noindex** | No |
| Local, cloud-dev, on-prem-dev | Any | **No** (entire site) |

Use `"use client"` only for interactive islands — never for the sole source of
indexable body copy.

---

## Metadata (required per route)

Every **public** route must export `generateMetadata` (or static `metadata`)
using helpers in `src/lib/seo/metadata.ts`.

| Field | Rule |
|-------|------|
| `<title>` | Unique, descriptive; use root title template |
| `description` | Unique, 50–160 characters; from BFF or approved copy |
| `canonical` | Absolute URL via `alternates.canonical` |
| `openGraph` | `title`, `description`, `url`, `siteName`, `type` |
| `twitter` | `card`, `title`, `description` |
| `robots` | `noindex` on private routes and non-production profiles |

### Commerce pages (when built)

- **Product:** title = product name; description from BFF short description;
  `og:type` = `product` where supported; JSON-LD `Product` schema.
- **Category:** title = category name; description from BFF; JSON-LD
  `CollectionPage` or `ItemList` when appropriate.
- **Search:** consider `noindex` for thin or duplicate result pages; use
  canonical to base search URL when indexing is desired.

---

## Crawl control

| Mechanism | Location | Behaviour |
|-----------|----------|-----------|
| `robots.txt` | `src/app/robots.ts` | Disallow all when not `cloud-prod` |
| `sitemap.xml` | `src/app/sitemap.ts` | Emit URLs only in production |
| Per-page `robots` | `generateMetadata` | `noindex` for private flows |

Production `robots.txt` disallows: `/login`, `/account/`, `/checkout`, `/api/`.

---

## URLs and routing

- Kebab-case path segments: `/products/wireless-headphones`
- Prefer stable slugs from BFF over opaque IDs in public URLs when available
- Avoid hash-only navigation for primary content
- Redirect legacy paths with `redirect()` (308) — document in ADR if platform-wide

---

## Images and media

- Use `next/image` with explicit `width` / `height` or `fill` + `sizes`
- Meaningful `alt` text from BFF media metadata
- OG images: absolute URLs; default OG image TBD per brand guidelines

---

## Structured data (JSON-LD)

- Add via Server Components — `<script type="application/ld+json">` in page or
  dedicated `src/lib/seo/json-ld.ts` builders
- Validate with Google Rich Results Test before release
- Types: `Organization` (site-wide), `Product`, `BreadcrumbList`, `WebSite`
  with `SearchAction` when site search ships

---

## Internationalisation (future)

- `hreflang` alternates when multiple locales launch
- `html lang` attribute per locale route segment
- Localised metadata from BFF — not duplicated hardcoded strings in UI

---

## Checklist (public route PRs)

- [ ] `generateMetadata` with canonical, OG, and Twitter tags
- [ ] Single `<h1>`; content visible in server-rendered HTML
- [ ] `noindex` if route is account/checkout or non-indexable by design
- [ ] BFF-driven title/description for commerce entities
- [ ] Images use `next/image` + `alt`
- [ ] New indexable paths added to `sitemap.ts` when appropriate
- [ ] No secrets or internal env values in metadata or JSON-LD

---

## Related

- `docs/DEVELOPMENT-STANDARDS.md` — React/Next patterns
- `docs/RESPONSIBILITY-MATRIX.md` — UI owns SEO
- `docs/CATEGORY-EXPERIENCE.md` — category templates, facets, JSON-LD
- `src/lib/seo/` — metadata and indexing helpers
- `env/*.env` — `NEXT_PUBLIC_SITE_URL` canonical origin
