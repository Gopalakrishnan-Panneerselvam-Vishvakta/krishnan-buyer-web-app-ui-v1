# Kitchen & Dining hub — feel-good enterprise redesign plan

**Page:** `http://localhost:3000/categories/kitchen-and-dining`  
**Status:** Complete — feel-good v2 shipped (Phases 0–7)  
**North star:** A bright, happy **“gather & feast”** department that feels as polished and delivering as the home page — warm enterprise retail, not a dark chalkboard menu or a numbered course catalogue dump.

**Reference patterns:**
- Home page composition — `FURNITURE-HUB-HOMEPAGE-FEEL-REDESIGN-PLAN.md` (section rhythm, rails, spotlight, trust)
- Feel-good v2 playbook (shipped) — `BEDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `LIVING-HUB-FEEL-GOOD-REDESIGN-PLAN.md` (lock file, section stack, mosaic skip, smokes)
- Kitchen premium baseline — `DEPARTMENT-PREMIUM-ROLLOUT-PLAN.md` CX7 (`market` layout, `kitchen-premium-market` art marker)

**Constraints (unchanged):**
- UI → BFF → mock/API → Mongo + Elasticsearch. No hard-coded product arrays in components.
- All category/collection **mock imagery = SVG** under `public/assets/categories-experience/kitchen-and-dining/`.
- Respect `.page-shell` gutters (`globals.css`, `.cursor/rules/page-gutters.mdc`). No second horizontal padding layer.
- Other premium hubs (furniture, kids, beds, living, lighting, etc.) must stay visually unchanged unless explicitly opted in.

---

## 1. Why redesign now

Kitchen already has premium plumbing (`market` layout, BFF rails, ES signature `q=kitchen`, smokes) **plus** the CX3+ home-feel stack (quick-jump pills, mosaic, rails, spotlight, generic story band). After beds and living feel-good v2 shipped, kitchen still reads **off-brand and heavy**:

| Issue | Today (`market` premium + home-feel) | Target (feel-good v2) |
|-------|--------------------------------------|------------------------|
| Visual family | Dark chalkboard hero + cream menu mosaic + “Course 01–10” labels | Home-aligned: `#eaeded` canvas, white card shells, `--brand-accent` CTAs |
| Hero | Split `MarketHero` — green chalk panel + produce still-life (bespoke dark UI) | **Gather table banner** — one bright wide counter/table SVG + readable copy (home hero density, not chalkboard theatre) |
| First chapter beat | Pill quick-jump **and** 4-col menu mosaic | **Three-course spotlight row** (3 equal cards) + **pick-a-course icon strip** — **no mosaic block** |
| Navigation language | “Course 01–10”, dotted menu rules | Minimal wayfinding: **“Pick a course”** link; chapter names only on tiles |
| Middle sections | Generic rails eyebrow + spotlight + butcher-paper signature | Ordered like home: **Chef’s picks** rails → **gather editorial pair** → **Gather edit** signature carousel |
| Footer trust | Generic `DepartmentHubStoryBand` (“Why shop … on Eythal”) | Kitchen-specific **Gather with confidence** band (fragile serveware, durable cookware, returns, live picks) |
| Motion | Market CSS + some home-feel hover | Match home: gentle lift, `prefers-reduced-motion` guards everywhere |

**Goal:** Same emotional quality as home — *pleasant, warm, shoppable* — while keeping kitchen identity (gather, feast, table joy) through copy and SVG art, not through a separate dark “restaurant menu” design language.

**Lessons from beds + living feel-good (apply from day one):**
- Do **not** ship a large mosaic section — users bounce off dense numbered grids.
- Do **not** clone beds/living **vertical 2-side hero grid + circular icon strip** — kitchen gets its **own geometry** (see §3).
- Use a **small text link** above the chapter strip (not a full section header card).
- Icon strip must **fill the white shell** on desktop (`justify-content: space-between`, top padding so SVG motifs are not clipped).
- Avoid filler subtitles (“Ten market-fresh courses …” style).

---

## 2. Differentiation — do not repeat other hubs

Kitchen feel-good v2 must **not** reuse these shipped patterns:

