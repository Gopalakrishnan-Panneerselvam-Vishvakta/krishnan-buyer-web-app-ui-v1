# Home & Living — Furnishings hub — feel-good enterprise redesign plan

**Page:** `http://localhost:3000/categories/home-and-living-furnishings`  
**Status:** Plan (not yet implemented)  
**North star:** A bright, happy “everyday spa at home” department that feels as polished and delivering as the home page — warm enterprise retail, not a heavy layer-band catalogue dump.

**Reference patterns:**
- Home page composition — `FURNITURE-HUB-HOMEPAGE-FEEL-REDESIGN-PLAN.md` (section rhythm, rails, spotlight, trust)
- Beds feel-good v2 (shipped) — `BEDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md` + `beds/bedsPremiumLock.ts` (hero grid, icon strip, mosaic skip, rest-assured band)
- Living premium baseline — `DEPARTMENT-PREMIUM-ROLLOUT-PLAN.md` CX6 (`linen` layout, `living-premium-linen` art marker)

**Constraints (unchanged):**
- UI → BFF → mock/API → Mongo + Elasticsearch. No hard-coded product arrays in components.
- All category/collection **mock imagery = SVG** under `public/assets/categories-experience/home-and-living-furnishings/`.
- Respect `.page-shell` gutters (`globals.css`, `.cursor/rules/page-gutters.mdc`). No second horizontal padding layer.
- Other premium hubs (beds, kids, furniture, etc.) must stay visually unchanged unless explicitly opted in.

---

## 1. Why redesign now

The living hub already has premium plumbing (`linen` layout, BFF rails, spa signature search, smokes). After the home-feel rollout and the beds feel-good v2 pass, living still reads **heavier and less “home” than it should**:

| Issue | Today (`linen` premium) | Target (feel-good v2) |
|-------|---------------------------|------------------------|
| Visual family | Isolated linen cream/teal cards + “Layer 01–10” labels | Home-aligned: `#eaeded` canvas, white card shells, `--brand-accent` CTAs |
| Hero | Fabric-wave `LinenHero` + floating card (bespoke, not home grid) | Home `HeroStoryGrid`: one calm hero + 2 side “spa moments” (SVG) |
| Navigation | Pill quick-jump **and** full-width alternating mosaic bands | Home `DepartmentStrip` pattern: compact link + circular chapter icons; **no mosaic block** |
| Middle sections | Generic product rails eyebrow + spotlight + signature | Ordered like home: live rails → editorial pair → signature carousel |
| Footer trust | Generic `DepartmentHubStoryBand` (“Why shop … on Eythal”) | Living-specific `RestAssuredBand`-style promises (soft goods care, returns, delivery) |
| Copy noise | Mosaic heading “Build your layers” + layer labels | Minimal wayfinding: small **“Choose your layers”** link; feeling lines on tiles only where needed |
| Motion | Linen CSS transitions | Match home: gentle hover lift, `prefers-reduced-motion` guards everywhere |

**Goal:** Same emotional quality as home — *pleasant, layered, breathable* — while keeping living identity (textiles, spa calm, layered comfort) through copy and SVG art, not through a separate heavy design language.

**Lessons from beds feel-good (apply from day one):**
- Do **not** ship a large mosaic section — users bounce off dense ritual/layer grids.
- Use a **small text link** above the chapter icon strip (not a full section header card).
- Icon strip must **fill the white shell** on desktop (`justify-content: space-between`, top padding so SVG sun/motifs are not clipped).
- Avoid filler subtitles (“Ten calm chapters …” style).

---

## 2. Home page alignment matrix

Use home as the **pattern library**, not a pixel clone.

