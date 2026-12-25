# Sports & Fitness hub — feel-good enterprise redesign plan

**Page:** `http://localhost:3000/categories/sports-and-fitness`  
**Status:** Phase 8 complete — program signed off ✅  
**North star:** A bright, happy **“your next win starts at home”** department that feels as polished and delivering as the home page — energetic enterprise retail with teal/lime motion **inside SVG art only**, not a dark scoreboard theatre, skewed lime CTAs, or numbered **“Lane 01–10”** catalogue dump.

**Reference patterns:**
- Home page composition — `FURNITURE-HUB-HOMEPAGE-FEEL-REDESIGN-PLAN.md` (section rhythm, rails, spotlight, trust)
- Feel-good v2 playbook (shipped) — `BEDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `LIVING-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `KITCHEN-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `LIGHTING-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `DECOR-HUB-FEEL-GOOD-REDESIGN-PLAN.md` (lock file, section stack, mosaic skip, smokes)
- Sports premium baseline — `DEPARTMENT-PREMIUM-ROLLOUT-PLAN.md` CX10 (`stadium` layout, `sports-premium-stadium` art marker)

**Constraints (unchanged):**
- UI → BFF → mock/API → Mongo + Elasticsearch. No hard-coded product arrays in components.
- All category/collection **mock imagery = SVG** under `public/assets/categories-experience/sports-and-fitness/`.
- Respect `.page-shell` gutters (`globals.css`, `.cursor/rules/page-gutters.mdc`). No second horizontal padding layer.
- Other premium hubs (furniture, kids, beds, living, kitchen, lighting, decor, etc.) must stay visually unchanged unless explicitly opted in.

---

## 1. Why redesign now

Sports & Fitness already has premium plumbing (`stadium` layout, BFF rails, ES signature `q=badminton`, 22 SVG assets, smokes) **plus** the CX3+ home-feel stack (pill quick-jump, mosaic, rails, spotlight, generic story band). After seven feel-good v2 hubs shipped, sports still reads **off-brand and stuck between two visual stories**:

| Issue | Today (`stadium` premium + home-feel) | Target (feel-good v2) |
|-------|----------------------------------------|------------------------|
| Visual family | Diagonal teal→lime gradient hero + skewed lime CTAs + italic uppercase theatre; page canvas not aligned to home `#eaeded` | Home-aligned: `#eaeded` canvas, white card shells, **`--brand-accent` teal CTAs**; lime `#a3e635` **inside SVG art and secondary pills only** |
| Hero | Split `StadiumHero` — motion stripes panel + bold italic type (bespoke dark-energy UI) | **Warm-up track panorama** — one bright wide court/track/yoga-floor SVG banner, copy **bottom-left** with readable gradient veil (home hero density, not stadium gradient theatre) |
| First chapter beat | Pill quick-jump **and** horizontal **“Lane 01–10”** track-lane mosaic | **Play spotlight duo** (2 shield-badge cards) + **pick-your-gear icon strip** — **no mosaic block** |
| Navigation language | “Lane 01–10”, lane labels, scoreboard shelf chrome | Minimal wayfinding: **“Pick your gear”** link; chapter names only on tiles — **no lane numbers** |
| Middle sections | Generic rails eyebrow + legacy spotlight + dark scoreboard “Game night” signature | Ordered like home: **Fresh from the field** rails → **match-day editorial pair** → **Game day edit** signature carousel |
| Footer trust | Generic `DepartmentHubStoryBand` (“Why shop … on Eythal”) | Sports-specific **Move with confidence** band (size/fit clarity, durable gear, easy returns, live picks) |
| Motion | Stadium skew hover + lane stagger theatre | Match home: gentle lift, `prefers-reduced-motion` guards everywhere |

**Goal:** Same emotional quality as home — *pleasant, warm, shoppable* — while keeping sports identity (move, play, match, train) through copy and SVG art, not through a numbered lane catalogue or dark scoreboard chrome.

