# Category PLP discovery — enterprise build plan

**Status:** **Complete (Phases 0–7).** Category PLP discovery program shipped behind `NEXT_PUBLIC_CATEGORY_DISCOVERY_PAGE=1`.

**Problem:** Classic category PLP (`/categories/...`) collapses when `products.total === 0`: ghost filter column, no sponsored band, oversized empty well, merchandising below the fold. Search (`/search`) already composes **filters + sponsored + organic** from one page API.

**Goal:** Every category discovery surface matches search-grade layout—even at zero organic hits—with **100% dynamic** payloads from gateway/BFF (Mongo, ES, campaigns, merchandising). No hard-coded facet lists or product shelves in the UI.

**Related:** `SEARCH-FILTER-MODULE-PLAN.md`, `SHOP-BY-CATEGORIES-EXPERIENCE-PLAN.md`, `BUYER-STACK.md`, **`CATEGORY-PLP-MERCH-FOOTER-PLAN.md`** (below-fold PLP footer band).

---

## Phase 0 — Parity matrix & contract ✅

| Deliverable | Location |
|-------------|----------|
| This plan (phases 0–7) | `CATEGORY-PLP-DISCOVERY-PLAN.md` |
| Gateway domain types | `buyer-web-app-api-local-mock/src/domain/category-discovery-page.ts` |
| UI/BFF TypeScript types | `buyer-web-app-ui-v1/src/lib/bff/catalogue/category-discovery-types.ts` |
| BFF Java records | `CatalogueResponses.CategoryDiscoveryPageResponse` (+ nested) |
| Contract tests (shape only) | `buyer-web-app-api-local-mock/tests/category-discovery-page.contract.test.ts` |
| OpenAPI fragment | `docs/category-discovery-openapi.yaml` |

**Contract version:** `1` (`meta.contractVersion`).

**Endpoints (specified, not implemented until Phase 2):**

| Layer | Method | Path |
|-------|--------|------|
| Mock gateway | GET | `/catalogue/v1/categories/discovery-page` |
| BFF | GET | `/bff/v1/categories/discovery-page` |

Query params inherit **`CategoryPageQuery`**: `path`, `page`, `pageSize`, `sort`, `preview`, `f.{facetId}=…`. Optional Phase 2+: `shopper`, `ab` (parity with search).

Legacy **`GET /bff/v1/categories/page`** remains until UI migrates; discovery response is a **superset** composable from the same resolver inputs.

---

### Route / page parity matrix

| Buyer route | UI entry | Primary API today | `meta.routeKind` | Discovery shell required? |
|-------------|----------|-------------------|------------------|-------------------------|
| `/categories` | `CategoryIndexView` | `/categories/index` | `index` | No (index has own compact header) |
| `/categories/{l1}` premium hub | `DepartmentHubView` | `/categories/experience/pages/{l1}` | `experience_hub` | No (hub mosaic + rail) |
| `/categories/{l1}` classic | `CategoryPageView` department | `/categories/page` | `department_landing` | **Yes** (promo + filters + grid/preview) |
| `/categories/{l1}/{l2}` premium | `CategoryChapterTemplate` | experience pages | `experience_chapter` | Partial (chapter rails; `?plp=1` → classic) |
| `/categories/{l1}/{l2}` guided | `GuidedCategoryView` | `/categories/page` | `guided_collection` | **Yes** |
| `/categories/.../{l3+}` PLP | `CategoryPageView` plp | `/categories/page` | `leaf_plp` | **Yes** (primary fix target) |
| `/categories/{l1}/{l2}?plp=1` | `CategoryPageView` + return bar | `/categories/page` | `classic_plp_escape` | **Yes** |

---

### UI region parity (search vs category discovery)

| Region | Search reference | Category today | Category discovery target |
|--------|------------------|----------------|---------------------------|
| Compact intro | Query + intent chip | `CategoryPageHeader` (long copy) | `merchandising.header` (compact; long body in `sections` only) |
| Top monetization | `SearchSponsoredZone` | None on PLP | `sponsored` (reuse `SponsoredZoneView`) |
| Left filters | `SearchFilterModule` | `CategoryFacetPanel` (empty when no products) | `filters` module **always** when profile exists |
| Toolbar | `SearchToolbar` | `CategoryPlpControls` | Same row; hide pagination when `organic.total === 0` |
| Main grid | `ProductHitGrid` | `ProductCard` grid / dashed empty | `organic.items` + `emptyState` card |
| Zero-hit shelves | N/A (link to `/categories`) | None | `fallbackRails[]` (dynamic) |
| Below fold | — | buyingGuide, FAQ, trust (legacy) | **`plpFooterSections`** in column-aligned **`#merch-footer`** (`relatedCategories` → `faq` → `editorial`; buying guide landing-only). See **`CATEGORY-PLP-MERCH-FOOTER-PLAN.md`**. |

