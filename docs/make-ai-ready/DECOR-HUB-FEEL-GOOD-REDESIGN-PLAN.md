# Home Décor hub — feel-good enterprise redesign plan

**Page:** `http://localhost:3000/categories/home-decor`  
**Status:** Phase 8 complete — program signed off ✅  
**North star:** A bright, happy **“style the corners that tell your story”** department that feels as polished and delivering as the home page — warm enterprise retail with rose-terracotta warmth **inside SVG art only**, not a dim museum hall, numbered exhibit catalogue, or generic Eythal promise footer.

**Reference patterns:**
- Home page composition — `FURNITURE-HUB-HOMEPAGE-FEEL-REDESIGN-PLAN.md` (section rhythm, rails, spotlight, trust)
- Feel-good v2 playbook (shipped) — `BEDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `LIVING-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `KITCHEN-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `LIGHTING-HUB-FEEL-GOOD-REDESIGN-PLAN.md` (lock file, section stack, mosaic skip, smokes)
- Home Décor premium baseline — `DEPARTMENT-PREMIUM-ROLLOUT-PLAN.md` CX9 (`gallery` layout, `decor-premium-gallery` art marker)

**Constraints (unchanged):**
- UI → BFF → mock/API → Mongo + Elasticsearch. No hard-coded product arrays in components.
- All category/collection **mock imagery = SVG** under `public/assets/categories-experience/home-decor/`.
- Respect `.page-shell` gutters (`globals.css`, `.cursor/rules/page-gutters.mdc`). No second horizontal padding layer.
- Other premium hubs (furniture, kids, beds, living, kitchen, lighting, etc.) must stay visually unchanged unless explicitly opted in.

---

## 1. Why redesign now

Home Décor already has premium plumbing (`gallery` layout, BFF rails, ES signature `q=decor`, 22 SVG assets, smokes) **plus** the CX3+ home-feel stack (pill quick-jump, mosaic, rails, spotlight, generic story band). After beds, living, kitchen, and lighting feel-good v2 shipped, home-decor still reads **off-brand and stuck between two visual stories**:

| Issue | Today (`gallery` premium + home-feel) | Target (feel-good v2) |
|-------|----------------------------------------|------------------------|
| Visual family | Split identity: warm paper gallery **but** rose rectangular CTAs and heavy matted-frame hero chrome; page canvas not aligned to home `#eaeded` | Home-aligned: `#eaeded` canvas, white card shells, **`--brand-accent` teal CTAs**; rose terracotta `#be123c` **inside SVG art and secondary pills only** |
| Hero | Split matted copy panel + framed-art wall (`GalleryHero`) — museum plaque theatre, not home delivering rhythm | **Style shelf panorama** — one wide styled console/shelf vignette banner, copy **bottom-left** with readable gradient veil (home hero density) |
| First chapter beat | Pill quick-jump **and** 3-col **“Exhibit 01–10”** staggered mosaic | **Frame spotlight duo** (2 portrait mat-framed cards) + **browse-corners icon strip** — **no mosaic block** |
| Navigation language | “Exhibit 01–10”, museum plaque labels, pedestal shelf chrome | Minimal wayfinding: **“Browse your corners”** link; chapter names only on tiles — **no exhibit numbers** |
| Middle sections | Generic rails eyebrow + legacy spotlight + pedestal “Curated edit” signature chrome | Ordered like home: **Fresh styling picks** rails → **curated editorial pair** → **Curated edit** signature carousel |
| Footer trust | Generic `DepartmentHubStoryBand` (“Why shop … on Eythal”) | Décor-specific **Style with confidence** band (wall-safe guidance, fragile accents, colour truth, easy returns) |
| Motion | Gallery frame hover + mosaic stagger theatre | Match home: gentle lift, `prefers-reduced-motion` guards everywhere |

**Goal:** Same emotional quality as home — *pleasant, warm, shoppable* — while keeping home-décor identity (curated corners, finishing touches, vignettes) through copy and SVG art, not through a numbered exhibit hall or split matted hero panel.