**Lessons from shipped feel-good hubs (apply from day one):**
- Do **not** ship a large mosaic section — users bounce off dense numbered grids (“Lane 01–10”, “Exhibit 01–10”, “Course 01–10”).
- Do **not** clone beds/living **vertical 2-side hero grid + circular icon strip**.
- Do **not** clone kitchen **3-up spotlight row + squircle plate strip**.
- Do **not** clone lighting **wide cinematic beam duo + lantern-arch strip**.
- Do **not** clone decor **portrait mat-frame duo + picture-frame strip**.
- Do **not** clone furniture **amber editorial split + numbered mosaic tiles**.
- Do **not** clone kids **coral storybook bento + in-hero chapter tabs**.
- Use a **small text link** above the chapter strip (not a full section header card).
- Icon strip must **fill the white shell** on desktop (`justify-content: space-between`, top padding so SVG motifs are not clipped).
- Resolve **stadium gradient vs happy retail drift** in one art direction: **bright morning track enterprise** (bright page, lime/teal energy in art only).

---

## 2. Differentiation — do not repeat other hubs

Sports feel-good v2 must **not** reuse these shipped patterns:

| Hub | Pattern to avoid | Sports instead |
|-----|------------------|----------------|
| **Furniture** | Amber editorial split hero, numbered mosaic tiles, pill quick-jump as primary nav | No mosaic; no editorial emoji panel; amber is **not** the sports accent |
| **Kids** | Coral storybook mosaic, in-hero chapter tabs, 5-col snap grid | No playful chapter badges; no bento mosaic |
| **Beds** | Serene sky **vertical** hero grid (1 large + 2 stacked side tiles), **circular** quick-rest strip, Rest assured band | **Horizontal track panorama hero** + **shield-badge duo**; **lane-capsule** icon tiles; Move with confidence band |
| **Living** | Spa teal **vertical** hero grid, **circular** layer strip, Layer with confidence | Teal/lime art wash; **stadium lane capsule** strip (not circles); Game day edit + ES `q=badminton` unchanged |
| **Kitchen** | Gather table banner + **3-course spotlight row**, **squircle plate** strip, Gather with confidence | **Two** shield-badge cards (not three); **lane capsule** tiles (not plates); Move with confidence band |
| **Lighting** | Switch-on panorama + **2 wide cinematic beam cards**, **lantern-arch** strip, Light with confidence | Track panorama + **compact shield-badge duo** (badge silhouette frame, not wide beams); **lane capsule** tiles (not arches) |
| **Decor** | Style shelf panorama + **2 portrait mat-frame cards**, **picture-frame** strip, Style with confidence | Track/court panorama + **shield-badge duo** (not mat frames); **lane capsule** tiles (not picture frames) |

**Sports-only identity keywords:** move, play, match, train, active, gear, personal best, game day — never “ritual”, “layer”, “gather”, “glow”, “corner”, “styling”, “course”, “rest”, “spa”, **“Lane 01–10”** numbering, or scoreboard theatre.

**Unique geometry summary (sports-only):**

| Element | Geometry |
|---------|----------|
| Hero | Full-width **warm-up track / court / yoga-floor** panorama, **bottom-left** copy block |
| First beat | **2 shield-badge spotlight cards** (soft octagon / trophy-badge silhouette — not portrait mat, not wide beams, not 3-up row) |
| Wayfinding | **Lane-capsule** tiles (horizontal rounded stadium lane markers with inner stripe + glyph), horizontal carousel |
| Signature | **Game day edit** pill on white card shell (drop dark scoreboard shelf) |
| Trust close | **Move with confidence** 4-up frosted grid |

---

## 3. Target page architecture (top → bottom)

Proposed section stack for `DepartmentHubView` when `l1Code === 'sports-and-fitness'` and `feelGoodHub === true`:

```
┌─────────────────────────────────────────────────────────────┐
│ Breadcrumbs (Shop By Categories / Sports & Fitness)         │
├─────────────────────────────────────────────────────────────┤
│ A. WARM-UP TRACK PANORAMA HERO (StadiumHero v2 — home banner)│
│    [ Full-width bright court/track/yoga-floor SVG vignette ]│
│    Copy bottom-left: eyebrow · tagline · H1 · subtitle     │
│    Primary CTA (brand pill) + secondary “All departments”   │
├─────────────────────────────────────────────────────────────┤
│ B. PLAY SPOTLIGHT DUO (home CategorySpotlightPair rhythm, 2-up)│
│    Train at home · Rally ready                              │
│    SVG: hero-spot-train-at-home.svg · hero-spot-rally-ready.svg│
│    Shield-badge cards · “Play pick” pill · chapter links    │
├─────────────────────────────────────────────────────────────┤
│ C. PICK YOUR GEAR STRIP (home DepartmentStrip variant)      │
│    Small link: "Pick your gear" → #sports-pick-your-gear    │
│    White card + ScrollCarousel of 10 **lane-capsule** icons │
│    SVG: collections/{slug}-icon.svg                         │
├─────────────────────────────────────────────────────────────┤
│ D. FRESH FROM THE FIELD (BFF product rails)                 │
│    Home NewArrivalsRow pattern — white rail cards           │
│    Data: experiencePage.rails[] (unchanged contract)        │
├─────────────────────────────────────────────────────────────┤
│ E. MATCH-DAY EDITORIAL PAIR (spotlight v2)                  │
│    Two lifestyle banners — e.g. fitness-and-yoga + racket-sports│
│    Full-bleed collection *-hero.svg + readable overlay      │
├─────────────────────────────────────────────────────────────┤
│ F. SIGNATURE GAME DAY RAIL                                  │
│    Home-style header + ScrollCarousel of ProductCards       │
│    ES q=badminton (unchanged merchandising lock)            │
│    Pill copy: **Game day edit** (feel-good; drop scoreboard)│
├─────────────────────────────────────────────────────────────┤
│ G. MOVE WITH CONFIDENCE BAND (replace generic story band)   │
│    4-up frosted grid: size/fit clarity, durable gear,       │
│    easy returns, live sports catalogue                      │
│    Copy from sportsPremiumLock (SPORTS_MOVE_PROMISES)       │
└─────────────────────────────────────────────────────────────┘
```

**Remove / defer on feel-good sports:**
- Standalone `DepartmentHubQuickJump` pill rail (replaced by C).
- `SubsectionMosaic` lane-stack grid (removed — same decision as beds/living/kitchen/lighting/decor v2).
- Generic `DepartmentHubStoryBand` (replaced by G).
- Legacy split diagonal stadium hero (`department-hub-hero__stadium-split` + motion stripe panel + skewed CTAs).
- Mosaic lead card (“Pick your lane” H2 block with lane rules).
- **Lane 01–10** postcard labels (`department-postcard__lane-label`).
- Dark scoreboard signature shelf chrome (`department-signature-rail--stadium` dark panel).

**Locked section stack (for shell focus order + smokes):**

```ts
export const SPORTS_HUB_SECTION_STACK = [
  'warm-up-track-hero',
  'play-spotlight-duo',
  'pick-your-gear-strip',
  'fresh-field-rails',
  'match-day-editorial-pair',
  'signature-game-day-rail',
  'move-confidence-band',
] as const;
```

---

## 4. Home page alignment matrix

Use home as the **pattern library**, not a pixel clone.