| Hub | Pattern to avoid | Kitchen instead |
|-----|------------------|-----------------|
| **Furniture** | Amber editorial split, numbered mosaic tiles, pill quick-jump as primary nav | No mosaic; no editorial emoji panel; herb green is **secondary wash only** |
| **Kids** | Coral storybook mosaic, in-hero chapter tabs, 5-col snap grid | No playful chapter badges; no bento mosaic |
| **Beds** | Serene sky **vertical** hero grid (1 large + 2 stacked side tiles), **circular** quick-rest strip, Rest assured band | **Horizontal** gather hero + **3-course row**; **squircle plate** icon frames; Gather with confidence band |
| **Living** | Spa teal **vertical** hero grid, **circular** layer strip, Layer with confidence, ES `q=bath` | Warm citrus/herb counter art; **plate-shaped** strip frames; Gather edit + ES `q=kitchen` unchanged |

**Kitchen-only identity keywords:** gather, feast, table, counter, plated, host — never “ritual”, “layer”, “spa”, “room”, or “course number”.

---

## 3. Target page architecture (top → bottom)

Proposed section stack for `DepartmentHubView` when `l1Code === 'kitchen-and-dining'` and `feelGoodHub === true`:

```
┌─────────────────────────────────────────────────────────────┐
│ Breadcrumbs (Shop By Categories / Kitchen & Dining)         │
├─────────────────────────────────────────────────────────────┤
│ A. GATHER TABLE HERO (MarketHero v2 — home banner, not chalk)│
│    [ Full-width bright counter / table-setting SVG ]        │
│    Eyebrow · tagline · H1 · subtitle · feeling · trust      │
│    Primary CTA (brand pill) + secondary “All departments”   │
├─────────────────────────────────────────────────────────────┤
│ B. THREE-COURSE SPOTLIGHT ROW (home ShopCardsGrid rhythm)   │
│    3 equal cards: Cookware · Dinnerware · Serveware          │
│    SVG: hero-spot-{slug}.svg · short blurb · “Host pick” pill│
├─────────────────────────────────────────────────────────────┤
│ C. PICK-A-COURSE STRIP (home DepartmentStrip variant)       │
│    Small link: "Pick a course" → #kitchen-pick-a-course     │
│    White card + ScrollCarousel of 10 **squircle plate** icons│
│    SVG: collections/{slug}-icon.svg                         │
├─────────────────────────────────────────────────────────────┤
│ D. CHEF'S PICKS (BFF product rails)                         │
│    Home NewArrivalsRow pattern — white rail cards           │
│    Data: experiencePage.rails[] (unchanged contract)        │
├─────────────────────────────────────────────────────────────┤
│ E. GATHER EDITORIAL PAIR (spotlight v2)                     │
│    Two lifestyle banners — e.g. baking + bar-glasses        │
│    Full-bleed collection *-hero.svg + readable overlay      │
├─────────────────────────────────────────────────────────────┤
│ F. SIGNATURE GATHER RAIL                                    │
│    Home-style header + ScrollCarousel of ProductCards       │
│    ES q=kitchen (unchanged merchandising lock)              │
│    Pill copy: **Gather edit** (feel-good; drop butcher-paper chrome)│
├─────────────────────────────────────────────────────────────┤
│ G. GATHER WITH CONFIDENCE BAND (replace generic story band) │
│    4-up frosted grid: fragile serveware care, durable cookware,│
│    easy returns, live kitchen catalogue                     │
│    Copy from kitchenPremiumLock (KITCHEN_GATHER_PROMISES)   │
└─────────────────────────────────────────────────────────────┘
```

**Remove / defer on feel-good kitchen:**
- Standalone `DepartmentHubQuickJump` pill rail (replaced by C).
- `SubsectionMosaic` market menu grid (removed — same decision as beds/living v2).
- Generic `DepartmentHubStoryBand` (replaced by G).
- Dark `MarketHero` chalkboard split panel (`department-hub-hero__market-board`).
- Mosaic lead card (“Today’s menu” H2 block).

**Locked section IDs** (`KITCHEN_HUB_SECTION_STACK`):

```ts
[
  'gather-table-hero',
  'course-spotlight-trio',
  'pick-a-course-strip',
  'chefs-picks-rails',
  'gather-editorial-pair',
  'signature-gather-rail',
  'gather-confidence-band',
]
```