**Lessons from shipped feel-good hubs (apply from day one):**
- Do **not** ship a large mosaic section — users bounce off dense numbered grids (“Exhibit 01–10”).
- Do **not** clone beds/living **vertical 2-side hero grid + circular icon strip**.
- Do **not** clone kitchen **3-up spotlight trio + squircle plate strip**.
- Do **not** clone lighting **wide cinematic beam duo + lantern-arch strip**.
- Do **not** clone furniture **amber editorial split + numbered mosaic tiles**.
- Do **not** clone kids **coral storybook bento + in-hero chapter tabs**.
- Use a **small text link** above the chapter strip (not a full section header card).
- Icon strip must **fill the white shell** on desktop (`justify-content: space-between`, top padding so SVG motifs are not clipped).
- Resolve **gallery museum vs happy retail drift** in one art direction: **bright styled shelf enterprise** (bright page, rose warmth in art only).

---

## 2. Differentiation — do not repeat other hubs

Home Décor feel-good v2 must **not** reuse these shipped patterns:

| Hub | Pattern to avoid | Home Décor instead |
|-----|------------------|-------------------|
| **Furniture** | Amber editorial split hero, numbered mosaic tiles, pill quick-jump as primary nav | No mosaic; no emoji panel; amber is **not** the décor accent |
| **Kids** | Coral storybook mosaic, in-hero chapter tabs, 5-col snap grid | No playful chapter badges; no bento mosaic |
| **Beds** | Serene sky **vertical** hero grid (1 large + 2 stacked side tiles), **circular** quick-rest strip, Rest assured band | **Horizontal shelf panorama hero** + **portrait mat-frame duo**; **picture-frame portrait** icon tiles; Style with confidence band |
| **Living** | Spa teal **vertical** hero grid, **circular** layer strip, Layer with confidence, ES `q=bath` | Rose terracotta art wash; **thin mat-frame portrait** strip; Curated edit + ES `q=decor` unchanged |
| **Kitchen** | Gather table banner + **3-course spotlight row**, **squircle plate** strip, Gather with confidence | **Two** portrait mat-frame cards (not three); **rectangular picture-frame** tiles (not plates); Style with confidence band |
| **Lighting** | Switch-on panorama + **2 wide cinematic beam cards**, **lantern-arch** strip, Light with confidence | **Shelf vignette panorama** + **portrait mat-frame spotlight duo** (visible inner mat border, not wide mood beams); **picture-frame** tiles (not arches) |

**Home Décor-only identity keywords:** curate, corner, accent, vignette, shelf, frame, styling, finishing — never “ritual”, “layer”, “gather”, “glow”, “mood”, “course”, “rest”, “spa”, or **“Exhibit 01–10”** numbering.

**Unique geometry summary (home-décor-only):**

| Element | Geometry |
|---------|----------|
| Hero | Full-width **styled shelf/console vignette** panorama, **bottom-left** copy block |
| First beat | **2 portrait mat-framed spotlight cards** (visible mat inset + thin frame ring — not wide cinematic beams) |
| Wayfinding | **Picture-frame portrait** tiles (~3:4 rect with mat inset), horizontal carousel |
| Signature | **Curated edit** pill on white card shell (drop pedestal shelf chrome) |
| Trust close | **Style with confidence** 4-up frosted grid |

---

## 3. Target page architecture (top → bottom)

Proposed section stack for `DepartmentHubView` when `l1Code === 'home-decor'` and `feelGoodHub === true`:

```
┌─────────────────────────────────────────────────────────────┐
│ Breadcrumbs (Shop By Categories / Home Décor)               │
├─────────────────────────────────────────────────────────────┤
│ A. STYLE SHELF PANORAMA HERO (GalleryHero v2 — home banner) │
│    [ Full-width styled shelf vignette SVG — objects on ledge ]│
│    Copy bottom-left: eyebrow · tagline · H1 · subtitle     │
│    Primary CTA (brand pill) + secondary “All departments”   │
├─────────────────────────────────────────────────────────────┤
│ B. FRAME SPOTLIGHT DUO (home CategorySpotlightPair rhythm, 2-up)│
│    Dress the wall · Style the surface                       │
│    SVG: hero-spot-dress-the-wall.svg · hero-spot-style-the-surface.svg│
│    Portrait mat-frame cards · “Styling pick” pill · chapter links│
├─────────────────────────────────────────────────────────────┤
│ C. BROWSE YOUR CORNERS STRIP (home DepartmentStrip variant) │
│    Small link: "Browse your corners" → #home-decor-browse-corners│
│    White card + ScrollCarousel of 10 **picture-frame** icons│
│    SVG: collections/{slug}-icon.svg                         │
├─────────────────────────────────────────────────────────────┤
│ D. FRESH STYLING PICKS (BFF product rails)                  │
│    Home NewArrivalsRow pattern — white rail cards           │
│    Data: experiencePage.rails[] (unchanged contract)        │
├─────────────────────────────────────────────────────────────┤
│ E. CURATED EDITORIAL PAIR (spotlight v2)                    │
│    Two lifestyle banners — e.g. wall-decor + vases-and-planters│
│    Full-bleed collection *-hero.svg + readable overlay      │
├─────────────────────────────────────────────────────────────┤
│ F. SIGNATURE CURATED RAIL                                   │
│    Home-style header + ScrollCarousel of ProductCards         │
│    ES q=decor (unchanged merchandising lock)                  │
│    Pill copy: **Curated edit** (feel-good; drop pedestal shelf)│
├─────────────────────────────────────────────────────────────┤
│ G. STYLE WITH CONFIDENCE BAND (replace generic story band)  │
│    4-up frosted grid: wall-safe mounting, fragile accents,  │
│    colour truth in photos, easy returns on every accent     │
│    Copy from decorPremiumLock (DECOR_STYLE_PROMISES)        │
└─────────────────────────────────────────────────────────────┘
```

