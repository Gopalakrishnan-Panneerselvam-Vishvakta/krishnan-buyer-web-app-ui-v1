# PDP “Living with it” — customer feeling module (enterprise plan)

Dynamic **customer feeling** band on the product detail page (PDP). Today every product shows **sofa/living-room copy** because seed data and the mock resolver apply furniture-specific defaults. This plan defines **how many packs to author**, **folder structure**, **layout variants**, and **implementation phases** so TV, tables, sofas, and the rest of the **8,250** sample SKUs each show category-appropriate content without **8,250** bespoke layouts.

**Status:** **Phase 5 complete** (2026-07-23). **Living with it** module shipped (Phases 0–5).

**Phase 0 gate:** `pnpm --dir buyer-web-app-api-local-mock catalogue:feeling:phase0`  
**Phase 1 gate:** `pnpm --dir buyer-web-app-api-local-mock catalogue:feeling:build && catalogue:feeling:validate`  
**Phase 2 gate:** `pnpm catalogue-sample:generate` + `catalogue-sample:seed` + `search:reindex` (see plan §10)  
**Phase 3 gate:** `pnpm test tests/product-detail-feeling.test.ts` + mock resolver uses `product-detail-feeling.ts`  
**Phase 4 gate:** UI `customer-feeling/` module + BFF `layoutVariant` on `ProductCustomerFeelingView`  
**Phase 5 gate:** `./scripts/smoke-product-feeling.sh` + field matrix `customer-feeling` group

**Related today:**

| Layer | Location | Role |
|-------|----------|------|
| UI | `buyer-web-app-ui-v1/src/features/catalogue/product-detail/ProductCustomerFeelingBand.tsx` | Single layout; reads `customerFeeling` + rating/reviews/gallery |
| BFF | `CatalogueMapper.java`, `ProductPageResponse.customerFeeling` | Pass-through |
| Mock domain | `product-detail.ts` → `ProductCustomerFeeling` | `headline`, `summary`, `chips`, `imageUrls` |
| Mock resolver | `product-detail-resolver.ts` → `resolveCustomerFeeling()` | **Bug:** sofa headline/chips when only `customerSummary` exists |
| Generator | `seed-products.ts` → `buildProductDetail()` | **Bug:** one `customerSummary` template for all categories |
| Profiles | `build-category-product-profiles.ts`, `category-product-profiles-150.json` | **165** buckets; no `customerFeeling` yet |

---

## 1. Goals and non-goals

### Goals

| # | Goal |
|---|------|
| G1 | **Category-faithful copy** on PDP: headline, summary, chips, and featured-review tone match the product’s **L3 bucket** (stem), not generic sofa language. |
| G2 | **One stable UI module** with **data-driven** content; optional **layout variant** per L1 archetype (not per SKU). |
| G3 | **Single source of truth** aligned with catalogue sample: **165 profile packs** + **11 L1 templates** (compose, don’t duplicate 165× manually in TS). |
| G4 | **Resolver safety**: no hidden furniture defaults; explicit fallbacks only when data is truly missing. |
| G5 | **Regenerate + validate** via existing `pnpm catalogue:profiles:*` and sample seed pipeline; smoke checks on sofa vs TV vs table slugs. |
| G6 | **Enterprise ops**: versioned JSON, schema validation, field-matrix entry, coverage script. |

### Non-goals

- **8,250 unique feeling packs** (one per SKU) — products inherit from profile + `{title}` / `{brand}` interpolation.
- **CMS authoring UI** in `buyer-admin-v1` (hook in field matrix for later; mock JSON first).
- **Separate BFF aggregation service** — feeling stays on existing PDP payload until a dedicated merchandising API exists.
- **Personalization** by shopper segment (same pack for all viewers of a product).

---

## 2. Root cause (why TV shows sofa copy)

```text
buildProductDetail()  →  customerSummary: "Customers love the comfort, finish…"
       ↓
Mongo product.detail  →  no customerFeeling object
       ↓
resolveCustomerFeeling()
  headline ← "Made for evenings that stretch longer than planned"
  chips    ← ["Soft & inviting", "Easy setup", …]
  summary  ← customerSummary (still furniture-flavored)
```

Reviews use generic `%TITLE%` bodies (acceptable) but the **band headline/chips/summary** are the visible bug.

---

## 3. How many “counts” to design

Scale against the **catalogue sample contract** (not raw taxonomy size):

