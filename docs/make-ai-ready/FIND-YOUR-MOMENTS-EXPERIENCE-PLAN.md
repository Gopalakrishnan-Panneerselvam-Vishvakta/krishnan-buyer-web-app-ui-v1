# Find Your Moments — Enterprise experience build plan (Phases 1–20)

**Program:** Shop-by-life-moment on Eythal (165 URLs: 1 program hub + 15 L1 hubs + 150 L2 chapters).  
**Infra status:** Catalog, Mongo seeds, mock/BFF page API, basic SSR, and smoke are **done** (see `MOMENTS-CATALOG.md` P0–P5).  
**Experience Phase 0 (XP0):** **Done** — shared kit under `src/features/moments/experience/` + enterprise program hub `/moments`.  
**Experience Phase 1 (XP1):** **Done** — themed L1 hub **`new-home`**.  
**Experience Phase 2 (XP2):** **Done** — themed L1 hub **`wfh`**.  
**Experience Phase 3 (XP3):** **Done** — themed L1 hub **`festive-spiritual`**.  
**Experience Phase 4 (XP4):** **Done** — themed L1 hub **`kids-play-study`**.  
**Experience Phase 5 (XP5):** **Done** — themed L1 hub **`gifting`**.  
**Experience Phase 6 (XP6):** **Done** — themed L1 hub **`refresh-room`**.  
**Experience Phase 7 (XP7):** **Done** — themed L1 hub **`hosting`**.  
**Experience Phase 8 (XP8):** **Done** — themed L1 hub **`sleep-better`**.  
**Experience Phase 9 (XP9):** **Done** — themed L1 hub **`home-gym`**.  
**Experience Phase 10 (XP10):** **Done** — themed L1 hub **`smarter-appliances`**.  
**Experience Phase 11 (XP11):** **Done** — themed L1 hub **`kitchen-upgrade`**.  
**Experience Phase 12 (XP12):** **Done** — themed L1 hub **`small-space`**.  
**Experience Phase 13 (XP13):** **Done** — themed L1 hub **`new-baby`**.  
**Experience Phase 14 (XP14):** **Done** — themed L1 hub **`housewarming-gifts`**.  
**Experience Phase 15 (XP15):** **Done** — themed L1 hub **`balcony-outdoor`** — **all 15 L1 hubs themed**.  
**Experience Phase 16 (XP16):** **Done** — L2 **`MomentChapterTemplate`**.  
**Experience Phase 17 (XP17):** **Done** — **`moment_mood_catalog`** (165) + **`moment_design_inventory`** (150) seeds + `pnpm moments:mood:validate`.  
**Experience Phase 18 (XP18):** **Done** — mood catalog wired in resolver + BFF/UI `moodProfile` (Section 5 Phase 19).  
**Experience Phase 19 (XP19):** **Done** — enterprise QA: expanded smoke, BFF mood version cache, manifest BFF crawl (Section 5 Phase 20).  
**Experience Phase 20 (XP20):** **Done** — production SEO, a11y landmarks, tree/manifest alignment.  
**Program hub redesign (XP21):** **Reverted** — bento experiment removed; `/moments` uses pre-XP21 program hub. See [`FIND-YOUR-MOMENTS-PROGRAM-HUB-REDESIGN.md`](FIND-YOUR-MOMENTS-PROGRAM-HUB-REDESIGN.md) before retry.

**Canonical spec:** [`MOMENTS-CATALOG.md`](MOMENTS-CATALOG.md) · **Manifest:** `buyer-web-app-api-local-mock/fixtures/moments/moments-v2.manifest.json`

---

## 1. Experience architecture (three tiers)

| Tier | Route | Count | Design intent | Product source |
|------|--------|------:|---------------|----------------|
| **A — Program hub** | `/moments` | 1 | Feel-good “front door”: all **15 life themes**, each exposing **10 chapters** (from manifest). Home-like hero + card grids. | Curated rails + links only; optional “editor’s picks” per L1 |
| **B — L1 themed hub** | `/moments/{l1Code}` | 15 | **Individual feel** per life moment (palette, hero art, copy, chapter grid styling). Same **layout contract** as home (hero band → chapter mosaic → 1–2 signature rails). | Primary L1 mood query + category rails from `moment_page_content` |
| **C — L2 mood chapter** | `/moments/{l1Code}/{l2Slug}` | 150 | **One shared enterprise template**; mood comes from **data** (tokens, hero, rail titles), not 150 bespoke layouts. | Rails resolved from chapter `kind` + **mood query** (search / category / product_ids) |