**Remove / defer on feel-good home-decor:**
- Standalone `DepartmentHubQuickJump` pill rail (replaced by C).
- `SubsectionMosaic` gallery exhibit grid (removed — same decision as beds/living/kitchen/lighting v2).
- Generic `DepartmentHubStoryBand` (replaced by G).
- Legacy split matted hero panel (`department-hub-hero__gallery-split` left mat + right wall).
- Mosaic lead card (“The exhibits” H2 block).
- **Exhibit 01–10** postcard labels (`department-postcard__exhibit-label`).
- Pedestal signature shelf chrome (`department-signature-rail--gallery` pedestal styling).

**Locked section stack (for shell focus order + smokes):**

```ts
export const DECOR_HUB_SECTION_STACK = [
  'style-shelf-hero',
  'frame-spotlight-duo',
  'browse-corners-strip',
  'fresh-styling-rails',
  'curated-editorial-pair',
  'signature-curated-rail',
  'style-confidence-band',
] as const;
```

---

## 4. Home page alignment matrix

Use home as the **pattern library**, not a pixel clone.

| Home pattern | Home reference | Home Décor hub adoption |
|--------------|----------------|-------------------------|
| Page canvas | `--background` / `--surface-muted` `#eaeded` | Shell background matches home; section interiors = white cards |
| Gutter + max width | `.page-shell` via `SiteChrome` | Keep hub `max-w-[1600px]`; align padding to `--page-gutter*` |
| Section header | Eyebrow (accent) → H2 → muted subtitle → optional “See all” | Use on rails + signature only; **not** on chapter strip |
| Primary CTA | `rounded-full bg-[var(--brand-accent)]` pill | Replace rose rectangular gallery CTA with shared accent token |
| Secondary CTA | White pill, slate border | “All departments” / first collection |
| White card shell | `rounded-sm bg-white shadow-sm ring-1 ring-black/5` | Wrap frame duo, icon strip, rails, signature rail |
| Pastel emphasis | Deal cards: rose/emerald/sky rotation | Assign blush `#ffe4e6` / cream `#fff7ed` / terracotta `#fecdd3` washes **inside** cards only |
| Horizontal rails | `ScrollCarousel` + ~190–210px tiles | Product rails + signature rail use same carousel primitive |
| Editorial pair | `CategorySpotlightPair` lifestyle banners | Two mid-list chapters with SVG hero art |
| Value band | `SavingsBand` / `EythalStoryBand` frosted panel | **Style with confidence** — 4 décor-specific promises |
| Department wayfinding | `DepartmentStrip` circular icons | **`DecorBrowseCornersStrip`** — picture-frame portrait icons + compact link |
| Imagery | SVG/PNG from data; no baked text in art | Static SVG from `departmentAssets`; BFF hero URL optional overlay |

**Key files to mirror (not duplicate):**
- `src/app/globals.css` — brand tokens
- `src/features/home/components/HomeSections.tsx` — card shells, CTAs, section rhythm
- `src/components/commerce/ScrollCarousel.tsx` — horizontal scroll
- `src/features/catalogue/department-experience/LightingChooseGlowStrip.tsx` — strip wiring reference (swap shape + copy)
- `src/features/catalogue/department-experience/lighting/lightingPremiumLock.ts` — lock file + section stack pattern
- `docs/DESIGN-PRINCIPLES.md` — feel-good rules