| Artifact | Count | Purpose |
|----------|------:|---------|
| Sellable sample SKUs | **8,250** | 165 buckets × 50 — **inherit** feeling from bucket profile |
| L3 product buckets (profiles) | **165** | **Authoritative feeling pack** per bucket (`categoryCode` / `profile.key`) |
| L1 departments | **11** | **Template library**: headline patterns, chip pools, summary templates, `layoutVariant`, review body pools |
| L2 categories | **110** | **Optional overrides** only where L1 template is too coarse (target **0 at launch**, add on demand) |
| UI layout components | **3** | Visual archetypes (see §5) — not 165 React layouts |
| Featured review templates | **11 pools** | L1-scoped `REVIEW_BODIES` (electronics vs furniture vs kitchen) |

**Rule:** Author **11 + 165** structured entries (L1 templates + per-profile composed output), not 8,250.

**Composition model:**

```text
L1 template (11)
  + profile stem {stem}, {l2}, {l1}
  + stable hash(profile.key) for chip/review variant index
  → customerFeeling on each generated product.detail at sample generation time
```

Runtime resolver **prefers** `detail.customerFeeling` from Mongo; if absent (legacy docs), **lookup** `categoryIds[0]` → profile pack from in-memory catalogue (same pattern as profile-aware specs), **never** sofa defaults.

---

## 4. Target architecture

```text
┌──────────────────────────────────────────────────────────────────────────┐
│  UI  ProductDetailView                                                    │
│    customer-feeling/                                                      │
│      CustomerFeelingModule.tsx          ← registry + layout pick          │
│      layouts/ Default | Tech | Compact                                    │
│      feelingLayoutRegistry.ts         ← l1Code → layoutVariant            │
└───────────────────────────────┬──────────────────────────────────────────┘
                                │ customerFeeling.layoutVariant (optional)
                                │ headline, summary, chips, imageUrls
┌───────────────────────────────▼──────────────────────────────────────────┐
│  BFF  ProductPageResponse (unchanged shape; optional layoutVariant field)   │
└───────────────────────────────┬──────────────────────────────────────────┘
                                │
┌───────────────────────────────▼──────────────────────────────────────────┐
│  Mock  product-detail-resolver.ts                                         │
│    1) detail.customerFeeling (authored)                                   │
│    2) else feeling-catalog-service.resolve(categoryCode, product, gallery)│
│    3) else minimal generic (title-based headline, empty chips) — NO sofa  │
└───────────────────────────────┬──────────────────────────────────────────┘
                                │
         category-product-feeling-packs-165.json  (generated)
         customer-feeling-l1-templates.json       (source)
         build-category-product-feeling.ts
```

---

## 5. Layout variants (UI)

All variants share the same **information architecture** as the screenshot: label “Living with it”, headline, rating row, summary, chip row, CTA, 4-up media strip, featured quote.

| `layoutVariant` | L1 codes (initial mapping) | UX difference |
|-----------------|----------------------------|---------------|
| `default` | furniture, home-decor, kitchen, storage, … | Warm gradient, lifestyle photo grid (current band) |
| `tech` | `electronics` | Cooler surface, slightly tighter grid; optional icon fallback when images sparse |
| `compact` | small accessories / wearables L3s (optional subset) | Single-column on lg; 3 chips max |

**Count to implement:** **3** layout components + **1** registry — not 165.

Extend `ProductCustomerFeelingView` (UI + mock domain) with optional `layoutVariant?: 'default' | 'tech' | 'compact'`. BFF maps through if present.

---

## 6. Folder structure

### Mock API — data (committed generated + source templates)

```text
buyer-web-app-api-local-mock/
  data/catalogue/
    customer-feeling/
      README.md
      customer-feeling-l1-templates.v1.json    # 11 L1 archetypes (source)
      category-product-feeling-packs-165.json    # generated; 165 entries
      customer-feeling-pack.schema.json
  scripts/
    build-category-product-feeling.ts          # L1 + profiles → packs JSON
    validate-category-product-feeling.ts
    customer-feeling-l1-templates.ts           # TS mirror for build-category-product-profiles (optional)
  src/
    services/
      customer-feeling-catalog.ts              # load packs; resolve by categoryCode
      product-detail-feeling.ts                # pure resolve + gallery merge
    domain/
      customer-feeling.ts                      # types shared with product-detail
```

### Mock API — extend existing profile pipeline

- Add optional `customerFeelingTemplateId` or inline `feeling` block to `CategoryProductProfile` in `build-category-product-profiles.ts` **or** keep feeling wholly in the dedicated builder that reads the same inventory + L1 templates (recommended: **separate builder**, same inventory file, avoids bloating profile schema).

### UI

```text
buyer-web-app-ui-v1/src/features/catalogue/product-detail/
  customer-feeling/
    CustomerFeelingModule.tsx
    layouts/
      CustomerFeelingDefaultLayout.tsx
      CustomerFeelingTechLayout.tsx
      CustomerFeelingCompactLayout.tsx
    feelingLayoutRegistry.ts
    index.ts
  ProductCustomerFeelingBand.tsx   → re-export or thin wrapper during migration
```