**Principle:** Design **16 unique surfaces** (1 program + 15 L1) + **1 chapter template** × 150 moods — not 165 custom pages.

---

## 2. Design standards (align with Eythal home)

Reuse patterns from `buyer-web-app-ui-v1/src/features/home/` and category experience tokens (`ceTokens`):

| Home pattern | Moments use |
|--------------|-------------|
| `HeroStoryGrid` / hero slides | L1 hero (image + eyebrow + H1 + CTA to `explore` chapter) |
| `ShopCardsGrid` / department cards | Program hub: 15 L1 cards; L1 hub: **10 chapter tiles** with per-chapter art + micro-copy |
| `OneRowOneMood` | L1 “signature rail” + L2 primary product row |
| `EythalStoryBand`, `ServiceStrip` | Optional trust / delivery band on program hub |
| `ScrollCarousel` + `ProductCard` | All product rails (same as PLP/search) |
| `max-w-[1600px]`, soft gradients, ring shadows | Page shell (already on moments routes) |

**Shared UI kit (build once in Phase 1):**

```
src/features/moments/experience/
  MomentExperienceShell.tsx      # width, breadcrumbs, SEO band
  MomentProgramHero.tsx          # tier A
  MomentL1Hero.tsx               # tier B — theme prop
  MomentChapterMosaic.tsx        # 10 tiles — theme + chapter mood tokens
  MomentChapterTemplate.tsx      # tier C — single SSR layout
  MomentMoodRail.tsx             # wraps ProductCard row + mood header
  themes/
    registry.ts                  # l1Code → ThemeTokens
    tokens.ts                    # CSS vars: --moment-accent, --moment-hero-gradient, etc.
    l1/new-home.theme.ts         # per-L1 (added in Phases 1–15)
  mood/
    types.ts                     # MoodProfile (query, tone, rail labels)
    resolveMood.ts               # chapter code → MoodProfile (Phase 17+)
```

**Feel-good copy:** Warm, second-person, short subtitles; avoid “situation/problem” language — use **moment / chapter / curated for you** (see `FIND_YOUR_MOMENTS_LABEL` in UI + mock seeds).

---

## 3. Data model extensions (Mongo + fixtures)

Keep existing collections; **extend** for experience + inventory.

### 3.1 `moments` (nav tree) — add optional fields

| Field | L1 | L2 | Purpose |
|-------|----|----|---------|
| `themeId` | ✓ | inherit L1 | Links to theme registry (`new-home`, `wfh`, …) |
| `moodId` | — | ✓ | Stable mood key for queries + design (`explore`, `living-room-starters`, …) |
| `moodQuery` | ✓ default | ✓ override | Search q or category codes for primary rail |
| `moodTone` | — | ✓ | `warm` \| `calm` \| `festive` \| `active` \| `compact` … drives gradient + icon |
| `heroImageKey` | ✓ | optional | Asset under `/assets/moments/...` |
| `chapterTileImageKey` | — | ✓ | Mosaic tile art |

Seed via updated `seed-moments.ts` + manifest v3 (or sidecar `moments-v2-experience.overlay.json` validated in CI).

### 3.2 `moment_page_content` — extend hero + rails

| Field | Purpose |
|-------|---------|
| `hero.imageUrl` | L1/L2 hero (required for themed hubs) |
| `experience.moodProfileId` | Join to mood catalog |
| `experience.railLayout` | `standard` \| `compact` \| `gift-forward` |
| `rails[].moodLabel` | Display-only rail title override |

### 3.3 **New:** `moment_mood_catalog` (design + query inventory)

One document per **L2 chapter** (150) + optional **L1 default** (15).

```typescript
type MomentMoodCatalogDoc = {
  moodId: string;              // e.g. "new-home--explore"
  momentCode: string;          // matches moments.code
  locale: "en-GB";
  tone: string;
  primaryQuery: { type: "search"; q: string } | { type: "category"; codes: string[] };
  secondaryQueries: Array<{ id: string; title: string; source: MomentProductRailSource }>;
  design: {
    heroGradient: string;      // tailwind token names or CSS
    accent: string;
    tileIcon?: string;
    sampleProductIds: string[]; // design-time fixtures (Phase 18)
  };
  status: "draft" | "published";
  updatedAt: string;
};
```

### 3.4 **New:** `moment_design_inventory` (products you can *see* in dev)

Curated list so every mood rail is non-empty even when ES is thin:

```typescript
type MomentDesignInventoryDoc = {
  moodId: string;
  productIds: string[];        // must exist in `products` collection
  pinnedRailIds: string[];     // optional rail id → ids map
  source: "moment-design-inventory-v1";
};
```

**Seed commands (to add in Phase 18):**

```bash
pnpm moments:mood:seed          # mood catalog from manifest + MOMENTS-CATALOG tables
pnpm moments:inventory:seed     # product_ids per mood (from category/search sampling script)
pnpm moments:mood:validate
```

**Runtime resolution order (Phase 17–19):**

1. `moment_mood_catalog.primaryQuery` → search/category PLP  
2. Else `moment_page_content.rails`  
3. Else `moment_design_inventory.productIds` (dev/demo fallback, logged in ops)

---

## 4. API / BFF (minimal churn)

| Endpoint | Change |
|----------|--------|
| `GET /bff/v1/moments/pages/:l1` | Response adds `theme`, `chapters[]` with `moodTone`, `tileImageUrl`, `moodQuery` summary |
| `GET /bff/v1/moments/pages/:l1/:l2` | Response adds `moodProfile` block for chapter template |
| `GET /bff/v1/moments/program` (optional) | Single payload for `/moments` hub: 15 L1 + nested 10 chapters + hero config |
| Mock | Same under `/catalogue/v1/moments/...`; mood catalog read from Mongo |

No new Elasticsearch index required: moods use existing **product search** + **category PLP** paths (already in `moment-page-resolver.ts`).

---

## 5. Phase sequence (1–20)

Phases are **Experience Phases (XP)** — separate from completed infra P0–P5.

### Overview

| Phase | Focus | Primary deliverable |
|------:|--------|---------------------|
| **1** | Platform + program hub | Shared kit + **`/moments`** feel-good main page (15 sections × 10 subsections) |
| **2–16** | L1 themed hubs | **One phase = one L1 hub** (15 hubs total) |
| **17** | L2 template | Single **chapter SSR template** (all 150 URLs) |
| **18** | Mood + inventory data | `moment_mood_catalog` + **design inventory** seeds |
| **19** | Query integration | Mood → search/category resolver wired for all 150 chapters |
| **20** | Rollout & QA | Smokes, perf, docs, BFF cache, content ops |

> **Note:** Phases **2–16** are the **15 L1 main pages** (one life theme per phase). Phase **1** is the **program hub** plus the shared design system they all reuse.

---

### Phase 1 — Platform + program hub (`/moments`)

**Goal:** Enterprise feel-good **main page** listing all 15 life moments, each with **10 designed subsections** (names + links from manifest).

**UI**

- Hero band (home-style): “Find Your Moments” + warm subcopy + optional member greeting hook later.
- **15 L1 modules**: card or row per theme with illustration slot, 10 chapter links (compact chips or nested list).
- Footer band: trust / “How chapters work” (reuse `ServiceStrip` patterns).

**Data**

- SSR: `getMomentTree()` + optional static `programHero` in `moment_page_content` doc `momentCode: "__program__"` or fixture.

**Exit criteria**

- [x] `/moments` matches home visual weight (hero + grid, not plain link list).
- [x] All 15×10 links resolve (smoke).
- [x] `themes/registry.ts` + base `ThemeTokens` defined.

---

### Phases 2–16 — L1 themed hub pages (15 phases, one hub each)

Each phase delivers **one** `/moments/{l1Code}` page with **unique themed feel** and **shared layout contract**.

| XP phase | L1 code | Nav label (from catalog) |
|---------:|---------|--------------------------|
| 2 | `new-home` | Moving into a new home |
| 3 | `wfh` | Work-from-home setup |
| 4 | `festive-spiritual` | Festive & spiritual corner |
| 5 | `kids-play-study` | Kids' play & study |
| 6 | `gifting` | Gifting someone you love |
| 7 | `refresh-room` | Refresh a room |
| 8 | `hosting` | Hosting friends & family |
| 9 | `sleep-better` | Sleep better tonight |
| 10 | `home-gym` | Home gym & active living |
| 11 | `smarter-appliances` | Smarter everyday appliances |
| 12 | `kitchen-upgrade` | Kitchen upgrade week |
| 13 | `small-space` | Small space, big calm |
| 14 | `new-baby` | Welcoming a new baby |
| 15 | `housewarming-gifts` | Housewarming gifts to bring |
| 16 | `balcony-outdoor` | Balcony & outdoor moments |

**Per-phase checklist (repeat for each L1)**