**Why this stack is unique:** beds/living use a **2-side vertical hero grid**; kitchen uses **one banner + 3-up horizontal spotlights** (closer to home’s deal/card row). beds/living use **circular** chapter icons; kitchen uses **squircle plate frames** (`rounded-[1.35rem]`, subtle herb ring).

---

## 4. Home page alignment matrix

Use home as the **pattern library**, not a pixel clone.

| Home pattern | Home reference | Kitchen hub adoption |
|--------------|----------------|----------------------|
| Page canvas | `--background` / `--surface-muted` `#eaeded` | Shell background matches home; section interiors = white cards |
| Gutter + max width | `.page-shell` via `SiteChrome` | Keep hub `max-w-[1600px]`; align padding to `--page-gutter*` |
| Section header | Eyebrow (accent) → H2 → muted subtitle → optional “See all” | Use on rails + signature only; **not** on chapter strip |
| Primary CTA | `rounded-full bg-[var(--brand-accent)]` pill | Replace market green rectangular CTA with shared accent token |
| Secondary CTA | White pill, slate border | “All departments” / first collection |
| White card shell | `rounded-sm bg-white shadow-sm ring-1 ring-black/5` | Wrap spotlight row, icon strip, rails, signature rail |
| Pastel emphasis | Deal cards: rose/emerald/sky rotation | Assign citrus / herb / cream washes to spotlight trio + editorial pair |
| Horizontal rails | `ScrollCarousel` + ~190–210px tiles | Product rails + signature rail use same carousel primitive |
| Editorial pair | `CategorySpotlightPair` lifestyle banners | Two mid-list chapters with SVG hero art |
| Value band | `SavingsBand` / `EythalStoryBand` frosted panel | **Gather with confidence** — 4 kitchen-specific promises |
| Department wayfinding | `DepartmentStrip` circular icons | **`KitchenPickCourseStrip`** — squircle plate icons + compact link |
| Imagery | SVG/PNG from data; no baked text in art | Static SVG from `departmentAssets`; BFF hero URL optional overlay |

**Key files to mirror (not duplicate):**
- `src/app/globals.css` — brand tokens
- `src/features/home/components/HomeSections.tsx` — card shells, CTAs, `ShopCardsGrid` rhythm for section B
- `src/components/commerce/ScrollCarousel.tsx` — horizontal scroll
- `src/features/catalogue/department-experience/LivingQuickLayerStrip.tsx` — strip wiring reference (swap shape + copy)
- `src/features/catalogue/department-experience/living/livingPremiumLock.ts` — lock file + section stack pattern
- `docs/DESIGN-PRINCIPLES.md` — feel-good rules

---

## 5. Visual system — kitchen × home

### 5.1 Palette (shift from dark market menu to shared brand + herb accent)

| Token | Home | Kitchen hub (proposed) |
|-------|------|-------------------------|
| Page canvas | `#eaeded` | Same — hub shell background |
| Primary CTA | `--brand-accent` `#27bdbb` | Same (happy delivering = on-brand teal) |
| Section accent eyebrow | `--brand-accent` | Same on rails/signature |
| Gather wash | — | Warm cream `#fffbeb` / herb mint `#dcfce7` / citrus `#fef9c3` **inside** cards only |
| Department accent | `#15803d` herb green | **Secondary** only — icon rings, art frames, “Host pick” pills — not primary CTA |
| Text | `slate-900` headings, `slate-600` body | Same scale as home |

Keep `--department-accent: #15803d` as a **secondary** gather highlight, not the primary CTA color (match beds sleep-accent and living spa-accent pattern).

### 5.2 Typography

| Role | Class pattern (match home) |
|------|----------------------------|
| Eyebrow | `text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-accent)]` |
| Section H2 | `text-xl font-bold sm:text-2xl text-slate-900` |
| Hero H1 | `text-2xl sm:text-3xl font-bold tracking-tight text-slate-900` |
| Feeling line | `text-sm text-slate-600` or `text-amber-900/80` on spotlight cards |
| Compact link | `text-sm font-medium text-[var(--brand-link)] hover:underline` |
| Trust / meta | `text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500` |

### 5.3 Surfaces & motion