### Docs / matrix

- Append group `customerFeeling` to `catalogue-sample-field-matrix.ts` and P3 spec.
- Link from `data/catalogue/README.md`.

---

## 7. Data model

### L1 template (`customer-feeling-l1-templates.v1.json`)

One object per `l1Code`:

```json
{
  "l1Code": "electronics",
  "layoutVariant": "tech",
  "sectionLabel": "Living with it",
  "headlineTemplates": [
    "Built for binge nights and bright Sunday mornings",
    "Made for setups that just work"
  ],
  "summaryTemplate": "Shoppers praise the {stem} for clear picture, reliable performance, and value from {brand}. Many note easy setup and that it fits everyday viewing habits.",
  "chipPools": [
    ["Crisp display", "Easy setup", "Great value", "Everyday reliable"],
    ["Immersive sound", "Smart features", "Solid build", "Worth the price"]
  ],
  "reviewBodyPool": [
    "Picture quality on the {title} exceeded expectations. {brand} support was helpful during setup.",
    "Using the {title} daily for work and movies — no regrets."
  ]
}
```

### Profile pack (165 entries)

Keyed by `categoryCode` (and `profileKey` for collision-safe lookup):

```json
{
  "categoryCode": "CAT…",
  "profileKey": "televisions",
  "l1Code": "electronics",
  "layoutVariant": "tech",
  "headline": "…",
  "summary": "…",
  "chips": ["…", "…", "…", "…"],
  "imageUrls": []
}
```

`imageUrls` empty → resolver fills from PDP gallery (existing behavior).

### Product Mongo `detail` (sample generation)

At `generate-catalogue-sample-products` time, embed:

```json
"customerFeeling": {
  "layoutVariant": "tech",
  "headline": "…",
  "summary": "…",
  "chips": ["…"],
  "imageUrls": []
}
```

Also set **`customerSummary`** from the same summary template (legacy card parity) with **L1-appropriate** wording.

---

## 8. L1 template content matrix (authoring checklist)

Author **11** L1 blocks. Per L1, provide at least:

- 2 headline templates
- 1 summary template (`{stem}`, `{l2}`, `{brand}`, `{title}` placeholders)
- 2 chip pools × 4 chips
- 4+ review bodies (replace global furniture-only pools in `seed-products.ts` for sample gen)

| l1Code (taxonomy) | layoutVariant | Tone |
|-------------------|---------------|------|
| `furniture-home-and-office` | default | comfort, room fit, assembly |
| `home-decor` | default | style, finish, gifting |
| `kitchen-and-dining` | default | daily use, cleaning, durability |
| `home-and-living-furnishings` | default | soft goods, care, coordination |
| `beds-and-mattresses` | default | sleep, support, hygiene |
| `home-appliances` | default | reliability, energy, service |
| `electronics` | tech | performance, setup, plain-language specs |
| `sports-and-fitness` | compact | durability, motivation, size/fit |
| `kids-exclusive` | default | safety, fun, age-fit |
| `lighting` | default | ambience, efficiency, install |
| `spiritual-divine` | default | ritual use, craftsmanship, gifting |

**165 packs:** generated by `build-category-product-feeling.ts` using `productNameStem` + L1 template + deterministic hash — same pattern as `fillTemplate()` in profiles builder.

---

## 9. Resolver rules (replace sofa defaults)

`resolveCustomerFeeling` behavior after change:

| Priority | Source |
|----------|--------|
| 1 | `detail.customerFeeling` with any of headline/summary/chips |
| 2 | `customer-feeling-catalog.resolve(primaryCategoryCode, product)` |
| 3 | Generic: headline `What shoppers say about ${product.title}`, summary from neutral one-liner or empty, **chips []**, images from gallery |
| ✗ | Remove hard-coded “Made for evenings…” and furniture chip list |

Add unit tests in mock API for: sofa L3, television L3, dining table L3 — assert distinct headlines/chips.

---

## 10. Implementation phases

### Phase 0 — Plan sign-off ✅ (2026-07-23)

| Item | Approved value | Verified |
|------|----------------|----------|
| L3 feeling packs | **165** (1:1 with `category-inventory-150` / profiles) | `catalogue:feeling:phase0` |
| L1 feeling templates | **11** (one per department in Excel taxonomy) | same |
| Sample SKUs inheriting packs | **8,250** (165 × 50) | same |
| UI layout variants | **3** — `default`, `tech`, `compact` | frozen in `customer-feeling-phase0-contract.ts` |
| Pack storage | **Separate** `category-product-feeling-packs-165.json` + embed on product at gen | §14 |
| L2 overrides | **Deferred** | §14 |
| Featured review | Product `reviews[]` + **L1 review pools** in seed (Phase 2) | §14 |
| Admin UI | **Phase 6+** | §14 |

