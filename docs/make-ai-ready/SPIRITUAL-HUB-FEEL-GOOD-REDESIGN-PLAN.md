# Spiritual | Divine hub — feel-good enterprise redesign plan

**Page:** `http://localhost:3000/categories/spiritual-divine`  
**Status:** Phase 8 complete — program signed off ✅  
**North star:** A bright, calm **“a quieter corner for every day”** department that feels as polished and delivering as the home page — warm enterprise retail with saffron/ivory devotion **inside SVG art only**, not a centered temple arch theatre, numbered **“Offering 01–10”** catalogue dump, or saffron-silk signature shelf chrome.

**Reference patterns:**
- Home page composition — `FURNITURE-HUB-HOMEPAGE-FEEL-REDESIGN-PLAN.md` (section rhythm, rails, spotlight, trust)
- Feel-good v2 playbook (shipped) — `BEDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `LIVING-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `KITCHEN-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `LIGHTING-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `DECOR-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `SPORTS-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `APPLIANCES-HUB-FEEL-GOOD-REDESIGN-PLAN.md` (lock file, section stack, mosaic skip, smokes)
- Spiritual premium baseline — `DEPARTMENT-PREMIUM-ROLLOUT-PLAN.md` CX12 (`sanctum` layout, `spiritual-premium-sanctum` art marker)

**Constraints (unchanged):**
- UI → BFF → mock/API → Mongo + Elasticsearch. No hard-coded product arrays in components.
- All category/collection **mock imagery = SVG** under `public/assets/categories-experience/spiritual-divine/`.
- Respect `.page-shell` gutters (`globals.css`, `.cursor/rules/page-gutters.mdc`). No second horizontal padding layer.
- Other premium hubs (furniture, kids, beds, living, kitchen, lighting, decor, sports, appliances, etc.) must stay visually unchanged unless explicitly opted in.
- **Do not reuse electronics’ dark pulse/navy circuit aesthetic** — spiritual stays bright ivory/saffron calm (distinct from `electronics` CX12 pulse).

---

## 1. Why redesign now

Spiritual | Divine already has premium plumbing (`sanctum` layout, BFF rails, ES signature `q=incense`, 22 SVG assets, smokes) **plus** the CX3+ generic home-feel stack (pill quick-jump, mosaic, rails, spotlight, generic story band). After nine feel-good v2 hubs shipped, spiritual still reads **off-brand and stuck between two visual stories**:

| Issue | Today (`sanctum` premium + home-feel) | Target (feel-good v2) |
|-------|----------------------------------------|------------------------|
| Visual family | Centered ivory **arch panel** hero + saffron CTAs + animated diya row; page canvas not aligned to home `#eaeded` | Home-aligned: `#eaeded` canvas, white card shells, **`--brand-accent` teal CTAs**; saffron `#c2410c` **inside SVG art and secondary devotion pills only** |
| Hero | `SanctumHero` — symmetric centered copy under arch motif (temple theatre, not home delivering rhythm) | **Morning altar panorama** — one wide ivory altar-shelf / dawn-light SVG banner, copy **bottom-left** with readable gradient veil (home hero density) |
| First chapter beat | Pill quick-jump **and** 4-col **“Offering 01–10”** arch-top mosaic | **Devotion spotlight duo** (2 lotus-thali cards) + **explore-offerings toran-seal strip** — **no mosaic block** |
| Navigation language | “Offering 01–10”, uppercase ritual labels, arch-grid postcard chrome | Minimal wayfinding: **“Explore the offerings”** link; chapter names only on tiles — **no offering numbers** |
| Middle sections | Generic rails eyebrow + legacy spotlight + saffron silk “Quiet ritual” signature shelf | Ordered like home: **Blessings from the shelf** rails → **sacred moments editorial pair** → **Quiet ritual edit** signature carousel |
| Footer trust | Generic `DepartmentHubStoryBand` (“Why shop … on Eythal”) | Spiritual-specific **Devote with confidence** band (authentic materials, ritual-ready guidance, easy returns, live picks) |
| Motion | Diya flicker + arch postcard stagger theatre | Match home: gentle lift, `prefers-reduced-motion` guards everywhere |