- **Cards:** white shell + optional inner pastel gradient (citrus/herb/cream rotation by chapter index).
- **Hover:** subtle lift on spotlight cards and plate icons; rail tile lift; disabled under `prefers-reduced-motion`.
- **Spacing:** section rhythm aligned with living/beds feel-good v2 (`1.75rem` stack gap); icon strip top padding prevents SVG clip.
- **Shell markers:** `data-kitchen-feel-good-hub="feel-good-v2"` + `data-kitchen-feel-good-focus-stack` on `DepartmentExperienceShell`.

---

## 6. SVG art pack (mock imagery)

**Root:** `public/assets/categories-experience/kitchen-and-dining/`  
**Generator:** `scripts/generate-kitchen-premium-art.mjs` (extend for feel-good v2)  
**Validator:** `scripts/validate-kitchen-feel-good-art.mjs` (new; mirror living)  
**Markers:** retain `kitchen-premium-market` + add `kitchen-feel-good-art-v2` / `kitchen-feel-good-tile-v2` on every managed file.

### 6.1 Managed files (~35)

| Asset | Purpose |
|-------|---------|
| `hero-bg.svg` | Gather table hero — wide counter / table setting still-life (bright cream + citrus, **no chalkboard**) |
| `hero-spot-cookware.svg` | Spotlight card — pots, pans, ladles |
| `hero-spot-dinnerware.svg` | Spotlight card — plates, bowls stack |
| `hero-spot-serveware.svg` | Spotlight card — serving bowls, platters |
| `tile-bg.svg` | Hub index / fallback tile |
| `collections/{slug}-hero.svg` ×10 | Editorial + chapter heroes |
| `collections/{slug}-bg.svg` ×10 | Tile / card backgrounds |
| `collections/{slug}-icon.svg` ×10 | Pick-a-course squircle icons |

**Ten L2 slugs:** `cookware`, `dinnerware`, `teaware-and-drinkware`, `baking`, `containers-and-carriers`, `bar-glasses`, `kitchen-cleaning`, `kitchen-tools`, `serveware`, `kitchen-linen`.

### 6.2 Art direction (distinct from other departments)

- **Palette:** cream counter `#fffbeb`, herb `#15803d`, citrus `#eab308`, warm wood `#92400e` accents — **no near-black chalk panels**, no spa teal, no serene blue, no amber editorial wash.
- **Motifs:** cutting boards, stacked plates, mugs, herb sprigs, serving spoons — simplified geometric vignettes (same generator discipline as living/beds).
- **No baked `<text>`** in SVG — all copy lives in React components only (feel-good v2 rule).
- **No orphan assets** — deprecate any legacy market-only files via `DEPRECATED_ORPHANS` in generator.

---

## 7. Component map

| Section | New / changed component | Notes |
|---------|-------------------------|-------|
| A | `MarketHero.tsx` → `GatherTableHero` branch when `feelGoodHub` | Reuse `HeroVariantProps`; register feel-good shell classes `department-hub-hero--market-feel-good` |
| B | `KitchenCourseSpotlightRow.tsx` | New — 3-up grid; data from `KITCHEN_COURSE_SPOTLIGHT_TILES` in lock |
| C | `KitchenPickCourseStrip.tsx` | New — squircle icons; anchor `id="kitchen-pick-a-course"` |
| D | `DepartmentHubProductRails.tsx` | Add `feelGoodKitchen` flag + `KITCHEN_CHEFS_PICKS_RAILS` copy |
| E | `DepartmentHubSpotlightPair.tsx` | Add `feelGoodKitchen` + `KITCHEN_GATHER_EDITORIAL_PAIR` slugs |
| F | `DepartmentSignatureRail.tsx` | Carousel for kitchen feel-good; pill **Gather edit**; class `department-signature-rail--market-feel-good` |
| G | `KitchenGatherConfidenceBand.tsx` | New — replaces story band when `feelGoodKitchen` |
| Shell | `DepartmentExperienceShell.tsx` | `feelGoodHubKind: 'kitchen'`, focus stack attr |
| Hub | `DepartmentHubView.tsx` | Gate mosaic + quick-jump skip; wire new sections |
| Lock | `kitchen/kitchenPremiumLock.ts` | `KITCHEN_HUB_SECTION_STACK`, promises, spotlight tiles, copy |
| Mock | `kitchen-premium-content-lock.ts` | Sync SEO + page content with feel-good copy |
| CSS | `department-experience-tokens.css` | `[data-kitchen-feel-good-hub='feel-good-v2']` block |

