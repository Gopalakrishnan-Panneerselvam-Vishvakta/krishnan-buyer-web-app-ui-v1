# Search filter module — enterprise plan

Dynamic, SSR-first filter panel for buyer product search. Each search context gets a **filter profile** (schema from database, cached in Redis) and **live facet values/counts** (Elasticsearch). UI and BFF render purely from API contracts—no hard-coded facet lists in the storefront.

**Status:** Plan only. Implement phase-by-phase after review.

**Related today:** Phase 0–4 search experience (`search-page-service`, `search-facet-profiles.ts`, `SearchFacets.tsx`, `GET /bff/v1/search/page`). This module **replaces** the implicit facet model with an explicit **filter module** payload while keeping URL parity (`brand`, `category`, `categoryId`, `price`, `f.*`).

---

## 1. Goals and non-goals

### Goals

| # | Goal |
|---|------|
| G1 | Left-column **SearchFilterModule** driven by server JSON (SSR on `/search`). |
| G2 | **Per-search profile**: intent + optional `categoryId` selects which filters appear and in what order. |
| G3 | **Schema from DB** (Mongo in local mock; Postgres in prod path later), **cached in Redis** at BFF + mock for fast refresh. |
| G4 | **Counts from ES** on every request (same bool query as organic hits); schema from cache/DB. |
| G5 | **Dynamic control types** (multi-select, single-select, price bands, future range/hierarchy) without UI code changes per facet. |
| G6 | **Invalidation** when merchandising/seller schema changes; versioned catalog. |
| G7 | **Enterprise ops**: health, cache stats, smoke tests, admin read-only catalog view. |

### Non-goals (later phases)

- Real-time sync from seller-portal `product-form-schema` API (plan hooks only in Phase 5).
- Personalization of filter order per shopper (only profile + query today).
- Facet-only Redis cache separate from full page cache (optional optimization Phase 4+).
- Category tree facet (nested navigation) — design slot in model, implement after terms/bands stable.

---

## 2. Current state (baseline)

```text
Intent (hard-coded TS) → getFacetProfile (TS + listing-form fixture merge)
  → product-search-service ES aggs → organic.facets[] flat list
  → SearchFacets.tsx special-cases brand / category / price vs f.*
```

| Layer | What exists | Gap |
|-------|-------------|-----|
| Mock | `SEARCH_FACET_PROFILES`, `LISTING_FILTERABLE_FIELDS`, `/search/v1/facet-profiles` | Not in Mongo; not in page response as module |
| Mock | ES aggs in `product-search-service.ts` | Good; must stay source of counts |
| Mock | 45s memory page cache | No filter-catalog cache |
| BFF | Redis full `SearchPageGatewayResponse` ~90s | No filter-catalog cache; degraded `/search` drops `f.*` |
| UI | `SearchFacets` + mobile drawer | Not type-driven; coupled to facet `id` strings |
| DB | Mongo `products`, `categories` for reindex | No `search_filter_*` collections |

---

## 3. Target architecture

```text
┌─────────────────────────────────────────────────────────────────────────┐
│  UI /search (SSR)                                                        │
│    SearchResultsView                                                     │
│      └─ SearchFilterModule  ← filters module from page API             │
│      └─ SearchResultsMain   ← organic grid (unchanged)                   │
└───────────────────────────────┬─────────────────────────────────────────┘
                                │ GET /bff/v1/search/page?…
┌───────────────────────────────▼─────────────────────────────────────────┐
│  BFF                                                                     │
│    SearchQueryService.searchPage                                         │
│      1) FilterCatalogCache (Redis) — profile schema by profileId         │
│      2) SearchPageCache (Redis) — optional full page                     │
│      3) Gateway GET /search/v1/page                                      │
│    Maps filters + organic; applies feature flags                         │
└───────────────────────────────┬─────────────────────────────────────────┘
                                │
┌───────────────────────────────▼─────────────────────────────────────────┐
│  Mock API (local gateway)                                                │
│    search-page-service                                                   │
│      intent → resolve profileId                                          │
│      filter-catalog-service → Mongo (+ in-proc/Redis catalog cache)      │
│      product-search-service → ES hits + aggs using profile definitions   │
│      compose SearchPageResponse { filters, organic, … }                  │
└───────────────────────────────┬─────────────────────────────────────────┘
         Mongo                          Elasticsearch
  search_filter_profiles          buyer_products_v1
  search_filter_definitions       (dynamic aggs per definition)
  search_intent_rules
  products / categories (index)
```