| Home pattern | Home reference | Sports hub adoption |
|--------------|----------------|---------------------|
| Page canvas | `--background` / `--surface-muted` `#eaeded` | Shell background matches home; section interiors = white cards |
| Gutter + max width | `.page-shell` via `SiteChrome` | Keep hub `max-w-[1600px]`; align padding to `--page-gutter*` |
| Section header | Eyebrow (accent) → H2 → muted subtitle → optional “See all” | Use on rails + signature only; **not** on chapter strip |
| Primary CTA | `rounded-full bg-[var(--brand-accent)]` pill | Replace skewed lime gradient stadium CTA with shared accent token |
| Secondary CTA | White pill, slate border | “All departments” / first collection |
| White card shell | `rounded-sm bg-white shadow-sm ring-1 ring-black/5` | Wrap shield duo, icon strip, rails, signature rail |
| Pastel emphasis | Deal cards: rose/emerald/sky rotation | Assign mint `#ccfbf1` / lime `#ecfccb` / teal `#99f6e4` washes **inside** cards only |
| Horizontal rails | `ScrollCarousel` + ~190–210px tiles | Product rails + signature rail use same carousel primitive |
| Editorial pair | `CategorySpotlightPair` lifestyle banners | Two mid-list chapters with SVG hero art |
| Value band | `SavingsBand` / `EythalStoryBand` frosted panel | **Move with confidence** — 4 sports-specific promises |
| Department wayfinding | `DepartmentStrip` circular icons | **`SportsPickYourGearStrip`** — lane-capsule icons + compact link |
| Imagery | SVG/PNG from data; no baked text in art | Static SVG from `departmentAssets`; BFF hero URL optional overlay |

**Key files to mirror (not duplicate):**
- `src/app/globals.css` — brand tokens
- `src/features/home/components/HomeSections.tsx` — card shells, CTAs, section rhythm
- `src/components/commerce/ScrollCarousel.tsx` — horizontal scroll
- `src/features/catalogue/department-experience/DecorBrowseCornersStrip.tsx` — strip wiring reference (swap shape + copy)
- `src/features/catalogue/department-experience/decor/decorPremiumLock.ts` — lock file + section stack pattern
- `docs/DESIGN-PRINCIPLES.md` — feel-good rules (if present)

---

## 5. Visual system — sports × home

### 5.1 Palette (shift from stadium gradient to shared brand + lime accent)

| Token | Home | Sports hub (proposed) |
|-------|------|------------------------|
| Page canvas | `#eaeded` | Same — hub shell background |
| Primary CTA | `--brand-accent` `#27bdbb` | Same (happy delivering = on-brand teal) |
| Section accent eyebrow | `--brand-accent` | Same on rails/signature |
| Active wash | — | Mint `#ccfbf1` / lime `#ecfccb` / teal `#99f6e4` **inside** cards and SVG art only |
| Department accent | `#0d9488` teal | **Secondary** only — lane capsule rings, “Play pick” pills, art highlights — not primary CTA |
| Text | `slate-900` headings, `slate-600` body | Same scale as home |

Keep `--department-accent: #0d9488` as a **secondary** active highlight, not the primary CTA color (match beds sleep-accent, kitchen herb-accent, decor curated-accent pattern).

### 5.2 Typography

| Role | Class pattern (match home) |
|------|----------------------------|
| Eyebrow | `text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-accent)]` |
| Section H2 | `text-xl font-bold sm:text-2xl text-slate-900` |
| Hero H1 | `text-2xl sm:text-3xl font-bold tracking-tight text-slate-900` |
| Feeling line | `text-sm text-slate-600` or `text-teal-900/80` on spotlight cards |
| Compact link | `text-sm font-medium text-[var(--brand-link)] hover:underline` |
| Trust / meta | `text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500` |

**Drop on feel-good v2:** italic uppercase hero titles, skewed CTA transforms, lane-number monospace labels.

### 5.3 Motion

- Card hover: `translateY(-2px)` + shadow deepen (home lift).
- Strip icons: subtle scale on hover; lane stripe shimmer **disabled** under `prefers-reduced-motion`.
- Hero: no parallax; static SVG with gradient veil only.

---

## 6. Copy lock (proposed updates)

Add to `sports/sportsPremiumLock.ts` (feel-good v2 block):