| Home pattern | Home reference | Living hub adoption |
|--------------|----------------|---------------------|
| Page canvas | `--background` / `--surface-muted` `#eaeded` | Shell background matches home; section interiors = white cards |
| Gutter + max width | `.page-shell` via `SiteChrome` | Keep hub `max-w-[1600px]`; align padding to `--page-gutter*` |
| Section header | Eyebrow (accent) → H2 → muted subtitle → optional “See all” | Use on rails + signature only; **not** on chapter strip |
| Primary CTA | `rounded-full bg-[var(--brand-accent)]` pill | Replace linen-only teal gradient CTA with shared accent token |
| Secondary CTA | White pill, slate border | “Browse all layers” / first collection |
| White card shell | `rounded-sm bg-white shadow-sm ring-1 ring-black/5` | Wrap icon strip, rails, signature rail |
| Pastel emphasis | Deal cards: rose/emerald/sky rotation | Assign 3 spa moods to spotlight pair + hero side tiles |
| Horizontal rails | `ScrollCarousel` + ~190–210px tiles | Product rails + signature rail use same carousel primitive |
| Editorial pair | `CategorySpotlightPair` lifestyle banners | Two mid-list chapters (e.g. bath-linen + rugs-and-carpets) with SVG hero art |
| Value band | `SavingsBand` / `EythalStoryBand` frosted panel | Living “Layer with confidence” band with 4 textile/home-care promises |
| Department wayfinding | `DepartmentStrip` circular icons | `LivingQuickLayerStrip` — mirror `BedsQuickRestStrip` |
| Imagery | SVG/PNG from data; no baked text in art | Static SVG from `departmentAssets`; BFF hero URL optional overlay |

**Key files to mirror (not duplicate):**
- `src/app/globals.css` — brand tokens
- `src/features/home/components/HomeSections.tsx` — card shells, CTAs, `DepartmentStrip`
- `src/components/commerce/ScrollCarousel.tsx` — horizontal scroll
- `src/features/catalogue/department-experience/beds/BedsQuickRestStrip.tsx` — icon strip reference implementation
- `src/features/catalogue/department-experience/beds/bedsPremiumLock.ts` — lock file + section stack pattern
- `docs/DESIGN-PRINCIPLES.md` — feel-good rules

---

## 3. Target page architecture (top → bottom)

Proposed section stack for `DepartmentHubView` when `l1Code === 'home-and-living-furnishings'` and `feelGoodHub === true`:

```
┌─────────────────────────────────────────────────────────────┐
│ Breadcrumbs (Shop By Categories / Home & Living …)          │
├─────────────────────────────────────────────────────────────┤
│ A. SPA HERO GRID (LinenHero v2 — home HeroStoryGrid)        │
│    [ Large calm hero SVG ] [ Side: Bath linen ]             │
│                             [ Side: Bedding      ]          │
│    Primary CTA + secondary; trust line                      │
├─────────────────────────────────────────────────────────────┤
│ B. QUICK LAYER STRIP (home DepartmentStrip pattern)         │
│    Small link: "Choose your layers" → #living-layer-strip │
│    White card + ScrollCarousel of 10 chapter icon circles   │
│    SVG: collections/{slug}-icon.svg                         │
├─────────────────────────────────────────────────────────────┤
│ C. EVERYDAY PICKS (BFF product rails)                       │
│    Home NewArrivalsRow pattern — white rail cards           │
│    Data: experiencePage.rails[] (unchanged contract)        │
├─────────────────────────────────────────────────────────────┤
│ D. LAYER EDITORIAL PAIR (spotlight v2)                      │
│    Two lifestyle banners — bath-linen + rugs-and-carpets    │
│    Full-bleed collection *-hero.svg + readable overlay      │
├─────────────────────────────────────────────────────────────┤
│ E. SIGNATURE RAIL (spa edit)                                │
│    Home-style header + ScrollCarousel of ProductCards       │
│    ES q=bath (unchanged merchandising lock)                 │
├─────────────────────────────────────────────────────────────┤
│ F. LAYER WITH CONFIDENCE BAND (replace generic story band)  │
│    4-up frosted grid: soft-goods care, easy returns,        │
│    careful delivery, everyday support                       │
│    Copy from livingPremiumLock (LIVING_REST_PROMISES)       │
└─────────────────────────────────────────────────────────────┘
```

**Remove / defer on feel-good living:**
- Standalone `DepartmentHubQuickJump` pill rail (replaced by B).
- `SubsectionMosaic` linen band mosaic (removed — same decision as beds v2).
- Generic `DepartmentHubStoryBand` (replaced by F).
- Heavy mosaic lead card (“Build your layers” H2 block).