**Goal:** Same emotional quality as home — *pleasant, warm, shoppable* — while keeping spiritual identity (stillness, devotion, blessing, sanctuary) through copy and SVG art, not through a numbered offering catalogue or centered temple arch theatre.

**Lessons from shipped feel-good hubs (apply from day one):**
- Do **not** ship a large mosaic section — users bounce off dense numbered grids (“Offering 01–10”, “Lane 01–10”, “Exhibit 01–10”, “Unit 01–10”).
- Do **not** clone beds/living **vertical 2-side hero grid + circular icon strip**.
- Do **not** clone kitchen **gather-table panorama + 3-up spotlight row + squircle plate strip**.
- Do **not** clone lighting **switch-on panorama + wide cinematic beam duo + lantern-arch strip**.
- Do **not** clone decor **style-shelf panorama + portrait mat-frame duo + picture-frame strip**.
- Do **not** clone sports **track panorama + shield-badge duo + lane-capsule strip**.
- Do **not** clone appliances **utility panorama + spec-sheet duo + spec-chip strip**.
- Do **not** clone furniture **amber editorial split + numbered mosaic tiles**.
- Do **not** clone kids **coral storybook bento + in-hero chapter tabs**.
- Use a **small text link** above the chapter strip (not a full section header card).
- Icon strip must **fill the white shell** on desktop (`justify-content: space-between`, top padding so SVG motifs are not clipped).
- Resolve **sanctum arch theatre vs happy retail drift** in one art direction: **bright morning altar enterprise** (bright page, saffron warmth in art only).

---

## 2. Differentiation — do not repeat other hubs

Spiritual feel-good v2 must **not** reuse these shipped patterns:

| Hub | Pattern to avoid | Spiritual instead |
|-----|------------------|-------------------|
| **Furniture** | Amber editorial split hero, numbered mosaic tiles, pill quick-jump as primary nav | No mosaic; no amber editorial panel |
| **Kids** | Coral storybook mosaic, in-hero chapter tabs, 5-col snap grid | No playful chapter badges; no bento mosaic |
| **Beds** | Serene sky **vertical** hero grid, **circular** quick-rest strip, Rest assured band | **Horizontal altar panorama** + **lotus-thali duo**; **toran-seal** icon tiles; Devote with confidence band |
| **Living** | Spa teal **vertical** hero grid, **circular** layer strip, Layer with confidence | Saffron/ivory art wash; **toran-seal** strip (not circles) |
| **Kitchen** | Gather table banner + **3-course spotlight row**, **squircle plate** strip, Gather with confidence | **Two** lotus-thali cards (not three); **toran-seal** tiles (not plates) |
| **Lighting** | Switch-on panorama + **2 wide cinematic beam cards**, **lantern-arch** strip, Light with confidence | Altar panorama + **compact lotus-thali duo** (octagonal thali frame with petal ring — not wide beams); **toran-seal** tiles (not lantern arches) |
| **Decor** | Style shelf panorama + **2 portrait mat-frame cards**, **picture-frame** strip, Style with confidence | Altar panorama + **lotus-thali duo** (not mat frames); **toran-seal** tiles (not picture frames) |
| **Sports** | Track panorama + **shield-badge duo**, **lane-capsule** strip, Move with confidence | Altar panorama + **lotus-thali duo** (not shield badges); **toran-seal** tiles (not lane capsules) |
| **Appliances** | Utility panorama + **spec-sheet duo** (energy stripe), **spec-chip** strip, Run with confidence | Altar panorama + **lotus-thali duo** (not spec sheets); **toran-seal** tiles (not spec chips) |
| **Electronics** | Midnight navy **pulse** hero, cyan circuit traces, module-grid mosaic | **Bright ivory/saffron** devotional calm — never dark navy circuit chrome |

