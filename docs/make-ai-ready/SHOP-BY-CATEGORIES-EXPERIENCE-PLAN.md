# Shop By Categories — Enterprise experience build plan

**Program:** Feel-good department navigation on Eythal — **10 L1 departments × 10 L2 collections** (111 URLs: 1 index + 10 L1 hubs + 100 L2 mood chapters). L3 leaf PLPs (950) are **unchanged**.
**Canonical taxonomy:** Mongo `categories` (`source: excel-v1`, seeded via `pnpm categories:seed`) — already live behind `GET /bff/v1/categories/tree`.
**Design north star:** Eythal **home** (`src/features/home/`) + category experience tokens (`category-tokens.css`, `ceTokens`).
**Reference implementations:** Find Your Moments (`FIND-YOUR-MOMENTS-EXPERIENCE-PLAN.md`, XP0–XP20) and Find Your Offers (`FIND-YOUR-OFFERS-EXPERIENCE-PLAN.md`, OP0–OP14) — same tiered architecture, same mood-catalog pipeline, different taxonomy.

---

## 1. What you asked for (mapped to delivery)

| Your requirement | Plan answer |
|------------------|-------------|
| Feel-good main page for the **10** Shop By Categories sections with all subsections | **Tier B** — 10 themed department hubs at **`/categories/{l1}`** (upgrade today's plain `DepartmentLandingView`), each listing its **10 L2 subsection tiles** |
| Follow current Eythal home design standards | Shared **`DepartmentExperienceShell`** + home patterns: hero bands, mosaic tiles, `OneRowOneMood`-style rails, `ServiceStrip`, `ProductCard`, `.page-shell`, `prefers-reduced-motion` |
| e.g. **Kids Exclusive** lists its 10 categories with own themed effect per subsection | Per-department **theme file** (palette, hero art, copy) + per-tile mood tone from data — exactly the OP3–OP8 / XP1–XP15 pattern |
| Click a subsection (e.g. **Sofas**) → dynamic page, results by subsection mood | **Tier C** — **one SSR chapter template** at `/categories/{l1}/{l2}` × 100 moods; products resolved from **`category_mood_catalog.primaryQuery`** |
| Don't design every L2 page; same design standard everywhere | 10 bespoke L1 themes + **1 L2 template × 100 moods** (not 110 custom layouts) |
| Phased: L1 pages first, then dynamic L2 | Waves: **CX2–CX12** (index + 10 L1 hubs, static data), then **CX13–CX16** (mood catalog + resolver + dynamic L2) |
| Same integration shape for all moods, different products | `category_mood_catalog` + resolver → **identical `moodProfile` + rails response shape** as Moments/Offers; only the query and products differ |

**Big advantage over Offers/Moments:** products already exist. The 150-bucket sample catalogue (7,500 SKUs, `catalogue-sample-v1`) guarantees every L2 has ≥ 50 sellable products under its L3 descendants — no empty-rail risk.

---

## 2. Experience architecture (three tiers + untouched L3)

| Tier | Route pattern | Count | Design intent | Product source |
|------|----------------|------:|---------------|----------------|
| **A — Categories index** | `/categories` | 1 | Feel-good front door (exists today via `CategoryIndexHeader` / `DepartmentDirectory` / `CollectionMarketplace`) — align tiles/art with new department themes | Links only |
| **B — L1 department hub** | `/categories/{l1}` | 10 | **Individual feel** per department (palette, hero art, copy). Layout contract: **hero → 10-tile L2 mosaic → 1 signature rail → ServiceStrip** | Department mood + `category_page_content` |
| **C — L2 mood chapter** | `/categories/{l1}/{l2}` | 100 | **Single enterprise template**; variation from mood data (accent, gradient, eyebrow, rail labels), not bespoke React | **`category_mood_catalog.primaryQuery`** → category PLP (L3 descendants) / search |
| **L3 PLP (unchanged)** | `/categories/{l1}/{l2}/{l3}` | 950 | Existing `CategoryProductListView` with facets/sort/pagination | Existing `getCategoryPage` |

**Principle:** Design **11 unique surfaces** (1 index + 10 L1) + **1 L2 template × 100 moods**. The L2 chapter keeps an **"All {L2} with filters"** link + L3 child chips so shoppers can drop into the classic PLP.

**Routing note:** No new URL namespace. `/categories/[...slug]/page.tsx` already branches by level — we swap the **L1 template** (`DepartmentLandingView` → themed hub) and the **L2 template** (`GuidedCategoryView` → mood chapter), keeping SEO paths, canonical URLs, and the L3 contract intact.

### 2.1 Locked L1 departments (from live tree — 10 × 10 verified)

| # | `l1Code` | Display name | Proposed theme feel |
|---|----------|--------------|---------------------|
| 1 | `furniture-home-and-office` | Furniture - Home & Office | Warm wood, amber/tan, "rooms that work" |
| 2 | `kids-exclusive` | Kids Exclusive | Playful, coral/sky, rounded shapes, confetti motifs |
| 3 | `beds-and-mattresses` | Beds & Mattresses | Calm night blues/lavender, rest tone |
| 4 | `home-and-living-furnishings` | Home & Living - Furnishings | Soft textile pastels, layered fabric motifs |
| 5 | `kitchen-and-dining` | Kitchen & Dining | Fresh herb green/citrus, gather tone |
| 6 | `lighting` | Lighting | Warm glow gold on deep slate, luminous gradients |
| 7 | `home-decor` | Home Décor | Gallery terracotta/blush, curated tone |
| 8 | `sports-and-fitness` | Sports & Fitness | Energetic teal/lime, motion tone |
| 9 | `home-appliances` | Home Appliances | Clean steel blue/white, smart-utility tone |
| 10 | `spiritual-divine` | Spiritual \| Divine | Serene saffron/ivory, tranquil tone |
| 11 | `electronics` | Electronics | Electric sky on cool slate, tech tone |

L2 examples (kids-exclusive): `kids-furniture`, `soft-toys`, `kids-tableware`, `kids-storage`, `kids-room-decor`, `baby-care`, `kids-safety`, `kids-clothing-accessories`, `learning-and-play`, `kids-bedding` — each gets its own mood tone + tile art within the department theme.

---

## 3. Design standards (align with Eythal home)

| Home / existing pattern | Categories use |
|-------------------------|----------------|
| Hero bands + soft gradients (home hero, offers L1 hero) | Department hero with themed SVG art panel |
| Department tiles / `ShopCardsGrid` | **10-tile L2 mosaic** (first tile featured, per-tile tone badge) |
| `OneRowOneMood` | Department signature rail + L2 primary mood rail |
| `ServiceStrip`, trust copy | Hub + chapter footer |
| `ProductCard` + grid | All rails (same card as PLP/search) |
| `.page-shell`, `--brand-blue`, `ceTokens` | `DepartmentExperienceShell` + `department-experience-tokens.css` |
| `prefers-reduced-motion` | Required on all hover/entrance motion |

**Shared UI kit (build once — CX1):**

```text
buyer-web-app-ui-v1/src/features/catalogue/department-experience/
  DepartmentExperienceShell.tsx      # width, breadcrumbs, data markers
  DepartmentHubView.tsx              # tier B — theme prop
  DepartmentHero.tsx                 # themed hero band
  SubsectionMosaic.tsx               # 10 L2 tiles, per-tile mood tokens
  DepartmentSignatureRail.tsx        # search/category-backed product row
  CategoryChapterTemplate.tsx        # tier C — single SSR layout
  CategoryChapterHero.tsx            # mood chips + art panel
  CategoryMoodRail.tsx               # primary rail masthead (tone + query summary)
  CategoryRelatedSubsections.tsx     # sibling L2 strip
  themes/
    registry.ts                      # l1Code → DepartmentThemeTokens
    l1/kids-exclusive.theme.ts       # per-department (CX3–CX12)
  mood/
    types.ts                         # CategoryMoodProfile, tones
    deriveCategoryMood.ts            # fallback + moodProfileToMood + applyMoodDesignToTheme
```

Direct ports from `features/offers/experience/` — same component contracts, category vocabulary. Copy tone: helpful, room-and-life centred ("built for busy mornings", "everything for their little world").

---

## 4. Data model (Mongo — additive, no taxonomy changes)

`categories` collection stays the taxonomy source of truth. Add two experience collections, exactly mirroring Offers/Moments:

### 4.1 `categories-experience` manifest (fixture, CX0)

Export from Mongo: **110 nodes** (10 L1 + 100 L2) with `code`, `name`, `level`, `parentCode`, `slug`, `path`, `sortOrder`, `l3Codes[]` (descendant leaf codes per L2), `themeId` (= l1Code), `moodId` (= L2 code). Committed as `fixtures/categories-experience/categories-experience-v1.manifest.json` + validator. This decouples UI static params and mood building from live Mongo.

### 4.2 `category_mood_catalog` (new — 110 docs, CX13)

| Field | Purpose |
|-------|---------|
| `moodId` | `kids-exclusive--soft-toys` (L2 code) or `kids-exclusive` (L1 default) |
| `categoryCode` | Tree code |
| `tone` | `warm` \| `calm` \| `playful` \| `fresh` \| `rest` \| `glow` \| `active` \| `serene` \| `focus` |
| `primaryQuery` | `{ type: "category", codes: [L3 descendants] }` (default) \| `{ type: "search", q }` |
| `secondaryQueries` | Up to 2 extra rails (search cross-sell, sibling category) |
| `design` | `accent`, `accentSoft`, `heroGradient`, `tileIcon`, `eyebrow` |
| `railLabels` | Primary / secondary rail headings |
| `status`, `source`, `locale`, `updatedAt` | Ops fields (`category-mood-catalog-v1`) |

### 4.3 `category_page_content` (new — 110 docs, CX17)

Hero merchandising + fallback rails per node: `categoryCode`, `seo`, `hero` (eyebrow/title/subtitle/`imageUrl` → `/assets/categories-experience/...`), `rails[]`, `status`. Read/patch API mirrors `offers/content`.

**Resolution order (identical to Moments XP18 / Offers OP13):**
`category_mood_catalog.primaryQuery` → category PLP / search → if all rails empty, fallback `category_page_content.rails`. Hero/SEO always from page content.

---

## 5. API & BFF

Existing `GET /bff/v1/categories/page?path=…` (facets/PLP composer) is **untouched** — L3 pages and the L2 "view all with filters" link keep using it. The experience pages get a dedicated composer:

| Layer | Method | Path | Purpose |
|-------|--------|------|---------|
| Mock | GET | `/catalogue/v1/categories/experience/:l1Code` | L1 hub SSR payload |
| Mock | GET | `/catalogue/v1/categories/experience/:l1Code/:l2Slug` | L2 mood chapter SSR payload |
| Mock | GET/PUT | `/catalogue/v1/categories/experience/content/:code` | Page content read/patch |
| BFF | GET | `/bff/v1/categories/experience/pages/:l1Code` | Pass-through |
| BFF | GET | `/bff/v1/categories/experience/pages/:l1Code/:l2Slug` | Pass-through + moodProfile |
| BFF | POST | `/bff/v1/categories/refresh` | Exists — reused after seeds |

**Response shape** (`CategoryExperiencePageResponse`) — same envelope as `OfferPageResponse` / `MomentPageResponse`:

- `context` — code, name, level, kind, l1Code/l1Name, l2Slug, themeId, moodId
- `seo`, `hero` — from page content
- `subsections[]` — 10 L2 links (L1 pages) / siblings (L2 pages)
- `l3Children[]` — leaf chips for the chapter template (chapter only)
- `rails[]` — `{ id, title, subtitle, sortOrder, products: PlpProductsPage }`
- `moodProfile` — tone, primaryQuerySummary, `railsOrigin: mood_catalog | page_content`, design tokens, railLabels

This is the "same response for every mood, different products" guarantee — BFF mapper and UI consume one shape across all 100 chapters, and it stays parallel to Moments/Offers so the three programs read identically.

**UI client:** `getCategoryExperiencePage(l1, l2?)` in `src/lib/bff/catalogue/client.ts` + types.

---

## 6. App Router (SSR)

| Route file | Tier | Change |
|------------|------|--------|
| `src/app/categories/page.tsx` | A | Keep; align directory tiles with department theme art (CX2) |
| `src/app/categories/[...slug]/page.tsx` (1 segment) | B | Render `DepartmentHubView` — CX3–CX12 from theme + manifest; CX15 switches data to `getCategoryExperiencePage(l1)` |
| `src/app/categories/[...slug]/page.tsx` (2 segments) | C | Render `CategoryChapterTemplate` from `getCategoryExperiencePage(l1, l2)` (CX16); keep `?plp=1`/link path to classic `GuidedCategoryView` for filter shoppers |
| `src/app/categories/[...slug]/page.tsx` (3 segments) | — | **Unchanged** L3 PLP |

Canonical paths stay `/categories/...` exactly as seeded — no SEO churn, sitemap unchanged.

---

## 7. Phase sequence (implementation order)

Reply with **`CXn`** to execute that phase in a follow-up session.

| Phase | Name | Deliverable | Depends on |
|-------|------|-------------|------------|
| **CX0** | Scope lock & manifest | `CATEGORIES-EXPERIENCE-CATALOG.md`; manifest export script (110 nodes + `l3Codes`), validator, `pnpm catx:manifest:export` / `catx:manifest:validate` — **done** | — |
| **CX1** | Experience kit | `department-experience/*` shell, tokens CSS, theme registry skeleton, mosaic, chapter template skeleton, art generator script, UI unit tests — **done** | CX0 |
| **CX2** | Index alignment `/categories` | Department directory tiles pick up themed art + accents; entry links verified — **done** | CX1 |
| **CX3** | L1 **furniture-home-and-office** | Theme file + hero/tile art + mosaic + signature rail + smoke marker — **done** (incl. shared route swap for all future hubs) | CX1 |
| **CX4** | L1 **kids-exclusive** | Same contract as CX3 — **done** | CX1 |
| **CX5** | L1 **beds-and-mattresses** | Same — **done** | CX1 |
| **CX6** | L1 **home-and-living-furnishings** | Same — **done** | CX1 |
| **CX7** | L1 **kitchen-and-dining** | Same — **done** | CX1 |
| **CX8** | L1 **lighting** | Same — **done** | CX1 |
| **CX9** | L1 **home-decor** | Same — **done** | CX1 |
| **CX10** | L1 **sports-and-fitness** | Same — **done** | CX1 |
| **CX11** | L1 **home-appliances** | Same — **done** | CX1 |
| **CX12** | L1 **spiritual-divine** | Same — **done** (all 10 L1 hubs complete) | CX1 |
| **CX13** | Mood catalog | `category_mood_catalog` build/seed/validate (110 moods, `primaryQuery` from `l3Codes`), query-map doc — **done** | CX0 |
| **CX14** | Mock resolver + page API | `category-experience-resolver.ts`, mock routes, contract tests — **done** | CX13 |
| **CX15** | BFF + UI wiring | BFF DTOs/mapper/controller + security, `getCategoryExperiencePage`, L1 hubs switch to API data — **done** | CX14, CX3–CX12 |
| **CX16** | L2 chapter template live | 2-segment route → `CategoryChapterTemplate`; mood rails + related subsections + L3 chips; classic PLP link preserved — **done** | CX15 |
| **CX17** | Content & assets | `category_page_content` seed (110), hero art per L2, content GET/PUT routes — **done** | CX14 |
| **CX18** | QA & pipeline | `scripts/smoke-categories-experience.sh`, `pnpm catx:bff:crawl`, tree-vs-manifest validator, `categories/refresh` hook in `buyer-stack-rebuild-apps.sh` — **done** | CX15–CX17 |

### 7.1 Recommended execution waves

```text
Wave 1 — Foundation
  CX0 → CX1

Wave 2 — Feel-good L1 pages (your priority — ship first)
  CX2 → CX3 → CX4 → CX5 → CX6 → CX7 → CX8 → CX9 → CX10 → CX11 → CX12
  (Each department ships independently once CX1 exists; batch 2–3 per session if desired.)

Wave 3 — Dynamic L2 + integration
  CX13 → CX14 → CX15 → CX16

Wave 4 — Content, polish & ops
  CX17 → CX18
```

### 7.2 Parallelism

| Can run in parallel | Notes |
|---------------------|--------|
| CX3–CX12 | Ten independent theme files + art; no shared React forks |
| CX13 + any L1 phase | Mood data vs UI theming don't collide |
| CX17 + CX15/CX16 | Content copy/assets vs wiring |

**Gate before L2 goes live:** CX13 + CX14 green so every chapter returns real products (guaranteed by the 7,500-SKU sample catalogue).

---

## 8. L2 mood → products (integration contract)

One resolver in mock-api (mirror `offer-page-resolver.ts`):

```text
resolveCategoryExperiencePage(deps, { l1Code, l2Slug? })
  primaryQuery type "category" → listProductsByCategoryCodes(l2.l3Codes)   ← default, always has stock
  primaryQuery type "search"   → ES /search query (cross-sell, style moods)
  fallback                     → category_page_content.rails → product_ids
```

Examples:

| L2 example | `primaryQuery` intent | Tone |
|------------|------------------------|------|
| `kids-exclusive/soft-toys` | category codes = soft-toys L3 leaves | `playful` |
| `furniture-home-and-office/sofas` | category codes = sofas L3 leaves | `warm` |
| `lighting/decorative-lighting` | category + secondary search "ambient lamp" | `glow` |
| `spiritual-divine/pooja-essentials` | category codes | `serene` |

All 100 chapters share **`CategoryChapterTemplate`**: mood hero → primary mood rail → secondary rail(s) → L3 chips → related subsections → ServiceStrip.

---

## 9. Acceptance criteria (per tier)

| Tier | Checks |
|------|--------|
| A | `/categories` SSR 200; 10 department tiles with themed art; links to hubs |
| B | Each `/categories/{l1}` shows 10 mosaic tiles; unique theme vs other departments; signature rail has products; `data-department-hub={l1}` marker |
| C | Any `/categories/{l1}/{l2}` 200; one template; first rail ≥ 1 product for all 100 (sample-catalogue backed); mood changes accent/gradient; L3 chips + classic PLP link present |
| L3 | Existing PLP/facets behaviour byte-identical (regression smoke) |
| Integration | Same BFF envelope for all 100 moods; editing `primaryQuery` in Mongo changes products without UI deploy |
| Ops | `catx` seed/validate scripts, `POST /bff/v1/categories/refresh`, smoke + crawl green in `buyer-stack-rebuild-apps.sh` |

---

## 10. Relationship to other programs

| Program | Role |
|---------|------|
| **Shop By Categories** | Product taxonomy navigation (`/categories/...`) — **this plan** |
| **Find Your Moments** | Life-intent navigation (`/moments/...`) — parallel pattern, 15×10 |
| **Find Your Offers** | Price-led navigation (`/deals/...`) — parallel pattern, 6×10 |
| **Sample catalogue (P0–P7)** | 7,500 SKUs powering every L2 mood rail — already seeded |

All three experience programs share: mood-catalog data model, resolver pipeline, single chapter template, `moodProfile` envelope, art generator pattern, smoke/crawl QA gates.

---

## 11. Risks & mitigations

| Risk | Mitigation |
|------|------------|
| Breaking existing L2/L3 PLP or facet URLs | New composer endpoint; `getCategoryPage` untouched; L3 regression check in CX18 smoke |
| Theme sprawl across 10 departments | One `DepartmentThemeTokens` contract + registry; CX1 locks it before any hub ships |
| SEO churn on high-traffic category paths | URLs/canonicals unchanged; hero/SEO copy from `category_page_content` keeps titles stable |
| Mood rails empty for thin L2s | Default `primaryQuery` = L3 descendant codes (50 SKUs guaranteed per bucket); content-rail fallback on top |
| BFF cache staleness after seeds | Reuse `POST /bff/v1/categories/refresh` in smoke + rebuild hook |

---

## Next step

Reply **`CX0`** to lock the catalog + manifest, then **`CX1`** for the experience kit. After that, L1 department pages ship one per phase (**CX3–CX12**, batchable), and Wave 3 turns on the dynamic L2 chapters.