1. **Theme file** — `themes/l1/{l1Code}.theme.ts` (gradients, accent, hero default art).
2. **Hero** — L1-specific image/copy; CTA → `explore` chapter.
3. **Chapter mosaic** — 10 tiles from manifest with **per-chapter mood tone** (icon/color variant), not identical cards.
4. **Signature rail** — one `OneRowOneMood`-style row using L1 default mood query.
5. **Content seed** — update `moment_page_content` for L1 doc + hero images in `public/assets/moments/{l1Code}/`.
6. **Smoke** — one assertion in `smoke-moments.sh` for hero title + chapter count = 10.
7. **Design review** — compare side-by-side with home page section spacing.

**Example (Phase 2 — `new-home`):**  
“Moving into a new home” shows 10 chapters (Explore, Living room starters, Bedroom basics, …) each tile with move-in visual language; primary rail `new home essentials` search.

---

### Phase 17 — L2 chapter template (150 pages, one layout)

**Goal:** Replace generic `MomentPageView` chapter branch with **`MomentChapterTemplate`**.

**UI**

- Mood-aware hero (gradient + image from mood catalog).
- Breadcrumb: Home → Find Your Moments → L1 → chapter.
- 2–4 dynamic rails (titles from mood / content).
- Optional “Related chapters” row (same L1, exclude current).

**Exit criteria**

- [x] Any chapter URL (e.g. `/moments/new-home/explore`) uses new template.
- [x] No per-chapter React routes — still `[l1Code]/[l2Slug]/page.tsx` only.

---

### Phase 18 — Mood catalog + design inventory (DB)

**Goal:** Authoritative **mood → query → design** data and **product inventory** so UIs always have SKUs to show.

**Work**

- Collection `moment_mood_catalog` (165 or 150+15 docs).
- Collection `moment_design_inventory` (150 docs minimum).
- Scripts: `seed-moment-mood-catalog.ts`, `seed-moment-design-inventory.ts` (sample products from existing Mongo `products` by category/search).
- Validator: every moodId in manifest has catalog + ≥4 inventory product IDs.

**Exit criteria**

- [x] `pnpm moments:mood:validate` passes.
- [x] Spot-check 5 moods: inventory IDs resolve on PDP (validator checks product existence in Mongo).

---

### Phase 19 — Mood query integration (all 150 chapters)

**Goal:** Chapter pages fetch products **by mood query** consistently; L1 hubs use L1 default query.

**Work**

- Extend `moment-page-resolver.ts`: load `moment_mood_catalog` → build rails (primary + secondary).
- BFF mapper exposes `moodProfile` + resolved rails (existing shape, richer meta).
- Fallback chain: mood catalog → page content rails → design inventory.
- Admin/script: `pnpm moments:content:patch` + PUT content still overrides rails.

**Exit criteria**

- [x] Random sample of 20 chapters: organic product count > 0 (smoke: `hosting/dining-serve` first rail items ≥ 1 + `railsOrigin=mood_catalog`).
- [x] Same template, different products when `moodQuery` differs (smoke: `hosting/dining-serve` vs `sleep-better/mattresses` first SKU).

---

### Phase 20 — Enterprise rollout (integration & QA)

**Goal:** Production-ready program: performance, accessibility, observability, docs.

**Work**

- [x] Expand `smoke-moments.sh`: program hub sections, 3 L1 heroes, 5 chapter moods, inventory fallback flag.
- [x] BFF Redis: cache mood catalog version key; `POST /bff/v1/moments/refresh` invalidates.
- [x] `MOMENTS-CATALOG.md` + this doc updated; design handoff assets list (`public/assets/moments/README.md`).
- [x] Automated a11y smoke (main landmark, breadcrumbs, section labels); manual Lighthouse still required in `cloud-prod`.
- [x] **XP20:** `sitemap.ts` emits program hub + 165 moment URLs when indexable; `pnpm moments:tree:validate` aligns BFF tree with manifest.

**Exit criteria**

- [x] `./scripts/buyer-stack-rebuild-apps.sh` green including moments smoke (run after stack rebuild).
- [x] Automated BFF crawl: `pnpm moments:bff:crawl` (default sample 20; `MOMENTS_BFF_CRAWL=all ./scripts/smoke-moments.sh` for all 150).
- [ ] Design sign-off on program hub + 15 L1 hubs (checklist below).
- [ ] Manual Lighthouse/a11y on `/moments`, one L1, one chapter (QA checklist below).

**Design sign-off checklist (PM + design)**