**Locked section IDs** (`LIVING_HUB_SECTION_STACK`):

```ts
[
  'spa-hero-grid',
  'quick-layer-strip',
  'everyday-picks-rails',
  'layer-editorial-pair',
  'signature-spa-rail',
  'layer-confidence-band',
]
```

---

## 4. Visual system — living × home

### 4.1 Palette (shift from isolated linen tokens to shared brand + spa accent)

| Token | Home | Living hub (proposed) |
|-------|------|------------------------|
| Page canvas | `#eaeded` | Same — hub shell background |
| Primary CTA | `--brand-accent` `#27bdbb` | Same (happy delivering = on-brand teal) |
| Section accent eyebrow | `--brand-accent` | Same on rails/signature |
| Spa wash | — | Soft linen mint `#ccfbf1` / cream `#fdfbf7` **inside** cards only |
| Department accent | — | Calm teal `#0f766e` as **secondary** (icon rings, art frames, hero eyebrow variant) |
| Text | `slate-900` headings, `slate-600` body | Same scale as home |

Keep `--department-accent: #0f766e` as a **secondary** textile highlight, not the primary CTA color (match beds sleep-accent pattern).

### 4.2 Typography

| Role | Class pattern (match home) |
|------|----------------------------|
| Eyebrow | `text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-accent)]` |
| Section H2 | `text-xl font-bold sm:text-2xl text-slate-900` |
| Hero H1 | `text-2xl sm:text-3xl font-bold tracking-tight text-slate-900` |
| Feeling line | `text-sm text-slate-600` (one line under collection names in strip) |
| Compact link | `text-sm font-medium text-[var(--brand-link)] hover:underline` |
| Trust / meta | `text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500` |

### 4.3 Surfaces & motion

- **Cards:** white shell + optional inner pastel gradient (mint/cream/blush rotation by chapter index).
- **Hover:** subtle `scale-105` on icons; rail tile lift; disabled under `prefers-reduced-motion`.
- **Spacing:** section rhythm aligned with beds feel-good v2; icon strip top padding prevents SVG clip.
- **Shell marker:** `data-living-feel-good-hub="feel-good-v2"` + `data-living-feel-good-focus-stack` (mirror beds).

---

## 5. SVG art strategy (mock imagery)

All imagery stays SVG-generated; no photographic mocks.

### 5.1 Asset inventory (existing + new)

| Asset | Path | Use |
|-------|------|-----|
| Hub hero | `hero-bg.svg` | Hero grid main panel (refresh: brighter spa daylight, towel/linen vignettes) |
| Hub side tiles (new) | `hero-side-bath-linen.svg`, `hero-side-bedding.svg` | Right column promo tiles in hero grid |
| Chapter icons (new) | `collections/{slug}-icon.svg` | Quick layer strip circles (10 files) |
| Editorial banners | `collections/{slug}-hero.svg` | Spotlight pair backgrounds (regenerate feel-good pass) |
| Mosaic tiles (legacy) | `collections/{slug}-bg.svg` | Keep for L2 chapter pages; **not used on feel-good hub** |
| Tile fallback | `tile-bg.svg` | Missing slug fallback |

**10 L2 slugs:** `bedding`, `bath-linen`, `curtains-and-window`, `cushions-and-covers`, `rugs-and-carpets`, `bathroom-accessories`, `storage-and-organization`, `hardware-and-fittings`, `table-linen`, `laundry-and-utility`

**Generator:** `scripts/generate-living-premium-art.mjs` (extend with feel-good v2 scenes + icon pass)  
**Validator:** `scripts/validate-living-premium-art.mjs` or shared `validate-department-premium-art.mjs`  
**Marker:** keep `living-premium-linen` for smoke compatibility; add `living-feel-good-art-v2` inner marker (mirror beds)

### 5.2 Art direction (feel-good)

Per `DESIGN-PRINCIPLES.md` + living spa identity:
- Rounded friendly silhouettes, soft shadows, pastel fills (mint, cream, blush, sky).
- No text baked into SVG (copy lives in HTML).
- No people; towels, stacks of linen, cushions, curtains, bath trays, woven textures as motifs.
- **Happier than current linen pack:** brighter morning light, avoid muddy grey washes; small sun/halo accents (like beds icons) allowed in corner — with **inner icon padding** so motifs are not clipped by `rounded-[1.75rem]` frames.