---

## 5. Visual system — home décor × home

### 5.1 Palette (shift from museum gallery to shared brand + terracotta accent)

| Token | Home | Home Décor hub (proposed) |
|-------|------|---------------------------|
| Page canvas | `#eaeded` | Same — hub shell background |
| Primary CTA | `--brand-accent` `#27bdbb` | Same (happy delivering = on-brand teal) |
| Section accent eyebrow | `--brand-accent` | Same on rails/signature |
| Curated wash | — | Blush `#ffe4e6` / cream `#fff7ed` / terracotta `#fecdd3` **inside** cards and SVG art only |
| Department accent | `#be123c` rose terracotta | **Secondary** only — mat-frame rings, “Styling pick” pills, art highlights — not primary CTA |
| Text | `slate-900` headings, `slate-600` body | Same scale as home |

Keep `--department-accent: #be123c` as a **secondary** curated highlight, not the primary CTA color (match beds sleep-accent, living spa-accent, kitchen herb-accent, lighting glow-accent pattern).

### 5.2 Typography

| Role | Class pattern (match home) |
|------|----------------------------|
| Eyebrow | `text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-accent)]` |
| Section H2 | `text-xl font-bold sm:text-2xl text-slate-900` |
| Hero H1 | `text-2xl sm:text-3xl font-bold tracking-tight text-slate-900` |
| Feeling line | `text-sm text-slate-600` or `text-rose-900/80` on spotlight cards |
| Compact link | `text-sm font-medium text-[var(--brand-link)] hover:underline` |
| Trust / meta | `text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500` |

### 5.3 Surfaces & motion

- **Cards:** white shell + optional inner blush/cream gradient (terracotta rotation by chapter index).
- **Hover:** subtle lift on mat-frame spotlight cards and picture-frame icons; rail tile lift; disabled under `prefers-reduced-motion`.
- **Spacing:** section rhythm aligned with lighting/kitchen feel-good v2 (`1.75rem` stack gap); icon strip top padding prevents SVG clip.
- **Shell markers:** `data-decor-feel-good-hub="feel-good-v2"` + `data-decor-feel-good-focus-stack` on `DepartmentExperienceShell`.
- **Gutter guard:** `overflow-x: clip` on hub shell; hero main panel `aspect-ratio: 4 / 3` on mobile for CLS.

---

## 6. SVG art pack (mock imagery)

**Root:** `public/assets/categories-experience/home-decor/`  
**Generator:** `scripts/generate-decor-premium-art.mjs` (extend for feel-good v2)  
**Validator:** `scripts/validate-decor-feel-good-art.mjs` (new; mirror lighting)  
**Markers:** retain `decor-premium-gallery` + add `decor-feel-good-art-v2` / `decor-feel-good-tile-v2` on every managed file.

### 6.1 Managed files (~34)

| Asset | Purpose |
|-------|---------|
| `hero-bg.svg` | Style shelf hero — wide console/shelf vignette with styled objects (bright cream + blush, **no split mat panel**) |
| `hero-spot-dress-the-wall.svg` | Frame spotlight — frames, wall art, mirrors |
| `hero-spot-style-the-surface.svg` | Frame spotlight — vases, candles, tabletop objects |
| `tile-bg.svg` | Hub index / fallback tile |
| `collections/{slug}-hero.svg` ×10 | Editorial + chapter heroes |
| `collections/{slug}-bg.svg` ×10 | Tile / card backgrounds |
| `collections/{slug}-icon.svg` ×10 | Browse-corners picture-frame icons (**new**) |

**Ten L2 slugs:** `wall-decor`, `clocks-and-mirrors`, `candles-and-fragrance`, `artificial-plants-and-flowers`, `vases-and-planters`, `tabletop-decor`, `festive-decor`, `soft-decor-accents`, `decorative-storage`, `garden-decor`.

### 6.2 Art direction (distinct from other departments)