**Principle:** DB stores **what** can be filtered and **how** (type, param key, ES field, price bands). ES stores **how many** match under the current query + applied filters.

---

## 4. Domain model

### 4.1 Filter catalog (DB — relatively static)

**Collection: `search_filter_profiles`**

```json
{
  "_id": "furniture-seating-v1",
  "label": "Seating",
  "version": 3,
  "status": "active",
  "defaultForCategoryPrefixes": ["furniture--sofas", "furniture--chairs"],
  "definitionIds": ["price", "brand", "material", "color", "seating_capacity", "category"],
  "updatedAt": "2026-07-21T00:00:00.000Z"
}
```

**Collection: `search_filter_definitions`**

```json
{
  "_id": "material",
  "label": "Material",
  "controlType": "multi_select",
  "paramBinding": { "style": "attribute", "queryKey": "f.material" },
  "search": { "kind": "terms", "esField": "attributesMaterial.keyword", "aggSize": 24 },
  "display": { "collapsedDefault": false, "sort": "count_desc" },
  "status": "active",
  "version": 2
}
```

**Control types (v1 enum)**

| `controlType` | URL binding | ES |
|---------------|-------------|-----|
| `multi_select` | `f.{id}` comma values | `terms` agg + `terms` filter |
| `single_select` | same (max one in UI) | same |
| `price_bands` | `price` single key | `range` agg + `range` on `priceMinor` |
| `brand_multi` | `brand` comma | `terms` on `brand.keyword` |
| `category_single` | `category` | `terms` on `categoryNames.keyword` |
| `category_id` | `categoryId` | term/prefix on `categoryIds` (not in left panel v1; URL only) |

**Collection: `search_intent_rules`** (ordered rules, first match wins)

```json
{
  "_id": "rule-seating-keywords",
  "priority": 10,
  "match": { "queryRegex": "(?i)\\b(sofa|sectional|recliner)\\b" },
  "profileId": "furniture-seating-v1",
  "displayCategory": "Seating"
}
```

Prod may move rules to Postgres; mock uses Mongo for parity with catalogue data.

### 4.2 Filter module (API — per request, SSR)

New top-level field on **`SearchPageResponse`** (mock + BFF + UI):

```typescript
type SearchFilterModuleView = {
  profileId: string;
  profileLabel: string;
  catalogVersion: number;
  /** Resolved controls with options + selection state */
  sections: SearchFilterSectionView[];
  applied: SearchAppliedFilterChipView[];
  meta: {
    catalogCache: { hit: boolean; source: "redis" | "memory" | "origin"; ttlSeconds: number };
  };
};

type SearchFilterSectionView = {
  id: string;
  label: string;
  controls: SearchFilterControlView[];
};

type SearchFilterControlView = {
  id: string;
  label: string;
  controlType: string;
  paramKey: string;           // e.g. "f.material", "brand", "price"
  multi: boolean;
  options: SearchFilterOptionView[];
};

type SearchFilterOptionView = {
  value: string;
  label: string;
  count: number;
  selected: boolean;
  disabled: boolean;          // count === 0 && !selected
};
```

**Backward compatibility:** Keep `organic.facets[]` during migration (Phase 1–2); UI switches to `filters` in Phase 3; deprecate facets in Phase 4.

### 4.3 URL contract (unchanged semantics)

| Param | Module `paramKey` |
|-------|-------------------|
| `brand=a,b` | `brand` |
| `category=Name` | `category` |
| `categoryId=code` | (intent / SEO; may not render as control) |
| `price=15000-34999` | `price` |
| `f.material=Leather,Fabric` | `f.material` |

UI **`buildSearchHref`** / **`SearchFilterModule`** must only use `paramKey` from server—no client-side facet id switches.

---

## 5. Redis caching strategy

### 5.1 BFF (primary for UI)

| Key pattern | Value | TTL | Invalidation |
|-------------|-------|-----|--------------|
| `buyer:cache:search:filter-catalog:{profileId}` | JSON `FilterProfileCatalogGateway` | **600s** (config) | `POST /bff/v1/search/filters/refresh` |
| `buyer:cache:search:filter-catalog:version` | global catalog version int | — | bump on refresh |
| `buyer:cache:search:page:{hash}` | existing full page | 90s | existing refresh |

