# Enterprise Category Experience

**Repository:** `buyer-web-app-ui-v1`  
**Last updated:** 2026-07-17

Level-aware category pages driven by Mongo taxonomy + `category_merchandising`,
composed by the mock gateway and exposed as `GET /bff/v1/categories/page`.

## Templates

| Level | Template | UI |
|-------|----------|----|
| L1 | `department` | Rich landing (hero, sections, limited product preview) |
| L2 | `guided` | Intro + child discovery + full PLP |
| L3 | `plp` | Focused product list with facets |

Route: `/categories/[...slug]` → `CategoryPageView`.

Index: `/categories` → premium editorial mosaic via `GET /bff/v1/categories/index`
(`CategoryIndexView` + department mosaic). Department identity, order, media,
child previews, and discovery sections come from Mongo/BFF; mosaic spans and
media fallbacks are reusable UI-template rules.

## Faceted URLs

- Filters: `f.<facetId>=value1,value2` (e.g. `f.brand=Eythal%20Home`)
- Sort/page: `sort`, `page`
- Preview draft merchandising: `preview=1` or `preview=true`
- Canonical metadata uses the category path (filters are not indexable by default)

## Quality gates

### SEO

- `generateMetadata` from composed `seo` + hero image
- JSON-LD: `CollectionPage`, `BreadcrumbList`, `ItemList` (when products), `FAQPage` (when FAQ section)

### Accessibility (WCAG 2.2 AA targets)

- One H1 from intro heading
- Facet controls use `fieldset`/`legend` (or labelled groups) and keyboard operation
- Mobile filter drawer focusable; 44px practical touch targets on chips/buttons
- Result count announced via `aria-live`
- Visible focus rings; `prefers-reduced-motion` respected in category tokens
- No color-only status for stock/filters

### Performance budgets (p75 targets)

| Metric | Budget |
|--------|--------|
| LCP | < 2.5s (prioritize hero only) |
| INP | < 200ms |
| CLS | < 0.1 (reserved media boxes) |

Practices: lazy-load below-fold sections, `next/image` with sizes, minimal client JS (facets/sort only).

### Analytics

Hooks live in `src/features/catalogue/category-experience/analytics.ts`.
**Do not emit behavioural events until consent/privacy requirements are defined.**

## Rollout

Feature flag by category (ops): pilot Furniture L1 → Sofas L2 → Sofa Sets L3,
then enable all 1,060 categories. Admin editor: `buyer-admin-v1` `/categories`.

## Smoke checklist

Automated (stack running):

```bash
./scripts/smoke-category-experience.sh
```

Manual:

1. `/categories` shows department cards
2. L1 furniture path renders `department` template
3. L2 sofas renders guided + products
4. L3 leaf renders PLP + facets when product attributes exist
5. `?preview=1` shows draft merchandising from admin
6. Keyboard: open mobile filters, toggle facet, clear all, paginate
7. Admin: Generate defaults → Save draft → Publish / Unpublish