---

## 6. Component plan

### 6.1 Reuse from home + beds (extract or import)

| Living usage | Source |
|--------------|--------|
| `ScrollCarousel` | `@/components/commerce/ScrollCarousel` |
| Hero grid layout | `SereneFeelGoodHero` pattern → `LinenFeelGoodHero` |
| Icon strip | Clone/adapt `BedsQuickRestStrip` → `LivingQuickLayerStrip` |
| Product rail layout | `DepartmentHubProductRails` + `feelGoodLiving` branch |
| Editorial pair | `DepartmentHubSpotlightPair` + feel-good branch |
| Value band | Adapt `DepartmentRestAssuredBand` → `LivingLayerConfidenceBand` (living copy) |

### 6.2 New / refactor in department-experience

| Component | Action |
|-----------|--------|
| `LinenHero.tsx` | **v2:** home `HeroStoryGrid` layout — 1 large + 2 stacked side promos; SVG backgrounds |
| `LivingQuickLayerStrip.tsx` | **New:** mirror `BedsQuickRestStrip`; link label “Choose your layers” |
| `living/livingPremiumLock.ts` | **New:** section stack, copy, hero side tiles, promises, rail locks |
| `livingFeelGoodHubEnabled()` | **New:** guard helper (mirror `bedsFeelGoodHubEnabled`) |
| `DepartmentHubView.tsx` | Conditional composition for living feel-good v2 |
| `DepartmentHubQuickJump.tsx` | **Skip on feel-good living** |
| `SubsectionMosaic.tsx` | **Skip on feel-good living** (same as beds) |
| `DepartmentHubStoryBand.tsx` | **Skip on feel-good living** |
| `department-experience-tokens.css` | New block `[data-living-feel-good-hub='feel-good-v2']` scoped to home-aligned tokens |
| `DepartmentExperienceShell.tsx` | Emit focus-stack marker for living |

### 6.3 Copy lock (`livingPremiumLock.ts`)

```ts
LIVING_L1_CODE = 'home-and-living-furnishings'

LIVING_HUB_SECTION_STACK = [ /* 6 ids — see §3 */ ]

LIVING_HOME_ALIGNMENT = {
  hubVersion: 'feel-good-v2',
  pageCanvas: '#eaeded',
  primaryCtaToken: 'var(--brand-accent)',
  cardShellClass: 'rounded-sm bg-white shadow-sm ring-1 ring-black/5',
  spaAccent: '#0f766e',
  spaAccentSoft: '#ccfbf1',
}

LIVING_SPA_HERO_SIDE_TILES = [
  { slug: 'bath-linen', title: 'Bath linen', blurb: '…', artAsset: 'hero-side-bath-linen.svg' },
  { slug: 'bedding', title: 'Bedding', blurb: '…', artAsset: 'hero-side-bedding.svg' },
]

chooseLayersLinkLabel: 'Choose your layers'

LIVING_EVERYDAY_PICKS_RAILS = { eyebrow: '…', seeAllLabel: 'See all' }

LIVING_LAYER_EDITORIAL_PAIR = { slugs: ['bath-linen', 'rugs-and-carpets'], … }

LIVING_SIGNATURE_RAIL_LOCK = { strategy: 'theme-es-search', query: 'bath', pillText: 'Spa edit', … }

LIVING_REST_PROMISES = [{ glyph, title, body }]  // 4 trust items

LIVING_LAYER_CONFIDENCE_BAND = { eyebrow, title, blurb }

feelGoodHub: true
feelGoodHubVersion: 'feel-good-v2'
replaceGenericStoryBand: true
```

Sync Mongo via `living-premium-content-lock.ts` in Phase 5.

---

## 7. Phased implementation