Catalog cache is **profile-scoped** (small, reused across many queries). Page cache remains **query-scoped**.

### 5.2 Mock API

| Key pattern | TTL | Notes |
|-------------|-----|-------|
| In-process Map or Redis (if `REDIS_URL` on mock later) | 300s | Mirror BFF shape for local parity |
| `search-page-memory-cache` | 45s | Unchanged; page includes composed `filters` |

**Refresh flow**

```text
Admin / seller publish → POST /search/v1/filters/cache/invalidate
  → clears mock catalog cache + optional page cache
BFF POST /bff/v1/search/filters/refresh
  → clears Redis catalog keys + calls mock invalidate
```

---

## 6. API surface (new / extended)

### Mock gateway

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/search/v1/filters/catalog` | List profiles (admin) |
| GET | `/search/v1/filters/catalog/:profileId` | Single profile + definitions |
| POST | `/search/v1/filters/cache/invalidate` | Ops |
| GET | `/search/v1/page` | **Extended** with `filters` module |
| GET | `/search/v1/facet-profiles` | Deprecated → alias to catalog in Phase 4 |

### BFF

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/bff/v1/search/page` | Extended response |
| GET | `/bff/v1/search/filters/catalog/:profileId` | SSR prefetch / admin |
| POST | `/bff/v1/search/filters/refresh` | Cache bust |
| GET | `/bff/v1/search` | **Phase 2:** forward full params + return `filters` or shared composer |

### Security

Add new BFF routes to `SecurityConfig` `permitAll()` for local (same as search page).

---

## 7. Mock sample data (collections + seed)

Ship JSON seed files under `buyer-web-app-api-local-mock/fixtures/search-filter-catalog/` and load via **`scripts/seed-search-filter-catalog.ts`** (or extend existing seed runner) into Mongo on stack boot / manual command.

### 7.1 Profiles to seed (3 + generic)

| profileId | Use case |
|-----------|----------|
| `generic-marketplace-v1` | Default browse / vague query |
| `furniture-seating-v1` | sofa, sectional, recliner |
| `furniture-tables-v1` | table, desk, dining |

### 7.2 Definitions to seed (full set for testing)

| id | controlType | Sample option values (ES / products) |
|----|-------------|--------------------------------------|
| `price` | `price_bands` | Profile-specific band keys |
| `brand` | `brand_multi` | ComfortCo, Woodcraft, … |
| `category` | `category_single` | Sofas, Coffee tables, … |
| `material` | `multi_select` | Leather, Fabric, Wood, Metal |
| `color` | `multi_select` | Beige, Grey, Navy, … |
| `seating_capacity` | `multi_select` | 2 Seater, 3 Seater, L-Shape |
| `table_shape` | `multi_select` | Round, Rectangular, Oval |

### 7.3 Intent rules to seed

- Keyword rules for seating / tables (mirror today’s `search-intent-resolver.ts`).
- `categoryId` prefix rules: `furniture--sofas` → seating profile.
- Default fallback → `generic-marketplace-v1`.

### 7.4 Test scenarios (QA matrix)

| # | URL | Expected profile | Visible controls |
|---|-----|------------------|------------------|
| T1 | `?q=sofa` | seating | price, brand, material, color, seating_capacity, category |
| T2 | `?q=dining+table` | tables | price, brand, material, color, table_shape, category |
| T3 | `?q=lamp` | generic | price, brand, category |
| T4 | T1 + `f.material=Leather` | seating | Leather selected; counts updated |
| T5 | T1 + `brand=ComfortCo` | seating | brand chip + ES filter |
| T6 | Invalid profile in cache | — | fallback generic + ops alert |

---

## 8. UI design

### 8.1 Components

| Component | Responsibility |
|-----------|----------------|
| `SearchFilterModule` | Renders `sections` → controls from API |
| `SearchFilterControl` | Switch on `controlType`; maps options to links |
| `SearchFilterPriceBands` | Radio group for `price` |
| `SearchFilterMultiSelect` | Checkbox list with counts |
| `SearchAppliedFilterChips` | From `filters.applied` + clear links |
| `SearchMobileFilterDrawer` | Same module, drawer shell (reuse Phase 1 drawer CSS) |