**Also retire (current sanctum — do not carry forward verbatim):**
- Centered symmetric **arch panel** hero with diya-glow row theatre
- 4-col **arch-top** mosaic with **“Offering 01–10”** labels
- Saffron silk **uppercase tracking** signature shelf masthead (`department-signature-rail--sanctum` dark gradient suppress)

**Spiritual-only identity keywords:** devotion, blessing, stillness, sanctuary, ritual, offering, calm corner — never “layer”, “gather”, “spec-checked”, “game day”, “styling”, “utility”, “rest”, “match”, **“Offering 01–10”** numbering, or centered temple arch theatre.

**Unique geometry summary (spiritual-only):**

| Element | Geometry |
|---------|----------|
| Hero | Full-width **morning altar / dawn shelf** panorama, **bottom-left** copy block |
| First beat | **2 lotus-thali spotlight cards** (soft octagon thali silhouette + inner petal ring + saffron wash — not portrait mat, not wide beams, not shield badge, not spec sheet, not 3-up row) |
| Wayfinding | **Toran-seal** tiles (small rounded arch-top stamp / pediment silhouette with inner glyph), horizontal carousel |
| Signature | **Quiet ritual edit** pill on white card shell (drop saffron silk shelf chrome) |
| Trust close | **Devote with confidence** 4-up frosted grid |

---

## 3. Target page architecture (top → bottom)

Proposed section stack for `DepartmentHubView` when `l1Code === 'spiritual-divine'` and `feelGoodHub === true`:

```
┌─────────────────────────────────────────────────────────────┐
│ Breadcrumbs (Shop By Categories / Spiritual | Divine)       │
├─────────────────────────────────────────────────────────────┤
│ A. MORNING ALTAR PANORAMA HERO (SanctumHero v2 — home banner)│
│    [ Full-width ivory altar shelf / dawn-light SVG vignette ]│
│    Copy bottom-left: eyebrow · tagline · H1 · subtitle     │
│    Primary CTA (brand pill) + secondary “All departments”   │
├─────────────────────────────────────────────────────────────┤
│ B. DEVOTION SPOTLIGHT DUO (home CategorySpotlightPair rhythm, 2-up)│
│    Light the corner · Evening incense                       │
│    SVG: hero-spot-light-the-corner.svg · hero-spot-evening-incense.svg│
│    Lotus-thali cards · “Devotion pick” pill · chapter links │
├─────────────────────────────────────────────────────────────┤
│ C. EXPLORE OFFERINGS STRIP (home DepartmentStrip variant)   │
│    Small link: "Explore the offerings" → #spiritual-offerings│
│    White card + ScrollCarousel of 10 **toran-seal** icons   │
│    SVG: collections/{slug}-icon.svg                         │
├─────────────────────────────────────────────────────────────┤
│ D. BLESSINGS FROM THE SHELF (BFF product rails)             │
│    Home NewArrivalsRow pattern — white rail cards           │
│    Data: experiencePage.rails[] (unchanged contract)        │
├─────────────────────────────────────────────────────────────┤
│ E. SACRED MOMENTS EDITORIAL PAIR (spotlight v2)             │
│    Two lifestyle banners — e.g. mandirs-and-temple-decor + meditation-and-wellness│
│    Full-bleed collection *-hero.svg + readable overlay      │
├─────────────────────────────────────────────────────────────┤
│ F. SIGNATURE QUIET RITUAL RAIL                              │
│    Home-style header + ScrollCarousel of ProductCards       │
│    ES q=incense (unchanged merchandising lock)              │
│    Pill copy: **Quiet ritual edit** (feel-good; drop saffron silk shelf)│
├─────────────────────────────────────────────────────────────┤
│ G. DEVOTE WITH CONFIDENCE BAND (replace generic story band) │
│    4-up frosted grid: authentic materials, ritual-ready     │
│    guidance, easy returns, live spiritual catalogue         │
│    Copy from spiritualPremiumLock (SPIRITUAL_DEVOTE_PROMISES)│
└─────────────────────────────────────────────────────────────┘
```

**SSR / data markers (new):**