- **Palette:** warm cream `#fff7ed`, blush `#ffe4e6`, terracotta `#be123c`, soft walnut `#92400e` accents — **no near-black museum panels**, no spa teal, no serene blue, no amber furniture wash, no twilight indigo, no kitchen herb green.
- **Motifs:** framed prints, console objects, vases, candles, small plants, decorative trays — simplified geometric vignettes (same generator discipline as lighting/kitchen).
- **Frame geometry:** thin mat inset + rounded-rect frame outline on icon tiles (distinct from lantern-arch, squircle plate, and circle).
- **No baked `<text>`** in SVG — all copy lives in React components only (feel-good v2 rule).
- **No orphan assets** — deprecate any legacy gallery-only files via `DEPRECATED_ORPHANS` in generator.

---

## 7. Component map

| Section | Component | Notes |
|---------|-----------|-------|
| A | `GalleryHero.tsx` → `StyleShelfPanoramaFeelGoodHero` | New feel-good branch; bottom-left copy; brand-accent CTA |
| B | `DecorFrameSpotlightDuo.tsx` | New — 2-up portrait mat-frame grid; data from `DECOR_FRAME_SPOTLIGHT_DUO` in lock |
| C | `DecorBrowseCornersStrip.tsx` | New — picture-frame portrait icons; anchor `id="home-decor-browse-corners"` |
| D | `DepartmentHubProductRails.tsx` | Add `feelGoodDecor` flag + `DECOR_FRESH_STYLING_RAILS` copy |
| E | `DepartmentHubSpotlightPair.tsx` | Add `feelGoodDecor` + `DECOR_CURATED_EDITORIAL_PAIR` slugs |
| F | `DepartmentSignatureRail.tsx` | Carousel for décor feel-good; pill **Curated edit**; class `department-signature-rail--gallery-feel-good` |
| G | `DecorStyleConfidenceBand.tsx` | New — replaces story band when `feelGoodDecor` |
| Shell | `DepartmentExperienceShell.tsx` | `feelGoodHubKind: 'decor'`, focus stack attr |
| Hub | `DepartmentHubView.tsx` | Gate mosaic + quick-jump skip; wire new sections |
| Lock | `decor/decorPremiumLock.ts` | Extend with `DECOR_HUB_SECTION_STACK`, promises, frame duo, feel-good flags |
| Mock | `decor-premium-content-lock.ts` | Sync SEO + page content with feel-good copy |
| CSS | `department-experience-tokens.css` | `[data-decor-feel-good-hub='feel-good-v2']` block |
| Assets | `departmentAssets.ts` | `decorHubHeroSpotUrl`, `collectionChapterIconUrl` for home-decor icons |

---

## 8. Copy lock (proposed updates)

Add to `decorPremiumLock.ts` (feel-good v2 block):

```ts
export const DECOR_HOME_ALIGNMENT = {
  hubVersion: 'feel-good-v2' as const,
  pageCanvas: '#eaeded',
  primaryCtaToken: 'var(--brand-accent)',
  curatedAccent: '#be123c',
  curatedAccentSoft: '#ffe4e6',
  creamWash: '#fff7ed',
  cardShellClass: 'rounded-sm bg-white shadow-sm ring-1 ring-black/5',
} as const;

export const DECOR_PREMIUM_DESIGN = {
  // …existing fields…
  feelGoodHub: true,
  feelGoodHubVersion: 'feel-good-v2',
  skipHubMosaic: true,
  replaceGenericStoryBand: true,
  browseCornersLinkLabel: 'Browse your corners',
  browseCornersStripAnchor: 'home-decor-browse-corners',
  iconFrameShape: 'picture-frame' as const,
};

export const DECOR_FRAME_SPOTLIGHT_DUO = [
  {
    slug: 'dress-the-wall',
    hrefSlug: 'wall-decor',
    artAsset: 'hero-spot-dress-the-wall',
    pillLabel: 'Styling pick',
    title: 'Dress the wall',
    blurb: 'Frames, mirrors, and art that finish empty walls.',
  },
  {
    slug: 'style-the-surface',
    hrefSlug: 'tabletop-decor',
    artAsset: 'hero-spot-style-the-surface',
    pillLabel: 'Styling pick',
    title: 'Style the surface',
    blurb: 'Vases, candles, and objects that make tables feel lived-in.',
  },
] as const;

export const DECOR_STYLE_PROMISES = [
  { title: 'Wall-safe guidance included', body: '…' },
  { title: 'Fragile accents, handled with care', body: '…' },
  { title: 'Colour truth in every photo', body: '…' },
  { title: 'Easy returns on every accent', body: '…' },
] as const;

export const DECOR_STYLE_CONFIDENCE_BAND = {
  eyebrow: 'Style with confidence',
  title: 'Every corner deserves a clear answer',
  blurb: '…',
} as const;

export const DECOR_FRESH_STYLING_RAILS = {
  primaryEyebrow: 'Fresh styling picks',
  secondaryEyebrow: 'More finishing touches',
} as const;

export const DECOR_CURATED_EDITORIAL_PAIR = ['wall-decor', 'vases-and-planters'] as const;

export const DECOR_SIGNATURE_RAIL_LOCK = {
  // …existing ES q=decor…
  pillLabel: 'Curated edit', // feel-good rename; drop pedestal shelf chrome
};
```

