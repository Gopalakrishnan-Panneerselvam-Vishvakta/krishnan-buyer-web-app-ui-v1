# Furniture premium experience — enterprise redesign plan

**Status:** Phases 0–7 complete (2026-07-23). See `CATEGORIES-EXPERIENCE-CATALOG.md` § CX3 premium addendum.

**Scope:** L1 hub `furniture-home-and-office` + **10 L2 collection chapters** (sofas … furniture-accessories).  
**Out of scope (later):** L3 PLP/guided pages unless noted in Phase 6.  
**Data contract (unchanged):** UI → BFF → mock/API → **Mongo** (`products`, `category_mood_catalog`, `category_page_content`, `categories`) → **Elasticsearch** (search rails + signature query). No fake product arrays in the UI.

**Design north star:** Enterprise-grade layout (clear hierarchy, trust, density control), **feel-good mood** (warm amber palette, human copy, breathing space), dynamic shelves from catalogue truth.

---

## URLs in scope (11 experience pages)

| Page | Path |
|------|------|
| L1 hub | `/categories/furniture-home-and-office` |
| L2 | `/categories/furniture-home-and-office/{sofas,seating,tables,tv-units,wardrobes,cabinets-and-storage,office-furniture,outdoor-furniture,entryway-furniture,furniture-accessories}` |

**Route / resolver:** No new routes — extend existing `[...slug]/page.tsx`, `DepartmentHubView`, `CategoryChapterTemplate`, mock `category-experience-resolver.ts`.

---

## Current baseline (reuse, don’t fork)

| Layer | What exists |
|-------|-------------|
| UI kit | `department-experience/*`, tokens in `department-experience-tokens.css` |
| Theme | `themes/l1/furniture-home-and-office.theme.ts`, registered in `l1Hubs.ts` |
| Art | `public/assets/categories-experience/furniture-home-and-office/**` (generator placeholders) |
| Mongo | 11 mood docs + 11 page_content docs (seed scripts) |
| Products | Mood `primaryQuery` → L3 codes → Mongo `products.categoryIds`; search rails → ES |
| Smoke | `./scripts/smoke-categories-experience.sh` (L1 hub marker); extend for furniture L2 |

---

## Premium design system (lock in Phase 0)

| Token | Furniture lock |
|-------|----------------|
| Accent | `#b45309` (amber) — keep CX0 |
| Soft | `#fef3c7`, hero gradients amber → white |
| Typography | Hub: editorial headline + restrained body; rails: strong section titles |
| Layout | Max readable width, consistent `page-shell` gutters, no clutter bands |
| Motion | Subtle hover on mosaic tiles + product cards only |
| Mood copy | “Warm wood, honest comfort” — per-collection one-line **feeling** in hero |
| Imagery | **Premium SVG** (Phase 4): room vignettes + product silhouettes, not flat slug labels |

**Enterprise checks:** SSR landmarks (`data-department-hub`, `data-department-chapter-*`), breadcrumb, empty-state copy, rail skeletons, a11y contrast on amber CTAs.

---

## Phase 0 — Decisions & inventory ✅ (complete)

**Status:** Locked 2026-07-23. Code: `buyer-web-app-ui-v1/src/features/catalogue/department-experience/furniture/furniturePremiumLock.ts`  
**Validate:** `pnpm catx:furniture:p0:validate` (mock-api; stack up)

- [x] **Design system** — amber `#b45309`, warm tone, premium SVG vignettes, no ServiceStrip (removed globally; stay off).
- [x] **10 L2 hero + feeling lines** — in `FURNITURE_PREMIUM_COLLECTIONS` (same file).
- [x] **Signature rail** — **Keep** `theme-es-search` with `q=sofa` through Phase 4; optional L1 mood rail in Phase 5 (`FURNITURE_SIGNATURE_RAIL_LOCK`).
- [x] **Rail inventory** — all 10 L2 chapters: 3 rails × **12 products** each on mock + BFF primary rail (Mongo L3 + ES secondary).
- [x] **Hub mosaic** — 10 subsections from experience API; signature ES organic total **1058** for `sofa` (local).

**Exit criteria met** — proceed to Phase 1 + 4.

---

## Phase 1 — Premium L1 hub shell (1 day)