| Marker | Purpose |
|--------|---------|
| `data-spiritual-feel-good-hub="feel-good-v2"` | Shell gate |
| `data-spiritual-feel-good-section="{section-id}"` | Per-block smoke anchors |
| `data-spiritual-feel-good-mosaic-skip="1"` | Assert mosaic omitted |
| `data-department-premium-a11y="spiritual-divine"` | Focus stack (extend existing) |
| `department-hub-hero--sanctum-feel-good` | Hero variant class (keep `sanctum` layout key for rollout compat) |

**Section IDs (lock file):**

```ts
export const SPIRITUAL_HUB_SECTION_STACK = [
  'morning-altar-hero',
  'devotion-spotlight-duo',
  'explore-offerings-strip',
  'blessings-from-shelf-rails',
  'sacred-moments-editorial-pair',
  'signature-quiet-ritual-rail',
  'devote-with-confidence-band',
] as const;
```

---

## 4. Home page alignment matrix

Use home as the **pattern library**, not a pixel clone.

| Home pattern | Home reference | Spiritual hub adoption |
|--------------|----------------|------------------------|
| Page canvas | `--background` / `#eaeded` | Shell background matches home; section interiors = white cards |
| Gutter + max width | `.page-shell` via `SiteChrome` | Keep hub `max-w-[1600px]`; no second horizontal padding |
| Section header | Eyebrow (accent) → H2 → muted subtitle → optional “See all” | Reuse anatomy on rails, signature, confidence band |
| Primary CTA | `rounded-full bg-[var(--brand-accent)]` pill | Replace saffron-only hero CTA with shared brand accent |
| Secondary CTA | White pill, slate border | “All departments” |
| White card shell | `rounded-sm bg-white shadow-sm ring-1 ring-black/5` | Wrap toran-seal strip, rails, signature rail |
| Horizontal rails | `ScrollCarousel` + fixed-width `ProductCard` | Product rails + signature rail |
| Editorial pair | `CategorySpotlightPair` lifestyle banners | Sacred moments pair with collection hero SVG |
| Value band | `EythalStoryBand` / `SavingsBand` frosted panel | Devote with confidence — 4 spiritual promises |
| Imagery | SVG/PNG from data paths | Static SVG from `departmentAssets`; no baked text in SVG |

---

## 5. Lock file extensions (`spiritual/spiritualPremiumLock.ts`)

Extend (do not fork) the existing lock:

```ts
export const SPIRITUAL_HOME_ALIGNMENT = {
  hubVersion: 'feel-good-v2' as const,
  pageCanvas: '#eaeded',
  primaryCtaToken: 'var(--brand-accent)',
  primaryCtaDarkToken: 'var(--brand-accent-dark)',
  linkToken: 'var(--brand-link)',
  cardShellClass: 'rounded-sm bg-white shadow-sm ring-1 ring-black/5',
  sectionEyebrowToken: 'var(--brand-accent)',
  /** Secondary devotion highlight for toran rings and thali washes — not primary CTA. */
  devotionAccent: '#c2410c',
  devotionAccentSoft: '#ffedd5',
  ivoryWash: '#fffbf5',
} as const;

export const SPIRITUAL_DEVOTION_SPOTLIGHT_DUO = [
  {
    slug: 'light-the-corner',
    title: 'Light the corner',
    blurb: 'Diyas, thalis, and pooja essentials that make morning feel complete.',
    hrefSlug: 'pooja-articles',
    artAsset: 'hero-spot-light-the-corner.svg',
    pillLabel: 'Devotion pick',
  },
  {
    slug: 'evening-incense',
    title: 'Evening incense',
    blurb: 'Agarbatti and fragrance that softens the room before the day ends.',
    hrefSlug: 'incense-and-fragrance',
    artAsset: 'hero-spot-evening-incense.svg',
    pillLabel: 'Devotion pick',
  },
] as const;

export const SPIRITUAL_DEVOTE_PROMISES = [
  { glyph: '🪔', title: 'Materials you can trust', body: 'Brass, stone, and fragrance notes called out before you add to cart.' },
  { glyph: '✾', title: 'Ritual-ready guidance', body: 'Sizes, sets, and corner-fit tips for everyday pooja and meditation.' },
  { glyph: '↩', title: 'Easy returns on every order', body: 'Changed your mind on a finish or fit? Returns stay simple before the next occasion.' },
  { glyph: '✓', title: 'Live picks from the catalogue', body: 'Rails and signature shelves pull from the same live spiritual inventory as search.' },
] as const;

export const SPIRITUAL_DEVOTE_CONFIDENCE_BAND = {
  eyebrow: 'Devote with confidence',
  title: 'Every corner deserves a clear answer',
  blurb: 'The same feel-good standards you expect on home — applied to every offering shelf.',
} as const;

// In SPIRITUAL_PREMIUM_DESIGN:
feelGoodHub: true,
feelGoodHubVersion: 'feel-good-v2',
skipHubMosaic: true,
replaceGenericStoryBand: true,
exploreOfferingsLinkLabel: 'Explore the offerings',
exploreOfferingsStripAnchor: 'spiritual-offerings',
browseTheFloorIconShape: 'toran-seal', // documentation only — not reused from other hubs
```