```ts
export const SPORTS_HOME_ALIGNMENT = {
  hubVersion: 'feel-good-v2' as const,
  pageCanvas: '#eaeded',
  primaryCtaToken: 'var(--brand-accent)',
  primaryCtaDarkToken: 'var(--brand-accent-dark)',
  linkToken: 'var(--brand-link)',
  cardShellClass: 'rounded-sm bg-white shadow-sm ring-1 ring-black/5',
  sectionEyebrowToken: 'var(--brand-accent)',
  activeAccent: '#0d9488',
  activeAccentSoft: '#ccfbf1',
  limeWash: '#ecfccb',
} as const;

export const SPORTS_PREMIUM_DESIGN = {
  // …existing fields…
  feelGoodHub: true,
  feelGoodHubVersion: 'feel-good-v2',
  skipHubMosaic: true,
  replaceGenericStoryBand: true,
  pickYourGearLinkLabel: 'Pick your gear',
  pickYourGearStripAnchor: 'sports-pick-your-gear',
  iconFrameShape: 'lane-capsule' as const,
};

export const SPORTS_PLAY_SPOTLIGHT_DUO = [
  {
    slug: 'train-at-home',
    hrefSlug: 'fitness-and-yoga',
    artAsset: 'hero-spot-train-at-home.svg',
    pillLabel: 'Play pick',
    title: 'Train at home',
    blurb: 'Mats, bands, and weights for sessions that fit your schedule.',
  },
  {
    slug: 'rally-ready',
    hrefSlug: 'racket-sports',
    artAsset: 'hero-spot-rally-ready.svg',
    pillLabel: 'Play pick',
    title: 'Rally ready',
    blurb: 'Rackets and court gear for quick backyard matches.',
  },
] as const;

export const SPORTS_MOVE_PROMISES = [
  { title: 'Size and fit, spelled out', body: '…' },
  { title: 'Gear built to take a beating', body: '…' },
  { title: 'Easy returns on every order', body: '…' },
  { title: 'Live picks from the catalogue', body: '…' },
] as const;

export const SPORTS_MOVE_CONFIDENCE_BAND = {
  eyebrow: 'Move with confidence',
  title: 'Every match deserves a clear answer',
  blurb: 'The same feel-good standards you expect on home — applied to every gear shelf.',
} as const;

export const SPORTS_FRESH_FIELD_RAILS = {
  primaryEyebrow: 'Fresh from the field',
  secondaryEyebrow: 'More match-ready picks',
} as const;

export const SPORTS_MATCH_DAY_EDITORIAL_PAIR = ['fitness-and-yoga', 'racket-sports'] as const;

export const SPORTS_SIGNATURE_RAIL_LOCK = {
  // …existing ES q=badminton…
  pillLabel: 'Game day edit', // feel-good rename; drop scoreboard chrome
};
```

Sync Mongo via `sports-premium-content-lock.ts` in Phase 5.

---

## 7. SVG art direction (mock imagery)

All assets under `public/assets/categories-experience/sports-and-fitness/`. **No baked `<text>`** in SVG — labels come from React/Mongo only.

| Asset | Count | Direction |
|-------|------:|-----------|
| `hero-bg.svg` | 1 | Bright morning track/court panorama — yoga mat + racket + water bottle vignette on teal-tinted turf; marker `sports-feel-good-art-v2` |
| `tile-bg.svg` | 1 | Hub index tile; marker `sports-feel-good-tile-v2` |
| `hero-spot-train-at-home.svg` | 1 | Shield-badge frame: mat + dumbbell silhouette |
| `hero-spot-rally-ready.svg` | 1 | Shield-badge frame: racket + shuttle silhouette |
| `collections/{slug}-bg.svg` | 10 | L2 mosaic/chapter bg (keep `sports-premium-stadium` marker for L2 continuity) |
| `collections/{slug}-hero.svg` | 10 | L2 chapter hero banners |
| `collections/{slug}-icon.svg` | 10 | **Lane-capsule** strip icons — horizontal rounded rect + inner motion stripe + collection glyph |

**Target file count:** ~34 SVGs (same envelope as kitchen/lighting/decor feel-good v2).

**Generator:** extend `scripts/generate-sports-premium-art.mjs` with feel-good v2 pass + dedicated `scripts/validate-sports-feel-good-art.mjs`.