---

### Dynamic data rules (all phases)

| Field | Source | Forbidden in UI |
|-------|--------|-----------------|
| `organic.items` | Mongo / ES via resolver | Static product arrays |
| `filters` | Filter catalog profile scoped by `context.categoryId` | Hard-coded facet IDs |
| `sponsored` | Campaign service / Mongo (`categoryId`, path, query) | L1-only promo fixtures on PLP |
| `fallbackRails` | Resolver (parent L2, siblings, ES shelf, bestsellers) | Empty page with FAQ only |
| `merchandising.*` | `category_merchandising` or resolver fallback flags | Boilerplate `longDescription` in production |
| `emptyState` | CMS + `meta.emptyReason` | Single message “No products match your filters” when no filters applied |

---

### `meta.emptyReason` (canonical)

| Value | Meaning | UI behaviour |
|-------|---------|--------------|
| `none` | Hits available | Standard grid |
| `no_inventory` | Category resolved; zero SKUs in scope | Empty card + **fallbackRails** + filters still navigational |
| `filters_too_narrow` | SKUs exist but facet filter excludes all | Clear-filters CTA + chips |
| `category_unpublished` | Taxonomy node not shoppable | 404 or gated message (product decision) |

---

## Phase 1 — Catalogue data integrity ✅ (complete)

- **L3 → bucket map:** `data/catalogue/category-l3-product-buckets.json` (regenerate via `pnpm catalogue:inventory:export`).
- **`productBucketCode`** on each row in `category-inventory-full.json`.
- **Sample products:** alias L3 codes added to `categoryIds` on regenerate (`pnpm catalogue-sample:generate`).
- **Runtime:** `category-page-resolver` expands query codes using the map (belt + suspenders before reseed).
- **Validate (files):** `pnpm catalogue-discovery:phase1:validate`
- **Validate (Mongo):** `MONGODB_URI=... pnpm catalogue-discovery:coverage` (after `catalogue-sample:seed` + reindex).

**Reseed runbook after pulling Phase 1:**

```bash
cd buyer-web-app-api-local-mock
pnpm catalogue:inventory:export
pnpm catalogue-sample:generate
MONGODB_URI=mongodb://127.0.0.1:27017/buyer_catalogue pnpm catalogue-sample:seed
pnpm catx:mood:seed && pnpm catx:content:seed   # if experience copy stale
```

Then rebuild buyer stack for mock API + ES reindex (`curl -X POST http://127.0.0.1:8092/search/v1/reindex`).

**Exit criteria (verified):** `catalogue-discovery:phase1:validate` ok; Mongo `catalogue-discovery:coverage` — 1050 L3, 0 empty; spotlight PLPs (coffee-table-sets, sofa-cum-beds) return `products.total > 0` on legacy `/categories/page`.

---

## Phase 2 — Composed discovery API (mock + BFF) ✅

- **`resolveCategoryDiscoveryPage`** — `src/services/category-discovery-page-resolver.ts` (legacy page + filter module + sponsored + ES organic + fallback rails).
- Mock **`GET /catalogue/v1/categories/discovery-page`** returns **200**.
- BFF **`GET /bff/v1/categories/discovery-page`** pass-through + Redis cache + feature flags (`eythal.buyer-bff.category-discovery.*`).
- **Validate:** `pnpm catx:discovery:p2:validate` (unit); `pnpm catalogue-discovery:phase2:validate` (live mock, after stack up).

**Exit criteria:** zero-hit path (`f.brand=__no_such_brand__` on coffee-table-sets) → `filters_too_narrow`, non-null `filters`, and (`sponsored` OR `fallbackRails.length > 0`).

---

## Phase 3 — UI discovery shell ✅

- **`CategoryDiscoveryView`** + **`CategoryDiscoveryShell`** — compact header → sponsored → filters | toolbar + grid/empty → fallback rails → sections.
- Reuses **`SearchFilterModule`**, **`SearchSponsoredZone`**, **`search-results`** layout CSS (search parity at 1280px).
- No ghost sidebar: filter column hidden when filter module has zero controls (legacy facets fallback otherwise).
- **Flag:** `NEXT_PUBLIC_CATEGORY_DISCOVERY_PAGE=1` → BFF `/categories/discovery-page` (enabled in local `Dockerfile.local` + `docker-compose.buyer-local.yml`).