**Folder layout (approved):** mock `data/catalogue/customer-feeling/` + scripts `build/validate-category-product-feeling.ts`; UI `product-detail/customer-feeling/` (Phase 4).

**Smoke profile keys (Phase 5):** `sofa-sets`, `led-tvs`, `coffee-tables` (`profile.key`).

**Contract source:** `buyer-web-app-api-local-mock/scripts/customer-feeling-phase0-contract.ts`

### Phase 1 — Data pipeline (mock) ✅ (2026-07-23)

- [x] `data/catalogue/customer-feeling/` — L1 templates, generated packs, schema, README
- [x] `build-category-product-feeling.ts` / `validate-category-product-feeling.ts`
- [x] `pnpm catalogue:feeling:build` / `catalogue:feeling:validate`
- [x] `customer-feeling-l1-templates.v1.json` — **11** entries

### Phase 2 — Generator + seed ✅ (2026-07-23)

- [x] `buildProductDetail()` options: `customerFeeling`, `customerSummary`, L1 `reviewBodyPool`
- [x] `generate-catalogue-sample-products.ts` — `loadCatalogueSampleFeelingContext`, embed feeling on all **8,250** docs
- [x] Regenerated `products-sample-7500.json`; validation requires `detail.customerFeeling`
- [x] `catalogue-sample:seed` + `search:reindex` (local Mongo/ES)

### Phase 3 — Runtime catalog + resolver ✅ (2026-07-23)

- [x] `src/services/customer-feeling-catalog.ts` — loads `category-product-feeling-packs-165.json`, mtime cache
- [x] `src/services/product-detail-feeling.ts` — authored → pack → generic (no sofa fallbacks)
- [x] `product-detail-resolver.ts` wired; `Dockerfile.local` copies feeling data
- [x] `tests/product-detail-feeling.test.ts`

### Phase 4 — UI module ✅ (2026-07-23)

- [x] `product-detail/customer-feeling/` — `CustomerFeelingModule`, registry, 3 layouts, shared shell
- [x] `ProductDetailView` imports `CustomerFeelingModule`; legacy `ProductCustomerFeelingBand` re-exports
- [x] BFF `ProductCustomerFeelingView` + gateway DTO include optional `layoutVariant`
- [x] UI `ProductCustomerFeelingView.layoutVariant` + registry unit test

### Phase 5 — Verification + ops ✅ (2026-07-23)

- [x] `scripts/smoke-product-feeling.sh` — mock + BFF parity, distinct headlines, TV `tech` layout
- [x] Field matrix `customer-feeling` group + `detail.customerFeeling.*` paths
- [x] `data/catalogue/README.md` + customer-feeling README link to smoke

---

## 11. Test plan

| Check | Method |
|-------|--------|
| Pack count = 165 | `validate-category-product-feeling.ts` |
| Every inventory bucket has a pack | join on `category-inventory-150.json` codes |
| Sofa vs TV headline differ | smoke script + manual PDP |
| No furniture chips on electronics | smoke jq on `.customerFeeling.chips` |
| Layout variant tech on electronics PDP | UI snapshot or data assert |
| Legacy product without feeling | resolver generic path, not sofa |
| BFF parity | same JSON mock → BFF |

---

## 12. Rollout / migration

- **Version** packs file: `meta.version`, `generatedAt`.
- One-time reseed local Mongo; no dual-write required in mock.
- Production path (future): merchandising collection `product_customer_feeling` keyed by `categoryCode` with same schema as packs JSON.

---

## 13. Success criteria

1. Opening PDP for a **television** sample SKU shows electronics headline/chips/summary — not “Haven Sofa” tone or “Soft & inviting”.
2. **Sofa** PDP retains warm living-room copy from **furniture** L1 template / seating profile pack.
3. **165/165** buckets validated; **8,250** products carry authored `customerFeeling` in Mongo after regen.
4. UI uses **one module**; layout switches only via `layoutVariant`.
5. No furniture-specific strings remain in `resolveCustomerFeeling` fallback path.

---

## 14. Decisions (Phase 0 approved)

| Decision | Resolution |
|----------|------------|
| Store feeling on profile JSON vs separate 165 file | **Separate generated file** + embed on product at gen time |
| L2 overrides | **Defer** until merchandising asks |
| Featured review | Keep from product `reviews[]`; enrich L1 review pools in seed only |
| Admin UI | Phase 6+ |

---

*End of plan.*