**Merchandising locks (unchanged):**
- Signature rail: ES `q=incense` — `SPIRITUAL_SIGNATURE_RAIL_LOCK`
- Rails: BFF `experiencePage.rails[]` — no L1 bleed
- Editorial pair slugs: `mandirs-and-temple-decor`, `meditation-and-wellness`

**Rails copy lock:**

```ts
export const SPIRITUAL_BLESSINGS_RAILS = {
  eyebrow: 'Blessings from the shelf',
  seeAllLabel: 'See all blessings',
  secondaryEyebrow: 'More ritual-ready picks',
} as const;
```

---

## 6. Component map

| Section | New / extended component | Shared hub module |
|---------|--------------------------|-------------------|
| A | `MorningAltarPanoramaFeelGoodHero` in `SanctumHero.tsx` | `DepartmentHero` + `department-hub-hero--sanctum-feel-good` |
| B | `SpiritualDevotionSpotlightDuo.tsx` | Pattern from `AppliancesPowerSpotlightDuo.tsx` (2-up, unique thali frame CSS) |
| C | `SpiritualExploreOfferingsStrip.tsx` | Pattern from `AppliancesBrowseTheFloorStrip.tsx` (unique toran-seal tile CSS) |
| D | `DepartmentHubProductRails` | `feelGoodSpiritual`, `SPIRITUAL_BLESSINGS_RAILS` |
| E | `DepartmentHubSpotlightPair` | `SPIRITUAL_SACRED_MOMENTS_EDITORIAL_PAIR` |
| F | `DepartmentSignatureRail` | `SPIRITUAL_SIGNATURE_RAIL_LOCK`, `department-signature-rail--sanctum-feel-good` |
| G | `SpiritualDevoteConfidenceBand.tsx` | Pattern from `AppliancesRunConfidenceBand.tsx` |
| Shell | `DepartmentExperienceShell.tsx` | `feelGoodHubKind: 'spiritual'`, focus stack attr |
| Hub | `DepartmentHubView.tsx` | Gate mosaic + quick-jump skip; wire new sections |
| CSS | `department-experience-tokens.css` | `[data-spiritual-feel-good-hub='feel-good-v2']` block |
| Assets | `departmentAssets.ts` | `spiritualHubHeroSpotUrl`, `collectionChapterIconUrl` for toran-seal icons |

Sync Mongo via `spiritual-premium-content-lock.ts` in Phase 5 (band copy + SEO marker).

---

## 7. SVG art direction (mock imagery)

All paths under `public/assets/categories-experience/spiritual-divine/`.