### Phase 0 — Lock & home alignment spec (0.5 day) ✅
- [x] Approve this plan + section stack
- [x] Create `living/livingPremiumLock.ts` with stack, copy, hero side tiles, promises
- [x] Add `pnpm catx:living:feel-good:p0:validate` (`validate-living-feel-good-phase0.mjs`)
- [x] Document home ↔ living token mapping in `CATEGORIES-EXPERIENCE-CATALOG.md` addendum
- [ ] Restore/create theme: `themes/l1/home-and-living-furnishings.theme.ts` if missing from checkout (defer to Phase 1)

### Phase 1 — Shell & spa hero grid (1 day) ✅
- [x] Hub shell: `#eaeded` canvas via `[data-living-feel-good-hub='feel-good-v2']`
- [x] `LinenHero` v2 (`LinenFeelGoodHero`) — hero grid + 2 side SVG tiles
- [x] Regenerate `hero-bg.svg` + 2 side SVGs
- [x] CSS: home-aligned CTAs (`--brand-accent`), focus rings, hero aspect-ratio guard
- [x] Smoke: hero grid markers, side SVG URLs in SSR HTML

### Phase 2 — Quick layer strip (0.5 day) ✅
- [x] `LivingQuickLayerStrip` using `ScrollCarousel` (copy `BedsQuickRestStrip` layout fixes)
- [x] Generate 10 `collections/{slug}-icon.svg`
- [x] Small “Choose your layers” link; **no** large section header card
- [x] Remove standalone pill quick-jump for feel-good living only
- [x] Desktop: icons fill shell width; top padding prevents clip
- [x] Smoke: `data-living-quick-layer-strip`, 10 chapter links, choose-layers link

### Phase 3 — Skip mosaic (0 day — decision locked) ✅
- [x] Confirm `SubsectionMosaic` not rendered when `feelGoodLiving`
- [x] Smoke: assert **no** `data-department-collection-mosaic="home-and-living-furnishings"`
- [x] Smoke: assert **no** “Build your layers” mosaic heading in hub HTML
- [x] Keep legacy `linen-bands` CSS for non-feel-good rollback flag only (optional)

### Phase 4 — Rails & editorial (1 day) ✅
- [x] Refactor `DepartmentHubProductRails` — `feelGoodLiving` chrome + locked eyebrow (“Everyday picks” or similar)
- [x] Refactor `DepartmentHubSpotlightPair` for living (CategorySpotlightPair pattern)
- [x] Signature rail: home header + carousel; keep ES `q=bath`, pill “Spa edit”
- [x] Smoke: rails render, signature products ≥1, spotlight hrefs

### Phase 5 — Layer confidence band + copy sync (0.5 day) ✅
- [x] `LivingLayerConfidenceBand` (or reuse `DepartmentRestAssuredBand` with living lock) replaces story band
- [x] Mongo/BFF content sync (`living-premium-content-lock.ts`)
- [x] `pnpm catx:living:p3:validate`

### Phase 6 — SVG art sweep (0.5 day) ✅
- [x] Run `pnpm catx:living:art:generate` with feel-good v2 generator pass
- [x] Validate managed files (hero, side, icon, chapter hero SVGs) via `pnpm catx:living:art:validate`
- [x] Add `living-feel-good-art-v2` marker inside SVGs (+ `living-feel-good-tile-v2` on tile/bg)
- [x] No orphan assets; no baked text

### Phase 7 — QA, a11y, deploy (0.5 day) ✅
- [x] Extend `smoke-living-premium-experience.sh` for feel-good v2 markers + focus stack order
- [x] Update `smoke-categories-experience.sh` living branch (mosaic skip, strip present, focus stack)
- [x] `prefers-reduced-motion` pass on new animations
- [x] Keyboard focus order: hero → strip → rails → editorial → signature → confidence band
- [x] `./scripts/buyer-stack-rebuild-apps.sh`
- [x] Visual QA checklist (below)

**Deploy:** `./scripts/buyer-stack-rebuild-apps.sh` then `./scripts/smoke-living-premium-experience.sh` + `./scripts/smoke-categories-experience.sh`

**Estimated effort:** ~4.5 days focused UI + art + smokes (mosaic phase saved vs original linen plan).

---

## 8. Data & BFF (no contract break)