**Exit:** PLP/guided classic routes render discovery shell when flag on; zero-hit uses card + rails (not full-viewport dashed well).

---

## Phase 4 — Zero-hit UX ✅

- **`CategoryDiscoveryEmptyWell`** — `data-empty-reason`, copy from `emptyState` + `meta.emptyReason`, clear/search/parent CTAs, applied filter chips, related category chips from `context.children`.
- **`categoryZeroHitStatLine`** in compact header when `organic.total === 0`.
- Hide top **`CategoryChildChips`** when zero organic (avoid duplicate with empty well).
- **`category_zero_results`** analytics includes optional `emptyReason`.
- Pagination hidden when `total === 0` (Phase 3).
- **Validate:** `pnpm catalogue-discovery:phase4:validate` (mock emptyState); **`scripts/smoke-category-discovery.sh`** (API + UI markers).

**Exit:** Narrow filter on coffee-table-sets → `filters_too_narrow`, empty well with search CTA, fallback rails when enabled.

---

## Phase 5 — Media & campaigns ✅

- **`search_ad_campaigns`** Mongo collection + `pnpm search-ads:seed` (auto-seed on empty collection at mock startup).
- **`selectCategoryAdCampaign`** + `placement: 'category'` → `slotId: category_top_hero` (taxonomy `match.categoryIds`, not query-string-only).
- Campaign **`mediaUrl`** flows to **`SearchSponsoredZone`** on category PLP.
- Catalogue sample generator validates product image URLs are absolute site paths (`/`).
- **Validate:** `pnpm catx:discovery:p5:validate`; `pnpm catalogue-discovery:phase5:validate` (live mock + optional Mongo).

**Exit:** coffee-table-sets discovery → `sponsor-tables-woodcraft`, non-null `mediaUrl`, sponsored SKUs with thumbnails.

---

## Phase 6 — Merchandising admin ✅

- **buyer-admin** `/categories` — draft / publish via BFF `PUT|POST /bff/v1/admin/categories/{code}/merchandising*`.
- Discovery **`meta.fallback`** mirrors legacy page flags; **`meta.merchandisingStatus`** (`none` | `draft` | `published`).
- **`CategoryDiscoveryAnalytics`** → `trackCategoryFallbackUsage` on `fallback.*`.
- BFF invalidates **category discovery Redis cache** on merchandising save/publish/unpublish.
- **Validate:** `pnpm catx:discovery:p6:validate`; `pnpm catalogue-discovery:phase6:validate` (admin publish → discovery heading + fallback flags).

**Exit:** Publish custom intro for coffee-table-sets → discovery shows heading, `usedFallbackIntro: false`, `merchandisingStatus: published`.

---

## Phase 7 — QA & definition of done ✅

- **`scripts/smoke-category-discovery.sh`** — CD0–CD7: phases 2–7 validators + UI markers (discovery shell, sponsored, zero-hit, filters at zero hits, **PLP merch footer** / `plpFooterSections`).
- **`scripts/smoke-categories-experience.sh`** — `?plp=1` escape routes assert discovery shell; runs full discovery smoke at end.
- **`pnpm catalogue-discovery:phase7:validate`** — BFF/mock parity, spotlight PLP inventory, zero-hit navigable filters, optional `MONGODB_URI` coverage.
- **`pnpm catx:discovery:p7:validate`** — aggregated discovery unit tests.

**100% fix checklist:**

- [x] No ghost “Filter by” column (filter module or legacy facets at zero hits)
- [x] Top sponsored/promo on L2/L3 when enabled
- [x] Filters or navigational substitute at zero hits
- [x] All shelves from BFF (`fallbackRails` / sponsored)
- [x] Inventory coverage for spotlight leaves (+ optional full L3 Mongo coverage)
- [x] Smokes green on buyer stack (`./scripts/smoke-category-discovery.sh`)

**Runbook:**

```bash
./scripts/buyer-stack-rebuild-apps.sh
./scripts/smoke-category-discovery.sh
# or full categories + discovery:
./scripts/smoke-categories-experience.sh
```

---

## Migration notes

1. Ship Phase 2 API behind flag; UI stays on `/categories/page`.
2. Phase 3 dual-read: prefer `discovery-page` when flag on.
3. Remove `organic.legacyFacets` after one release with filter module at 100% traffic.