**Goal:** Hub feels flagship without breaking shared components.

**UI**

- [x] `DepartmentHero`: premium layout — split hero (copy + art), partner/trust micro-line optional, stronger CTA hierarchy.
- [x] `SubsectionMosaic`: larger tiles, collection **feeling** subtitle, hover elevation, lazy SVG backgrounds.
- [x] `DepartmentSignatureRail`: premium section header + card grid alignment with home product rails.
- [x] `department-experience-tokens.css`: furniture hub spacing scale (`.dept-hub--premium` or `data-l1="furniture-home-and-office"` scoped rules).

**Data**

- [x] Still `getCategoryExperiencePage(l1)` for mosaic subsections; theme from `l1Hubs`.

**Verify:** `curl` UI SSR contains `data-department-hub="furniture-home-and-office"`; visual review on `:3000`.

---

## Phase 2 — Premium L2 chapter template (1–1½ days)

**Goal:** All 10 chapters share one elevated template; content differs via API.

**UI**

- [x] `CategoryChapterHero`: full-bleed collection hero SVG, mood tone badge, dual CTAs (shop collection + browse L3).
- [x] `CategoryMoodRail` / `CategoryProductRail`: enterprise card density, price/rating row, sponsored slot unchanged if present.
- [x] `CategoryRelatedSubsections`: visual parity with mosaic chips.
- [x] Chapter empty states: “We’re refreshing this shelf” + link to L1 hub.

**Data**

- [x] `getCategoryExperiencePage(l1, l2)` — products embedded in response (no client-side ES per rail).

**Verify:** Sample chapters `sofas`, `office-furniture`, `outdoor-furniture` in browser + smoke markers.

---

## Phase 3 — Mongo content & mood refresh (1 day)

**Goal:** Words and queries match premium positioning; rails stay dynamic.

**Mock / scripts**

- [x] Update builders: `category-mood-catalog-build.ts` (furniture tone `warm`, per-L2 `primaryQuery` L3 codes).
- [x] Update `category-page-content-v1` seed payloads: hero titles, SEO, fallback rails.
- [x] Reseed: `pnpm catx:mood:seed`, `pnpm catx:content:seed` (or workspace script equivalents).
- [x] BFF cache refresh endpoint in smoke.

**Admin (optional same phase)**

- [ ] `buyer-admin-v1` CategoryPageEditor — verify furniture docs editable. _(N/A: admin edits legacy category merchandising, not `category_page_content` Mongo.)_

**Exit:** 11 Mongo mood + 11 content docs; validate scripts green. (`pnpm catx:furniture:p3:validate`)

---

## Phase 4 — Premium SVG art pack (1–1½ days)

**Goal:** Replace generator placeholders with **furniture-specific** dummy SVGs (enterprise look).

**Deliverables** (under `public/assets/categories-experience/furniture-home-and-office/`):

| Asset | Count |
|-------|--------|
| `hero-bg.svg` | 1 |
| `tile-bg.svg` | 1 |
| `collections/{slug}-bg.svg` | 10 |
| `collections/{slug}-hero.svg` | 10 |

**Approach**

- [x] New script `generate-furniture-premium-art.mjs` (or extend `generate-department-experience-art.mjs` with `premium: true` furniture profile).
- [x] Point `category_page_content.hero.imageUrl` at new paths where used.
- [x] Rebuild UI Docker image.

**Note:** SVG only until real photography pipeline exists; align silhouettes with collection (sofa, desk, wardrobe, etc.).

---

## Phase 5 — Product & search merchandising (1 day)

**Goal:** Every chapter shows **live** products from Mongo/ES; hub signature rail credible.

- [x] Audit sample catalogue: SKUs with L3 codes under each furniture L2; reindex ES if needed (`catalogue-sample` / reindex scripts).
- [x] Fix empty rails in resolver fallbacks only where data truly missing (prefer data fix over silent L1 bleed).
- [x] Hub signature rail: align query with merchandising (`sofa` / `theme-es-search-q-sofa` — documented in lock + `validate-furniture-premium-phase5.ts`).
- [x] Add smoke: BFF `furniture-home-and-office/sofas` returns non-empty rail products (mirror electronics `televisions` check).