Replace direct use of `SearchFacets` in `SearchResultsView` left column in **Phase 3**.

### 8.2 SSR

- No client fetch for filter schema on first paint.
- `search/page.tsx` continues `searchPage(params)`; types gain `filters: SearchFilterModuleView`.
- Optional: stream skeleton only if `filters` null (degraded).

### 8.3 Layout

- Left: `search-results__filters` hosts **only** `SearchFilterModule` (1in page padding unchanged).
- Accessibility: `fieldset`/`legend` per control; count announced in label.

---

## 9. BFF implementation notes

1. **`SearchFilterCatalogCache`** interface + `RedisFilterCatalogCache` + `NoOp` when cache disabled.
2. **`SearchGatewayClient`**: `fetchFilterCatalog(profileId)`.
3. **`SearchMapper`**: map gateway `filters` module to view types.
4. **`SearchQueryService`**:
   - On page compose: pass through gateway (catalog resolved server-side in mock).
   - Optional: warm catalog cache when mapping response (`profileId` from intent).
5. **Degraded path fix:** `queryFromPageParams` must forward `price`, all `f.*`, and use page composer or rebuild minimal `filters` from cached catalog + query facets.

---

## 10. Mock implementation notes

1. **`search-filter-catalog-repository.ts`** — Mongo CRUD + fallback to bundled JSON if collection empty (dev-friendly).
2. **`search-filter-catalog-cache.ts`** — memory/Redis with TTL.
3. **`search-filter-module-builder.ts`** — merge catalog + ES agg results + URL parsed state → `SearchFilterModuleView`.
4. **`search-intent-resolver.ts`** — read rules from Mongo (fallback TS during Phase 0).
5. **`product-search-service.ts`** — accept `FilterDefinition[]` from catalog service instead of only `FacetProfile.facetOrder`.
6. **Routes** in `routes/search-filters.ts`.

---

## 11. Phased delivery

### Phase 0 — Contract & fixtures (no behavior change)

**Deliverables**

- This document finalized.
- TypeScript domain types in mock: `domain/search-filter-module.ts`.
- JSON fixtures under `fixtures/search-filter-catalog/*.json`.
- OpenAPI-style markdown appendix in repo (optional): field enums.
- Unit tests: URL param ↔ `paramBinding` parsing.

**Exit criteria:** Fixtures reviewed; types compile; no runtime change.

---

### Phase 1 — Mock: DB + catalog API + page `filters` payload

**Deliverables**

- Mongo collections + seed script.
- `GET /search/v1/filters/catalog/:profileId`.
- `search-filter-module-builder` wired into `search-page-service`.
- `SearchPageResponse.filters` populated; `organic.facets` still populated.
- Memory catalog cache + `POST /search/v1/filters/cache/invalidate`.
- Intent resolver reads Mongo rules with TS fallback.

**Exit criteria**

```bash
curl -s 'http://127.0.0.1:8092/search/v1/page?q=sofa' | jq '.filters.profileId,.filters.sections[0].controls[0].id'
curl -s 'http://127.0.0.1:8092/search/v1/filters/catalog/furniture-seating-v1' | jq '.definitions | length'
```

---

### Phase 2 — BFF: types, mapper, Redis catalog cache, refresh

**Deliverables**

- Gateway DTOs + `SearchFilterModuleView` in BFF.
- `RedisFilterCatalogCache` + properties `filterCatalogTtlSeconds`.
- `GET /bff/v1/search/filters/catalog/:profileId`.
- `POST /bff/v1/search/filters/refresh`.
- `/bff/v1/search/page` exposes `filters`.
- Fix degraded search to preserve filter params.

**Exit criteria**

```bash
curl -s 'http://127.0.0.1:8091/bff/v1/search/page?q=sofa' | jq '.filters.meta.catalogCache'
# Second catalog fetch shows redis hit where applicable
```

---

### Phase 3 — UI: dynamic `SearchFilterModule`

**Deliverables**

- BFF client types + `SearchFilterModule` component tree.
- Replace left-column `SearchFacets` in `SearchResultsView`.
- Mobile drawer uses same module.
- `buildSearchHref` driven by `paramKey` helpers shared with chip removal.

**Exit criteria**

- Manual: T1–T5 scenarios in browser.
- SSR HTML contains filter control labels from API.

---

### Phase 4 — Enterprise hardening

**Deliverables**