---

## 8. Copy lock (Phase 0 sketch)

Add to `kitchen/kitchenPremiumLock.ts`:

```ts
export const KITCHEN_PREMIUM_DESIGN = {
  feelGoodHub: true,
  feelGoodHubVersion: 'feel-good-v2',
  chooseCourseLinkLabel: 'Pick a course',
  chefsPicksEyebrow: "Chef's picks",
  signaturePillLabel: 'Gather edit',
  gatherConfidenceEyebrow: 'Gather with confidence',
  gatherConfidenceTitle: 'Everything for tables that stay late',
};

export const KITCHEN_COURSE_SPOTLIGHT_TILES = [
  { slug: 'cookware', title: 'Cookware', blurb: '…', artAsset: 'hero-spot-cookware.svg' },
  { slug: 'dinnerware', title: 'Dinnerware', blurb: '…', artAsset: 'hero-spot-dinnerware.svg' },
  { slug: 'serveware', title: 'Serveware', blurb: '…', artAsset: 'hero-spot-serveware.svg' },
];

export const KITCHEN_GATHER_PROMISES = [ /* 4 cards — fragile serveware, durable cookware, returns, live picks */ ];
```

---

## 9. Data & BFF (no contract break)

| Surface | Source | Change |
|---------|--------|--------|
| Collections list | BFF subsections + manifest fallback | None |
| Hero image URL | BFF `hero.imageUrl` | Optional; static SVG remains fallback |
| Product rails | BFF `rails[]` | None |
| Signature rail | ES search `q=kitchen` | None (104+ organic hits in catalogue) |
| Trust copy | UI lock → Mongo page content | New `KITCHEN_GATHER_PROMISES` block in Phase 5 |
| Spotlight slugs | UI lock | `baking` + `bar-glasses` (or lock-driven pair) |

---

## 10. Phased delivery

### Phase 0 — Lock + home alignment spec (0.5 day) ✅
- [x] Create `kitchen/kitchenPremiumLock.ts` feel-good section (or extend existing lock)
- [x] `KITCHEN_HUB_SECTION_STACK`, home token mapping, spotlight trio, gather promises
- [x] `pnpm catx:kitchen:feel-good:p0:validate` (new script, mirror living)

### Phase 1 — Gather table hero + shell (1 day) ✅
- [x] `MarketHero` feel-good branch — full-width banner, brand CTAs, `#eaeded` shell
- [x] `data-kitchen-feel-good-hub="feel-good-v2"` on shell
- [x] Regenerate `hero-bg.svg` + 3 spotlight SVGs; hero aspect-ratio CLS guard

### Phase 2 — Pick-a-course strip (0.5 day) ✅
- [x] `KitchenCourseSpotlightRow.tsx` — three-course spotlight row below hero
- [x] `KitchenPickCourseStrip.tsx` — link + 10 squircle plate icons
- [x] Skip `DepartmentHubQuickJump` when `feelGoodKitchen`
- [x] Generate `collections/{slug}-icon.svg` (10 chapter icons)

### Phase 3 — Mosaic skip (0.25 day) ✅
- [x] `DepartmentHubView`: skip `SubsectionMosaic` when `feelGoodKitchen`
- [x] Smokes assert no mosaic marker, no “Today’s menu” leak

### Phase 4 — Rails, editorial pair, signature carousel (1 day) ✅
- [x] Chef’s picks rails + gather editorial pair + signature gather rail (carousel, ES `q=kitchen`)
- [x] Smokes: rails render, signature ≥5 cards, spotlight hrefs

### Phase 5 — Gather with confidence band + copy sync (0.5 day) ✅
- [x] `KitchenGatherConfidenceBand` replaces story band
- [x] `kitchen-premium-content-lock.ts` sync
- [x] `pnpm catx:kitchen:p3:validate`

### Phase 6 — SVG art sweep (0.5 day) ✅
- [x] Full feel-good v2 generator pass (35 files)
- [x] `kitchen-feel-good-art-v2` / `kitchen-feel-good-tile-v2` markers; no baked text; no orphans
- [x] `pnpm catx:kitchen:art:validate` → dedicated feel-good validator