**Art markers:**
- Legacy: `sports-premium-stadium` (L2 chapter continuity)
- Feel-good: `sports-feel-good-art-v2`, `sports-feel-good-tile-v2`

---

## 8. Component & file map

| Section | Component (new or extend) | Notes |
|---------|----------------------------|-------|
| A | `StadiumHero.tsx` → `WarmUpTrackPanoramaFeelGoodHero` | Full-width banner; drop split diagonal panel |
| B | `SportsPlaySpotlightDuo.tsx` | New — shield-badge cards from `SPORTS_PLAY_SPOTLIGHT_DUO` |
| C | `SportsPickYourGearStrip.tsx` | New — lane-capsule icons, “Pick your gear” → `#sports-pick-your-gear` |
| D | `DepartmentHubProductRails` | `feelGoodSports`, `SPORTS_FRESH_FIELD_RAILS` |
| E | `DepartmentHubSpotlightPair` | `SPORTS_MATCH_DAY_EDITORIAL_PAIR` |
| F | `DepartmentSignatureRail` | `SPORTS_SIGNATURE_RAIL_LOCK`, `department-signature-rail--stadium-feel-good` |
| G | `SportsMoveConfidenceBand.tsx` | New — replaces story band when `feelGoodSports` |
| Shell | `DepartmentExperienceShell.tsx` | `feelGoodHubKind: 'sports'`, focus stack attr |
| Hub | `DepartmentHubView.tsx` | Gate mosaic + quick-jump skip; wire new sections |
| Lock | `sports/sportsPremiumLock.ts` | Extend with section stack, promises, play duo, feel-good flags |
| Mock | `sports-premium-content-lock.ts` | Sync SEO + page content with feel-good copy |
| CSS | `department-experience-tokens.css` | `[data-sports-feel-good-hub='feel-good-v2']` block |
| Assets | `departmentAssets.ts` | `sportsHubHeroSpotUrl`, `collectionChapterIconUrl` for sports icons |

---

## 9. Phased implementation

### Phase 0 — Lock & home alignment spec (0.5 day) ✅
- [x] Extend `sports/sportsPremiumLock.ts` — `SPORTS_HUB_SECTION_STACK`, `SPORTS_HOME_ALIGNMENT`, feel-good flags, `skipHubMosaic: true`
- [x] `validate-sports-feel-good-phase0.mjs` + `pnpm catx:sports:feel-good:p0:validate`
- [x] `DepartmentExperienceShell.tsx`: `data-sports-feel-good-hub`, focus stack
- [x] `DepartmentHubView.tsx`: skip pill quick-jump + mosaic when `feelGoodSports`

### Phase 1 — Warm-up track panorama hero + shell (0.5 day)
- [x] `StadiumHero.tsx`: `WarmUpTrackPanoramaFeelGoodHero`
- [x] `DepartmentHero.tsx`: `department-hub-hero--stadium-feel-good`
- [x] CSS: `#eaeded` shell, panorama veil, brand-accent CTA, `aspect-ratio: 4/3`
- [x] Art: `hero-bg.svg` with `sports-feel-good-art-v2`
- [x] `departmentAssets.ts`: `sportsHubHeroSpotUrl`

### Phase 2 — Play spotlight duo + pick-your-gear strip (0.5 day)
- [x] `SportsPlaySpotlightDuo.tsx` — shield-badge cards from `SPORTS_PLAY_SPOTLIGHT_DUO`
- [x] `SportsPickYourGearStrip.tsx` — lane-capsule icons, “Pick your gear” → `#sports-pick-your-gear`
- [x] Art: `hero-spot-train-at-home.svg`, `hero-spot-rally-ready.svg`, 10 `collections/{slug}-icon.svg`
- [x] Phase 2 CSS in `department-experience-tokens.css`
- [x] Wire in `DepartmentHubView.tsx`

### Phase 3 — Mosaic skip (0.25 day)
- [x] `DepartmentHubView.tsx`: skip `SubsectionMosaic` when `feelGoodSports`
- [x] `DepartmentExperienceShell.tsx`: `data-sports-feel-good-mosaic-skip="1"`
- [x] Smokes assert no mosaic / no “Pick your lane” lead / no lane-number labels / no `__lane-stack` grid