- `scripts/smoke-search-filters.sh` (profiles, controls, apply filter, cache refresh).
- Hook into `buyer-stack-rebuild-apps.sh`.
- buyer-admin read-only **Filter catalog** page (profiles + definitions).
- Deprecate `/search/v1/facet-profiles` redirect/docs.
- Remove duplicate logic from `search-facet-profiles.ts` (thin wrapper over Mongo).

**Exit criteria:** Smoke green; admin page loads catalog from BFF.

---

### Phase 5 — Live seller schema

**Deliverables**

- Seller-portal `GET /erms-product-catalog/api/v1/public/listing-filterable-fields` (+ local publish bump).
- Buyer mock `POST /search/v1/filters/sync-from-seller` — merges seller fields into Mongo catalog, bumps `catalogVersion`, invalidates caches, `putMapping` for new ES keyword fields.
- BFF `POST /bff/v1/search/filters/sync-from-seller` (proxies mock).
- Env: `SELLER_PORTAL_BASE_URL` on mock-api (optional; falls back to static registry).
- Admin catalog page shows `sellerSchema` meta after sync.

**Exit criteria**

```bash
curl -s -X POST http://127.0.0.1:8091/bff/v1/search/filters/sync-from-seller | jq '.synced,.catalogVersion'
curl -s http://127.0.0.1:8091/bff/v1/search/filters/catalog | jq '.sellerSchema'
./scripts/smoke-search-filters.sh
```

---

## 12. Observability & SLOs

| Metric | Target (local) |
|--------|----------------|
| Catalog cache hit rate | > 80% on repeat profile |
| Page SSR with filters | p95 < 800ms mock+BFF |
| ES agg failures | Degraded: show controls without counts, banner |

Log fields: `profileId`, `catalogVersion`, `catalogCacheHit`, `filterControlCount`, `correlationId`.

---

## 13. Risks and mitigations

| Risk | Mitigation |
|------|------------|
| Catalog / ES field drift | Version on profile; integration test compares definition `esField` to index mapping |
| Huge option lists | `aggSize` cap + “Show more” client Phase 4 |
| Double cache staleness | Invalidate catalog + page on schema change |
| UI special cases return | Ban facet id switches in UI; eslint rule optional |
| BFF degraded drops filters | Phase 2 explicit param forwarding |

---

## 14. File map (planned)

```text
buyer-web-app-api-local-mock/
  fixtures/search-filter-catalog/
  scripts/seed-search-filter-catalog.ts
  src/domain/search-filter-module.ts
  src/db/search-filter-catalog-repository.ts
  src/services/search-filter-catalog-cache.ts
  src/services/search-filter-module-builder.ts
  src/services/search-intent-rules-service.ts
  src/routes/search-filters.ts

buyer-web-app-bff-v1/
  .../application/search/FilterCatalogCache.java
  .../application/search/RedisFilterCatalogCache.java
  .../integration/search/SearchFilterGatewayClient.java
  .../api/controller/SearchFilterController.java

buyer-web-app-ui-v1/
  src/features/search/filters/SearchFilterModule.tsx
  src/features/search/filters/*.tsx
  src/lib/bff/search/filter-types.ts

scripts/smoke-search-filters.sh
```

---

## 15. Implementation order checklist

Use this as the phase gate checklist when implementing:

- [x] Phase 0: fixtures + types committed
- [x] Phase 1: Mongo seeded; page API returns `filters`
- [x] Phase 2: BFF Redis + refresh + degraded fix
- [x] Phase 3: UI module live on `/search`
- [x] Phase 4: smoke + admin + deprecation
- [x] Phase 5: seller live schema (optional)

---

## 16. Appendix — mapping today → target

| Today | Target |
|-------|--------|
| `FacetProfile.facetOrder` | `search_filter_profiles.definitionIds` + `search_filter_definitions` |
| `LISTING_FILTERABLE_FIELDS` | Rows in `search_filter_definitions` |
| `search-intent-resolver.ts` rules | `search_intent_rules` collection |
| `SearchFacets.tsx` switch on id | `SearchFilterControl` switch on `controlType` |
| `organic.facets` | `filters.sections[].controls[].options` (+ applied chips) |

When Phase 3 ships, treat **`filters`** as the sole source for the left panel; keep **`organic.facets`** one release for backward compatibility and diff testing.