### Phase 7 — QA, a11y, deploy (0.5 day) ✅
- [x] Extend `smoke-kitchen-premium-experience.sh` — focus stack order smokes
- [x] Update `smoke-categories-experience.sh` kitchen branch (mosaic skip, strip, focus stack)
- [x] `prefers-reduced-motion` + focus-visible on all interactive elements
- [x] Keyboard focus order: hero → spotlight trio → strip → rails → editorial → signature → confidence band
- [x] `./scripts/buyer-stack-rebuild-apps.sh`

**Deploy:** `./scripts/buyer-stack-rebuild-apps.sh` then `./scripts/smoke-kitchen-premium-experience.sh` + `./scripts/smoke-categories-experience.sh`

**Estimated effort:** ~4.5 days focused UI + art + smokes.

---

## 11. Success criteria

### Feel (qualitative)
- [ ] Page feels as “happy and delivering” as home within 5 seconds of landing
- [ ] Clear path: hero CTA → spotlight card → plate icon → products
- [ ] No section reads empty, grey, or corporate
- [ ] Kitchen identity = gather & feast / table joy, not beds sleep, living spa, or furniture amber

### Enterprise (quantitative)
- [x] All smokes pass: `./scripts/smoke-kitchen-premium-experience.sh`, `./scripts/smoke-categories-experience.sh`
- [x] Lighthouse: no layout shift from SVG heroes (`aspect-ratio` on hero main panel)
- [x] a11y: focus visible on all interactive elements; reduced motion respected
- [x] Gutter rule: no horizontal overflow at 320px / 768px / 1280px

### Visual QA checklist (post Phase 7)
1. Hero: full-width gather banner balanced on desktop; readable stacked copy on mobile
2. Spotlight trio: 3 equal cards; SVG motifs not clipped
3. Pick-a-course strip: compact link only; 10 squircle icons fill shell on desktop
4. **No mosaic** on hub
5. Rails: products show price/rating when BFF supplies them
6. Signature: “Gather edit” loads ≥5 cards
7. Gather with confidence: 4 promises, kitchen-specific copy

---

## 12. Out of scope (this pass)

- L2 chapter page redesign (`/categories/kitchen-and-dining/{slug}`) — follow-up plan
- L3 PLP layout changes
- New sponsor/ad slots
- BFF schema version bump
- Converting other `market`-layout consumers (none today — kitchen only)
- Reusing beds/living vertical hero grid or circular icon strip verbatim

---

## 13. Implementation order

```mermaid
flowchart LR
  P0[Phase 0 Lock] --> P1[Phase 1 Gather hero]
  P1 --> P2[Phase 2 Course strip]
  P2 --> P3[Phase 3 Mosaic skip]
  P3 --> P4[Phase 4 Rails + editorial]
  P4 --> P5[Phase 5 Confidence band]
  P5 --> P6[Phase 6 Art sweep]
  P6 --> P7[Phase 7 QA + deploy]
```

**First PR (smallest shippable win):** Phase 0 + Phase 1 — home-aligned shell and gather table hero. Delivers the biggest feel-good jump with lowest risk.

---

## 14. Key files (implementation index)

| Area | Path |
|------|------|
| Route | `buyer-web-app-ui-v1/src/app/categories/[...slug]/page.tsx` |
| Hub compose | `buyer-web-app-ui-v1/src/features/catalogue/department-experience/DepartmentHubView.tsx` |
| Hero | `hub-hero-variants/MarketHero.tsx` |
| Copy lock | `kitchen/kitchenPremiumLock.ts` (to create / extend) |
| Theme | `themes/l1/kitchen-and-dining.theme.ts` |
| Layout config | `hubLayoutConfig.ts` (legacy market — keep for non-feel-good fallback) |
| CSS | `department-experience-tokens.css` |
| SVG generator | `scripts/generate-kitchen-premium-art.mjs` |
| Smokes | `scripts/smoke-kitchen-premium-experience.sh` |
| Home reference | `features/home/components/HomeSections.tsx`, `HeroCarousel.tsx` |
| Prior plans | `BEDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `LIVING-HUB-FEEL-GOOD-REDESIGN-PLAN.md` |

---

*Shipped: feel-good v2 hub live at `/categories/kitchen-and-dining` — verify with smokes after any follow-up edits.*