**Exit:** `./scripts/smoke-categories-experience.sh` includes furniture L2 product assertion. (`pnpm catx:furniture:p5:validate`)

---

## Phase 6 — L3 / PLP polish (optional, ½–1 day)

**Goal:** Deep links from chapters don’t feel like a different product.

- [x] Chapter CTAs to representative L3 paths (manifest leaves).
- [x] Optional: `?plp=1` styling consistency with chapter tone (scoped breadcrumb back-link).
- [x] Not a full PLP redesign unless requested.

---

## Phase 7 — Hardening & docs (½ day)

- [x] Update `CATEGORIES-EXPERIENCE-CATALOG.md` § Furniture with premium flag + art paths.
- [x] `./scripts/buyer-stack-rebuild-apps.sh`
- [x] Full smoke: categories + category-experience furniture paths (`./scripts/smoke-furniture-premium-experience.sh`).
- [x] Quick a11y pass: headings order, focus rings on mosaic links.

---

## Validation & smoke (post rollout)

| Check | Command |
|-------|---------|
| Full furniture premium | `./scripts/smoke-furniture-premium-experience.sh` |
| Categories CX18 + furniture | `./scripts/smoke-categories-experience.sh` |
| Phase 0 rails | `cd buyer-web-app-api-local-mock && pnpm catx:furniture:p0:validate` |
| Phase 3 Mongo copy | `pnpm catx:furniture:p3:validate` |
| Phase 5 merchandising | `pnpm catx:furniture:p5:validate` |
| Phase 4 art | `cd buyer-web-app-ui-v1 && pnpm catx:furniture:art:validate` |
| Stack deploy | `./scripts/buyer-stack-rebuild-apps.sh` |

---

## Execution order (recommended)

```
Phase 0 → Phase 4 (art can parallel Phase 1 UI) → Phase 1 → Phase 2 → Phase 3 → Phase 5 → Phase 7 → Phase 6 optional
```

**First coding slice after Phase 0 sign-off:** Phase 1 + Phase 4 in parallel (visual impact on hub immediately).

---

## Appendix A — L2 slugs (manifest)

`sofas`, `seating`, `tables`, `tv-units`, `wardrobes`, `cabinets-and-storage`, `office-furniture`, `outdoor-furniture`, `entryway-furniture`, `furniture-accessories`

## Appendix B — Key files

| Area | Path |
|------|------|
| Route | `buyer-web-app-ui-v1/src/app/categories/[...slug]/page.tsx` |
| Hub | `.../department-experience/DepartmentHubView.tsx` |
| Chapter | `.../CategoryChapterTemplate.tsx` |
| Theme | `.../themes/l1/furniture-home-and-office.theme.ts` |
| BFF client | `.../lib/bff/catalogue/client.ts` |
| Resolver | `buyer-web-app-api-local-mock/src/services/category-experience-resolver.ts` |
| Mood rails | `.../category-experience-mood-rails.ts` |
| Premium lock (UI) | `.../furniture/furniturePremiumLock.ts` |
| Premium lock (Mongo) | `buyer-web-app-api-local-mock/scripts/furniture-premium-content-lock.ts` |
| Premium art | `buyer-web-app-ui-v1/scripts/generate-furniture-premium-art.mjs` |
| Manifest | `.../fixtures/categories-experience/categories-experience-v1.manifest.json` |

## Appendix C — Phase 0 rail inventory (local stack, 2026-07-23)

Each L2: `mood-primary` (Mongo category L3 codes), `secondary-sibling`, `secondary-search` (ES) — **12 items** per rail on mock and BFF.

| slug | mock primary | bff primary |
|------|-------------|-------------|
| sofas | 12 | 12 |
| seating | 12 | 12 |
| tables | 12 | 12 |
| tv-units | 12 | 12 |
| wardrobes | 12 | 12 |
| cabinets-and-storage | 12 | 12 |
| office-furniture | 12 | 12 |
| outdoor-furniture | 12 | 12 |
| entryway-furniture | 12 | 12 |
| furniture-accessories | 12 | 12 |

Hub signature: `GET /bff/v1/search?q=sofa` → organic total **1058**.

Re-run: `cd buyer-web-app-api-local-mock && pnpm catx:furniture:p0:validate`