### Phase 4 — Rails, editorial pair, signature carousel (0.5 day)
- [x] `DepartmentHubProductRails`: `feelGoodSports`, `SPORTS_FRESH_FIELD_RAILS`
- [x] `DepartmentHubSpotlightPair`: `SPORTS_MATCH_DAY_EDITORIAL_PAIR`
- [x] `DepartmentSignatureRail`: `SPORTS_SIGNATURE_RAIL_LOCK` (**Game day edit**), carousel, `department-signature-rail--stadium-feel-good`
- [x] Phase 4 CSS + `feelGoodSports={feelGoodSports}` in hub view

### Phase 5 — Move with confidence band + copy sync (0.5 day)
- [x] `SportsMoveConfidenceBand.tsx` replaces `DepartmentHubStoryBand` on feel-good sports
- [x] `sports-premium-content-lock.ts`: synced promises/band copy, `SPORTS_FEEL_GOOD_PHASE5_MARKER`
- [x] `validate-department-premium-phase3.ts`: sports Phase 5 SEO marker check

### Phase 6 — SVG art sweep (0.5 day)
- [x] Full feel-good v2 generator pass (~34 files)
- [x] `sports-feel-good-art-v2` / `sports-feel-good-tile-v2` markers; no baked text; no orphans
- [x] `pnpm catx:sports:art:validate` → dedicated feel-good validator

### Phase 7 — QA, a11y, deploy (0.5 day)
- [x] Extend `smoke-sports-premium-experience.sh` — focus stack order + a11y checks
- [x] Update `smoke-categories-experience.sh` sports branch (mosaic skip, strip, focus stack)
- [x] `prefers-reduced-motion` + focus-visible on all interactive elements
- [x] Keyboard focus order: hero → play duo → strip → rails → editorial → signature → confidence band
- [x] `./scripts/buyer-stack-rebuild-apps.sh`

### Phase 8 — Catalog sync & program sign-off (0.25 day) ✅
- [x] Update `CATEGORIES-EXPERIENCE-CATALOG.md` — feel-good v2 hub stack, SSR markers, art paths (~34 SVGs)
- [x] Mark enterprise quantitative success criteria (smokes, CLS, a11y, gutters)
- [x] Extend `validate-sports-feel-good-phase0.mjs` + `smoke-sports-premium-experience.sh` with Phase 8 catalog needles
- [x] Full validator chain gate: `pnpm catx:sports:feel-good:p0:validate` + `pnpm catx:sports:art:validate`

**Deploy:** `./scripts/buyer-stack-rebuild-apps.sh` then `./scripts/smoke-sports-premium-experience.sh` + `./scripts/smoke-categories-experience.sh`

**Estimated effort:** ~4.5 days focused UI + art + smokes.

---

## 10. Success criteria

### Feel (qualitative)
- [ ] Page feels as “happy and delivering” as home within 5 seconds of landing
- [ ] Clear path: hero CTA → play pick card → lane capsule icon → products
- [ ] No section reads empty, grey, or corporate
- [ ] Sports identity = move / play / match / train, not beds sleep, living spa, kitchen gather, lighting glow, decor styling, or furniture amber editorial

### Enterprise (quantitative)
- [x] All smokes pass: `./scripts/smoke-sports-premium-experience.sh`, `./scripts/smoke-categories-experience.sh`
- [x] Lighthouse: no layout shift from SVG heroes (`aspect-ratio` on hero main panel)
- [x] a11y: focus visible on all interactive elements; reduced motion respected
- [x] Gutter rule: no horizontal overflow at 320px / 768px / 1280px