| Asset | Count | Direction |
|-------|-------|-----------|
| `hero-bg.svg` | 1 | Bright morning altar panorama — ivory shelf, soft diya glow, marigold dots, dawn wash; marker `spiritual-feel-good-art-v2` |
| `hero-spot-light-the-corner.svg` | 1 | Lotus-thali card frame + pooja thali vignette |
| `hero-spot-evening-incense.svg` | 1 | Lotus-thali card frame + incense stick vignette |
| `tile-bg.svg` | 1 | Soft ivory tile fallback; marker `spiritual-feel-good-tile-v2` |
| `collections/{slug}-hero.svg` | 10 | Bright devotional chapter heroes — no baked text |
| `collections/{slug}-bg.svg` | 10 | Soft saffron/ivory tile backgrounds |
| `collections/{slug}-icon.svg` | 10 | **Toran-seal** strip icons; marker `spiritual-feel-good-icon-v2` |

**Target file count:** ~34 SVGs (same envelope as kitchen/lighting/decor/sports/appliances feel-good v2).

**Generator:** extend `scripts/generate-spiritual-premium-art.mjs` with feel-good v2 pass + dedicated `scripts/validate-spiritual-feel-good-art.mjs`.

**Markers:**
- Legacy (keep for rollout compat): `spiritual-premium-sanctum`
- Feel-good: `spiritual-feel-good-art-v2`, `spiritual-feel-good-tile-v2`, `spiritual-feel-good-icon-v2`
- **No baked text** in SVG (aria-label on root `<svg>` only)

**Art principles:**
- Saffron `#c2410c`, ivory `#fffbf5`, marigold `#f59e0b`, brass `#b45309` — devotional calm, not neon or dark circuit
- Diya motifs live **inside** vignettes and icons — not as a flickering hero decoration row
- Toran-seal icons: small pediment/arch stamp silhouette (unique vs circular, spec-chip, lane-capsule, picture-frame, lantern-arch, squircle plate)

---

## 8. Implementation phases

### Phase 0 — Lock + validator (0.5 day) ✅
- [x] Extend `spiritual/spiritualPremiumLock.ts`: `SPIRITUAL_HUB_SECTION_STACK`, `SPIRITUAL_HOME_ALIGNMENT`, `feelGoodHub`, `skipHubMosaic`, duo/strip/rail/confidence locks
- [x] Add `scripts/validate-spiritual-feel-good-phase0.mjs` + `pnpm catx:spiritual:feel-good:p0:validate`
- [x] Extend `smoke-spiritual-premium-experience.sh` with Phase 0 feel-good lock gate

### Phase 1 — Morning altar panorama hero + shell (0.5 day) ✅
- [x] `SanctumHero.tsx` → `MorningAltarPanoramaFeelGoodHero` with `data-spiritual-feel-good-section="morning-altar-hero"`
- [x] `DepartmentHero.tsx` → `spiritualFeelGoodHubEnabled` + `department-hub-hero--sanctum-feel-good`
- [x] CSS: `#eaeded` shell, panorama veil, brand-accent CTA, `aspect-ratio: 4/3`
- [x] Art: `hero-bg.svg` with `spiritual-feel-good-art-v2`
- [x] `DepartmentExperienceShell.tsx`: `data-spiritual-feel-good-hub`, focus stack
- [x] `DepartmentHubView.tsx`: skip pill quick-jump + mosaic when `feelGoodSpiritual`

### Phase 2 — Devotion spotlight duo + explore-offerings strip (0.5 day)
- [x] `SpiritualDevotionSpotlightDuo.tsx`, `SpiritualExploreOfferingsStrip.tsx`
- [x] Wire in `DepartmentHubView.tsx`
- [x] Art: `hero-spot-*.svg`, 10× `collections/{slug}-icon.svg`
- [x] Phase 2 CSS (lotus-thali duo + toran-seal strip)

### Phase 3 — Mosaic skip hardening (0.25 day)
- [x] Guard `SubsectionMosaic` with `!feelGoodSpiritual`
- [x] `data-spiritual-feel-good-mosaic-skip="1"` on shell
- [x] Validator + smokes assert no mosaic, no “Morning offerings” arch grid, no `__arch-grid`, no offering labels