| Surface | Source | Change |
|---------|--------|--------|
| Collections list | BFF subsections + manifest fallback | None |
| Hero image URL | BFF `hero.imageUrl` | Optional; static SVG remains fallback |
| Product rails | BFF `rails[]` | None |
| Signature rail | ES search `q=bath` | None (102+ organic hits in catalogue) |
| Trust copy | UI lock → Mongo page content | New `LIVING_REST_PROMISES` block in Phase 5 |

---

## 9. Success criteria

### Feel (qualitative)
- [ ] Page feels as “happy and delivering” as home within 5 seconds of landing
- [ ] Clear path: hero CTA → chapter icon → products
- [ ] No section reads empty, grey, or corporate
- [ ] Living identity = everyday spa / layered textiles, not beds sleep or furniture amber

### Enterprise (quantitative)
- [x] All smokes pass: `./scripts/smoke-living-premium-experience.sh`, `./scripts/smoke-categories-experience.sh`
- [x] Lighthouse: no layout shift from SVG heroes (`aspect-ratio` on hero main panel)
- [x] a11y: focus visible on all interactive elements; reduced motion respected
- [x] Gutter rule: no horizontal overflow at 320px / 768px / 1280px

### Visual QA checklist (post Phase 7)
1. Hero: 3-panel grid balanced on desktop; stacked on mobile
2. Layer strip: compact link only; 10 icons fill shell on desktop; no top clip on SVG motifs
3. **No mosaic** on hub
4. Rails: products show price/rating when BFF supplies them
5. Signature: “Spa edit” loads ≥5 cards
6. Layer confidence: 4 promises, living-specific copy

---

## 10. Out of scope (this pass)

- L2 chapter page redesign (`/categories/home-and-living-furnishings/{slug}`) — follow-up plan
- L3 PLP layout changes
- PDP “Living with it” module (`CUSTOMER-FEELING-LIVING-WITH-IT-PLAN.md`) — separate track
- New sponsor/ad slots
- BFF schema version bump
- Converting other `linen`-layout consumers (none today — living only)

---

## 11. Implementation order

```mermaid
flowchart LR
  P0[Phase 0 Lock] --> P1[Phase 1 Hero grid]
  P1 --> P2[Phase 2 Layer strip]
  P2 --> P3[Phase 3 Mosaic skip]
  P3 --> P4[Phase 4 Rails + editorial]
  P4 --> P5[Phase 5 Confidence band]
  P5 --> P6[Phase 6 Art sweep]
  P6 --> P7[Phase 7 QA + deploy]
```

---

## 12. File checklist (create / touch)

| Area | Path |
|------|------|
| Plan | `LIVING-HUB-FEEL-GOOD-REDESIGN-PLAN.md` (this doc) |
| Lock | `buyer-web-app-ui-v1/src/features/catalogue/department-experience/living/livingPremiumLock.ts` |
| Hero | `hub-hero-variants/LinenHero.tsx` (v2 grid) |
| Strip | `LivingQuickLayerStrip.tsx` |
| Trust band | `LivingLayerConfidenceBand.tsx` or extend `DepartmentRestAssuredBand` |
| Hub compose | `DepartmentHubView.tsx`, `DepartmentExperienceShell.tsx` |
| CSS | `department-experience-tokens.css` (`[data-living-feel-good-hub]`) |
| Art | `scripts/generate-living-premium-art.mjs`, `validate-living-feel-good-art.mjs` |
| Assets | `public/assets/categories-experience/home-and-living-furnishings/**` |
| Mock lock | `buyer-web-app-api-local-mock/scripts/living-premium-content-lock.ts` |
| Validate | `validate-living-feel-good-phase0.mjs`, mock `catx:living:p{0,3,5}:validate` |
| Smoke | `scripts/smoke-living-premium-experience.sh`, `scripts/smoke-categories-experience.sh` |
| Catalog | `CATEGORIES-EXPERIENCE-CATALOG.md` addendum |

---

## 13. Rollback flag

Ship behind `LIVING_PREMIUM_DESIGN.feelGoodHub: true` in `livingPremiumLock.ts`. Setting `feelGoodHub: false` restores current linen premium stack (pill quick-jump + mosaic + story band) without deleting legacy CSS.

---

*Next step after approval: Phase 0 lock file + validator, then Phase 1 hero grid.*