**Mock phase marker:** `DECOR_FEEL_GOOD_PHASE5_MARKER` in `decor-premium-content-lock.ts` (SEO patch string — e.g. `"curated corners feel-good"`).

**Enable helper:**

```ts
export function decorFeelGoodHubEnabled(l1Code: string): boolean {
  return l1Code === DECOR_L1_CODE && DECOR_PREMIUM_DESIGN.feelGoodHub;
}
```

---

## 9. Implementation phases

### Phase 0 — Lock (0.5 day) ✅
- [x] Extend `decor/decorPremiumLock.ts` — section stack, home alignment, frame duo, promises, feel-good flags
- [x] Add `scripts/validate-decor-feel-good-phase0.mjs` + `pnpm catx:decor:feel-good:p0:validate`
- [x] Wire `DepartmentExperienceShell` feel-good kind `decor` (placeholder attrs OK)

### Phase 1 — Style shelf panorama hero + shell (0.5 day) ✅
- [x] `GalleryHero` feel-good branch — bottom-left copy, brand-accent CTA, panorama layout
- [x] Feel-good shell CSS on `#eaeded` canvas; regenerate `hero-bg.svg` (shelf vignette v2)
- [x] `departmentAssets.ts` — decor hero spot helpers

### Phase 2 — Frame spotlight duo + browse-corners strip (0.5 day) ✅
- [x] `DecorFrameSpotlightDuo.tsx` — 2-up from `DECOR_FRAME_SPOTLIGHT_DUO`
- [x] `DecorBrowseCornersStrip.tsx` — picture-frame icons, “Browse your corners”
- [x] Art: `hero-spot-dress-the-wall.svg`, `hero-spot-style-the-surface.svg`, `collections/{slug}-icon.svg` ×10
- [x] Phase 2 CSS in `department-experience-tokens.css`

### Phase 3 — Mosaic skip (0.25 day) ✅
- [x] `DepartmentHubView.tsx`: skip `SubsectionMosaic` when `feelGoodDecor`
- [x] `DepartmentExperienceShell.tsx`: `data-decor-feel-good-mosaic-skip="1"` on feel-good hub
- [x] Smokes assert no mosaic / no “The exhibits” / no exhibit labels / no gallery-wall grid

### Phase 4 — Rails, editorial pair, signature carousel (0.5 day) ✅
- [x] `DepartmentHubProductRails` — `feelGoodDecor`, `DECOR_FRESH_STYLING_RAILS`
- [x] `DepartmentHubSpotlightPair` — `DECOR_CURATED_EDITORIAL_PAIR`
- [x] `DepartmentSignatureRail` — **Curated edit** pill, carousel, `department-signature-rail--gallery-feel-good`
- [x] Phase 4 CSS

### Phase 5 — Style with confidence band + copy sync (0.5 day) ✅
- [x] `DecorStyleConfidenceBand.tsx` replaces `DepartmentHubStoryBand` on feel-good décor
- [x] Mock sync: `decor-premium-content-lock.ts` + `department-premium-configs.ts`
- [x] `validate-department-premium-phase3.ts` checks décor Phase 5 SEO marker

### Phase 6 — SVG art sweep (0.5 day) ✅
- [x] Full feel-good v2 generator pass (~34 files)
- [x] `decor-feel-good-art-v2` / `decor-feel-good-tile-v2` markers; no baked text; no orphans
- [x] `pnpm catx:decor:art:validate` → dedicated feel-good validator