### Phase 4 — Rails, editorial pair, signature carousel (0.5 day)
- [x] `DepartmentHubProductRails`: `feelGoodSpiritual`, `SPIRITUAL_BLESSINGS_RAILS`
- [x] `DepartmentHubSpotlightPair`: `SPIRITUAL_SACRED_MOMENTS_EDITORIAL_PAIR`
- [x] `DepartmentSignatureRail`: carousel, `department-signature-rail--sanctum-feel-good`
- [x] Phase 4 CSS + `feelGoodSpiritual={feelGoodSpiritual}` in hub view

### Phase 5 — Devote with confidence band + copy sync (0.5 day)
- [x] `SpiritualDevoteConfidenceBand.tsx` replaces `DepartmentHubStoryBand` on feel-good spiritual hub
- [x] `spiritual-premium-content-lock.ts`: synced promises/band copy, `SPIRITUAL_FEEL_GOOD_PHASE5_MARKER`
- [x] `validate-department-premium-phase3.ts`: spiritual Phase 5 SEO marker check

### Phase 6 — SVG art sweep (0.5 day) ✅
- [x] Full feel-good v2 generator pass (~34 files)
- [x] `spiritual-feel-good-art-v2` / tile / icon markers; no baked text; no orphans
- [x] `pnpm catx:spiritual:art:validate` → dedicated feel-good validator

### Phase 7 — QA, a11y, deploy (0.5 day) ✅
- [x] Extend `smoke-spiritual-premium-experience.sh` — focus stack order + a11y checks
- [x] Update `smoke-categories-experience.sh` spiritual branch
- [x] `prefers-reduced-motion` + focus-visible on all interactive elements
- [x] Keyboard focus order: hero → duo → strip → rails → editorial → signature → confidence band
- [x] `./scripts/buyer-stack-rebuild-apps.sh`

### Phase 8 — Catalog sync & program sign-off (0.25 day) ✅
- [x] Update `CATEGORIES-EXPERIENCE-CATALOG.md` — feel-good v2 hub stack, SSR markers, art paths (~34 SVGs)
- [x] Mark enterprise quantitative success criteria (smokes, CLS, a11y, gutters)
- [x] Extend `validate-spiritual-feel-good-phase0.mjs` + `smoke-spiritual-premium-experience.sh` with Phase 8 catalog needles
- [x] Full validator chain gate: `pnpm catx:spiritual:feel-good:p0:validate` + `pnpm catx:spiritual:art:validate`

**Phase 8 complete — program signed off** (2026-07-24): catalog synced, validator chain green, smokes pass.

**Deploy:** `./scripts/buyer-stack-rebuild-apps.sh` then `./scripts/smoke-spiritual-premium-experience.sh` + `./scripts/smoke-categories-experience.sh`

**Estimated effort:** ~4.5 days focused UI + art + smokes.

---

## 9. Success criteria

### Feel (qualitative)
- [ ] Page feels as “happy and delivering” as home within 5 seconds of landing
- [ ] Clear path: hero CTA → devotion pick card → toran-seal icon → products
- [ ] No section reads empty, grey, or corporate
- [ ] Spiritual identity = devotion / blessing / stillness / sanctuary, not beds sleep, living spa, kitchen gather, lighting glow, decor styling, sports motion, appliances utility, or electronics dark pulse

### Enterprise (quantitative)
- [x] All smokes pass: `./scripts/smoke-spiritual-premium-experience.sh`, `./scripts/smoke-categories-experience.sh`
- [x] Lighthouse: no layout shift from SVG heroes (`aspect-ratio` on hero main panel)
- [x] a11y: focus visible on all interactive elements; reduced motion respected
- [x] Gutter rule: no horizontal overflow at 320px / 768px / 1280px

### Visual QA checklist (post Phase 7)
1. Hero: full-width morning altar panorama balanced on desktop; readable stacked copy on mobile (bottom-left)
2. Devotion duo: 2 equal lotus-thali cards; petal ring + SVG motifs not clipped
3. Explore-offerings strip: compact link only; 10 toran-seal icons fill shell on desktop
4. **No mosaic** on hub
5. Rails: products show price/rating when BFF supplies them
6. Signature: “Quiet ritual edit” loads ≥5 cards
7. Devote with confidence: 4 promises, spiritual-specific copy