- [ ] Program hub `/moments` — hero, Life moments grid, chapter counts, mobile layout.
- [ ] Each L1 hub — hero gradient, mosaic, signature rail, service strip match theme tokens.
- [ ] L2 chapter — mood rail + related chapters; tone matches `moment_mood_catalog.design`.
- [ ] Asset drop under `buyer-web-app-ui-v1/public/assets/moments/{l1Code}/` where photography replaces placeholders.

**Manual QA checklist (eng)**

- [ ] Manual Lighthouse performance ≥ 80 on program hub, one L1, one chapter (local prod build).
- [x] Keyboard nav smoke: breadcrumb `<nav aria-label="Breadcrumb">` on L1 + chapter SSR.
- [x] `POST /bff/v1/moments/refresh` returns `moodCatalogVersion`; Redis key `buyer:cache:catalogue:moments-mood-version` updates.

---

## 6. Design inventory authoring (for designers + eng)

| Artifact | Location | Owner |
|----------|----------|--------|
| L1 hero + tile art | `buyer-web-app-ui-v1/public/assets/moments/{l1Code}/` | Design |
| Mood tone matrix | `moment_mood_catalog.design` | Design + PM |
| Query mapping | `MOMENTS-CATALOG.md` L2 tables (`kind`, category, search q) | PM (already locked) |
| Pinned SKUs per mood | `moment_design_inventory` | Merch ops / script from bestsellers |
| Theme tokens | `themes/l1/*.theme.ts` | Eng + design review |

**Sampling script logic (Phase 18):** For each L2 node, run same rule as seed rails today (`category` → PLP top N, `search` → ES top N), persist IDs into inventory; pin 8–12 per mood for stable demos.

---

## 7. Dependency graph

```text
Phase 1 (kit + /moments)
    ↓
Phases 2–16 (L1 hubs, parallelizable after Phase 1)
    ↓
Phase 17 (chapter template) — can start after Phase 2 pilot L1
    ↓
Phase 18 (mood + inventory DB)
    ↓
Phase 19 (resolver integration)
    ↓
Phase 20 (QA + rollout)
```

**Parallelism:** After Phase 1, L1 phases **2–16** can be split across designers (themes) while one squad builds Phase 17 template.

---

## 8. What stays unchanged

- 165 URLs and manifest node codes (`moments-v2`).
- BFF paths `/bff/v1/moments/tree`, `/pages/...`.
- Elasticsearch: no new index; moods use existing search index.
- Category taxonomy: still separate from moments; moods **point into** categories/search.

---

## 9. Suggested first sprint (after plan sign-off)

1. **Phase 1** — program hub + theme registry (2–3 days eng + design assets for hub).  
2. **Phase 2** — `new-home` L1 pilot (reference for other 14).  
3. **Phase 17 stub** — chapter template shell with mock mood props (unblocks L2 click-through from L1 tiles).  
4. **Phase 18 seed** — mood catalog + inventory for `new-home` 10 chapters only (pilot vertical slice).

---

## 10. Related files (today)

| Area | Path |
|------|------|
| Catalog | `MOMENTS-CATALOG.md` |
| Manifest | `buyer-web-app-api-local-mock/fixtures/moments/moments-v2.manifest.json` |
| SSR (basic) | `buyer-web-app-ui-v1/src/features/moments/MomentPageView.tsx` |
| Program hub (basic) | `buyer-web-app-ui-v1/src/app/moments/page.tsx` |
| Home reference | `buyer-web-app-ui-v1/src/features/home/components/HomePageContent.tsx` |
| Resolver | `buyer-web-app-api-local-mock/src/services/moment-page-resolver.ts` |
| Smoke | `scripts/smoke-moments.sh` |

---

**Next step:** Sign off phase numbering (Section 5), then implement **Experience Phase 1** (program hub + shared kit).

---

## Appendix A — Alternate numbering (15 L1-only build phases)

If you want **Phases 1–15 = only the 15 L1 hub pages** (no program hub in that count):

| Block | Phases | Deliverable |
|-------|--------|-------------|
| Pre | **Phase 0 (XP0)** ✅ | Shared kit + **`/moments`** program hub — [`experience/`](../buyer-web-app-ui-v1/src/features/moments/experience/) |
| L1 hubs | **Phases 1–15** | **All 15 L1 hubs themed ✅ (XP1–XP15)** — see `experience/themes/l1/` + `l1Hubs.ts` |
| Chapters + data | **Phases 16–20** | **Phase 16 ✅** L2 template · **Phase 17 ✅** mood + inventory DB · Phases 18–20 integration + QA |

The **recommended** sequence in Section 5 keeps **Phase 1 = program hub + kit** so navigation and design tokens exist before the first themed L1.