### Phase 7 — QA, a11y, deploy (0.5 day) ✅
- [x] Extend `smoke-decor-premium-experience.sh` — focus stack order + a11y checks
- [x] Update `smoke-categories-experience.sh` home-decor branch (mosaic skip, strip, focus stack)
- [x] `prefers-reduced-motion` + focus-visible on all interactive elements
- [x] Keyboard focus order: hero → frame duo → strip → rails → editorial → signature → confidence band
- [x] `./scripts/buyer-stack-rebuild-apps.sh`

### Phase 8 — Catalog sync & program sign-off (0.25 day) ✅
- [x] Update `CATEGORIES-EXPERIENCE-CATALOG.md` — feel-good v2 hub stack, SSR markers, art paths (~34 SVGs)
- [x] Mark enterprise quantitative success criteria (smokes, CLS, a11y, gutters)
- [x] Extend `validate-decor-feel-good-phase0.mjs` + `smoke-decor-premium-experience.sh` with Phase 8 catalog needles
- [x] Full validator chain gate: `pnpm catx:decor:feel-good:p0:validate` + `pnpm catx:decor:art:validate`

**Deploy:** `./scripts/buyer-stack-rebuild-apps.sh` then `./scripts/smoke-decor-premium-experience.sh` + `./scripts/smoke-categories-experience.sh`

**Estimated effort:** ~4.5 days focused UI + art + smokes.

---

## 10. Success criteria

### Feel (qualitative)
- [ ] Page feels as “happy and delivering” as home within 5 seconds of landing
- [ ] Clear path: hero CTA → frame card → picture-frame icon → products
- [ ] No section reads empty, grey, or corporate
- [ ] Home Décor identity = curate / corner / accent / vignette, not beds sleep, living spa, kitchen gather, lighting glow, or furniture amber editorial

### Enterprise (quantitative)
- [x] All smokes pass: `./scripts/smoke-decor-premium-experience.sh`, `./scripts/smoke-categories-experience.sh`
- [x] Lighthouse: no layout shift from SVG heroes (`aspect-ratio` on hero main panel)
- [x] a11y: focus visible on all interactive elements; reduced motion respected
- [x] Gutter rule: no horizontal overflow at 320px / 768px / 1280px

### Visual QA checklist (post Phase 7)
1. Hero: full-width styled shelf vignette balanced on desktop; readable stacked copy on mobile (bottom-left)
2. Frame duo: 2 equal portrait mat-framed cards; SVG motifs not clipped
3. Browse-corners strip: compact link only; 10 picture-frame icons fill shell on desktop
4. **No mosaic** on hub
5. Rails: products show price/rating when BFF supplies them
6. Signature: “Curated edit” loads ≥5 cards
7. Style with confidence: 4 promises, décor-specific copy

---

## 11. Out of scope (this pass)

- L2 chapter page redesign (`/categories/home-decor/{slug}`) — follow-up plan
- L3 PLP layout changes
- New sponsor/ad slots
- BFF schema version bump
- Reusing beds/living vertical hero grid, kitchen squircle strip, lighting lantern-arch strip, or furniture numbered mosaic verbatim

---

## 12. Phase dependency graph

```mermaid
flowchart TD
  P0[Phase 0 Lock] --> P1[Phase 1 Hero + shell]
  P1 --> P2[Phase 2 Frame duo + strip]
  P2 --> P3[Phase 3 Mosaic skip]
  P3 --> P4[Phase 4 Rails + editorial + signature]
  P4 --> P5[Phase 5 Style confidence + mock]
  P5 --> P6[Phase 6 SVG art sweep]
  P6 --> P7[Phase 7 QA + deploy]
  P7 --> P8[Phase 8 Catalog sign-off]
```

---

## 13. Quick reference — today vs target

| | Today (`/categories/home-decor`) | Target (feel-good v2) |
|---|----------------------------------|------------------------|
| Canvas | White stack / gallery gradients | Home `#eaeded` shell |
| Hero | Split matted frame + gallery wall | Style shelf panorama, bottom-left copy |
| Chapters | Pills + Exhibit 01–10 mosaic | Browse-corners picture-frame strip only |
| Rails | Generic “Fresh from the catalogue” | Fresh styling picks (locked copy) |
| Spotlight | Legacy index 2–3 banners | Lock-driven wall-decor + vases-and-planters |
| Signature | Pedestal shelf “Curated edit” | White-card Curated edit carousel |
| Trust | Generic Eythal story band | Style with confidence (4 décor promises) |
| Art | 22 SVGs, no icon pack | ~34 SVGs incl. frame icons + hero spots |