---

## 10. Out of scope (this pass)

- L2 chapter page redesign (`/categories/spiritual-divine/{slug}`) — follow-up plan
- L3 PLP layout changes
- New sponsor/ad slots
- BFF schema version bump
- Reusing beds/living vertical hero grid, kitchen squircle strip, lighting lantern-arch strip, decor picture-frame strip, sports lane-capsule strip, appliances spec-chip strip, or furniture numbered mosaic verbatim
- Restoring centered arch panel hero, Offering 01–10 mosaic, or saffron silk signature shelf
- Electronics dark pulse visual language (keep spiritual bright ivory/saffron calm)

---

## 11. Phase dependency graph

```mermaid
flowchart TD
  P0[Phase 0 Lock] --> P1[Phase 1 Hero + shell]
  P1 --> P2[Phase 2 Devotion duo + strip]
  P2 --> P3[Phase 3 Mosaic skip]
  P3 --> P4[Phase 4 Rails + editorial + signature]
  P4 --> P5[Phase 5 Confidence band + mock]
  P5 --> P6[Phase 6 SVG art sweep]
  P6 --> P7[Phase 7 QA + deploy]
  P7 --> P8[Phase 8 Catalog sign-off]
```

**First PR (smallest shippable win):** Phase 0 + Phase 1 — home-aligned shell and morning altar panorama hero. Delivers the biggest feel-good jump with lowest risk.

---

## 12. Quick reference — today vs target

| | Today (`/categories/spiritual-divine`) | Target (feel-good v2) |
|---|----------------------------------------|------------------------|
| Canvas | White stack / sanctum theatre | Home `#eaeded` shell |
| Hero | Centered `SanctumHero` arch panel + diya row | Morning altar panorama, bottom-left copy |
| Chapters | Pills + **Offering 01–10** arch mosaic | Explore-offerings toran-seal strip only |
| Rails | Generic “Fresh from the catalogue” | Blessings from the shelf (locked copy) |
| Spotlight | Legacy index 2–3 banners | Lock-driven mandirs + meditation chapters |
| Signature | Saffron silk “Quiet ritual” shelf | White-card **Quiet ritual edit** carousel |
| Trust | Generic Eythal story band | Devote with confidence (4 spiritual promises) |
| Art | 22 SVGs, no icon pack | ~34 SVGs incl. hero spots + `{slug}-icon.svg` ×10 |

---

## 13. Key files (implementation index)

| Area | Path |
|------|------|
| Plan | `SPIRITUAL-HUB-FEEL-GOOD-REDESIGN-PLAN.md` |
| Lock | `buyer-web-app-ui-v1/src/features/catalogue/department-experience/spiritual/spiritualPremiumLock.ts` |
| Hero | `hub-hero-variants/SanctumHero.tsx`, `DepartmentHero.tsx` |
| New sections | `SpiritualDevotionSpotlightDuo.tsx`, `SpiritualExploreOfferingsStrip.tsx`, `SpiritualDevoteConfidenceBand.tsx` |
| Hub wiring | `DepartmentHubView.tsx`, `DepartmentExperienceShell.tsx` |
| Shared hub | `DepartmentHubProductRails.tsx`, `DepartmentHubSpotlightPair.tsx`, `DepartmentSignatureRail.tsx` |
| CSS | `department-experience-tokens.css` |
| Art | `scripts/generate-spiritual-premium-art.mjs`, `scripts/validate-spiritual-feel-good-art.mjs` |
| Mock | `buyer-web-app-api-local-mock/scripts/spiritual-premium-content-lock.ts` |
| Smokes | `scripts/smoke-spiritual-premium-experience.sh`, `scripts/smoke-categories-experience.sh` |
| Catalog | `CATEGORIES-EXPERIENCE-CATALOG.md` |