### Visual QA checklist (post Phase 7)
1. Hero: full-width warm-up track panorama balanced on desktop; readable stacked copy on mobile (bottom-left)
2. Play duo: 2 equal shield-badge cards; SVG motifs not clipped
3. Pick-your-gear strip: compact link only; 10 lane-capsule icons fill shell on desktop
4. **No mosaic** on hub
5. Rails: products show price/rating when BFF supplies them
6. Signature: “Game day edit” loads ≥5 cards
7. Move with confidence: 4 promises, sports-specific copy

---

## 11. Out of scope (this pass)

- L2 chapter page redesign (`/categories/sports-and-fitness/{slug}`) — follow-up plan
- L3 PLP layout changes
- New sponsor/ad slots
- BFF schema version bump
- Reusing beds/living vertical hero grid, kitchen squircle strip, lighting lantern-arch strip, decor picture-frame strip, or furniture numbered mosaic verbatim
- Restoring diagonal gradient hero, skewed lime CTAs, or dark scoreboard signature shelf

---

## 12. Phase dependency graph

```mermaid
flowchart TD
  P0[Phase 0 Lock] --> P1[Phase 1 Hero + shell]
  P1 --> P2[Phase 2 Play duo + strip]
  P2 --> P3[Phase 3 Mosaic skip]
  P3 --> P4[Phase 4 Rails + editorial + signature]
  P4 --> P5[Phase 5 Confidence band + mock]
  P5 --> P6[Phase 6 SVG art sweep]
  P6 --> P7[Phase 7 QA + deploy]
  P7 --> P8[Phase 8 Catalog sign-off]
```

**First PR (smallest shippable win):** Phase 0 + Phase 1 — home-aligned shell and warm-up track panorama hero. Delivers the biggest feel-good jump with lowest risk.

---

## 13. Quick reference — today vs target

| | Today (`/categories/sports-and-fitness`) | Target (feel-good v2) |
|---|------------------------------------------|------------------------|
| Canvas | White stack / stadium gradients | Home `#eaeded` shell |
| Hero | Split diagonal teal→lime `StadiumHero` + italic uppercase | Warm-up track panorama, bottom-left copy |
| Chapters | Pills + **Lane 01–10** lane-stack mosaic | Pick-your-gear lane-capsule strip only |
| Rails | Generic “Fresh from the catalogue” | Fresh from the field (locked copy) |
| Spotlight | Legacy index 2–3 banners | Lock-driven fitness-and-yoga + racket-sports |
| Signature | Dark scoreboard “Game night” shelf | White-card **Game day edit** carousel |
| Trust | Generic Eythal story band | Move with confidence (4 sports promises) |
| Art | 22 SVGs, no icon pack | ~34 SVGs incl. hero spots + `{slug}-icon.svg` ×10 |

---

## 14. Key files (implementation index)

| Area | Path |
|------|------|
| Plan | `SPORTS-HUB-FEEL-GOOD-REDESIGN-PLAN.md` |
| Lock | `buyer-web-app-ui-v1/src/features/catalogue/department-experience/sports/sportsPremiumLock.ts` |
| Hero | `hub-hero-variants/StadiumHero.tsx`, `DepartmentHero.tsx` |
| New sections | `SportsPlaySpotlightDuo.tsx`, `SportsPickYourGearStrip.tsx`, `SportsMoveConfidenceBand.tsx` |
| Hub wiring | `DepartmentHubView.tsx`, `DepartmentExperienceShell.tsx` |
| Shared hub | `DepartmentHubProductRails.tsx`, `DepartmentHubSpotlightPair.tsx`, `DepartmentSignatureRail.tsx` |
| CSS | `department-experience-tokens.css` |
| Art | `scripts/generate-sports-premium-art.mjs`, `scripts/validate-sports-feel-good-art.mjs` |
| Mock | `buyer-web-app-api-local-mock/scripts/sports-premium-content-lock.ts` |
| Smokes | `scripts/smoke-sports-premium-experience.sh`, `scripts/smoke-categories-experience.sh` |
| Catalog | `CATEGORIES-EXPERIENCE-CATALOG.md` |

*Next step after approval: Phase 0 lock file + validator, then Phase 1 warm-up track panorama hero.*
