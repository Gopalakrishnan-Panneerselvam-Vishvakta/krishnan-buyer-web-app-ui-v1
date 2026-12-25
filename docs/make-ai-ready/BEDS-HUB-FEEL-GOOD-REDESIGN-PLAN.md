# Beds & Mattresses hub — feel-good enterprise redesign plan

**Page:** `http://localhost:3000/categories/beds-and-mattresses`  
**Status:** Plan (not yet implemented)  
**North star:** A calm, happy “wind-down” department that feels as polished as the home page — warm enterprise retail, not a dark mood board or a generic category dump.

**Constraints (unchanged):**
- UI → BFF → mock/API → Mongo + Elasticsearch. No hard-coded product arrays in components.
- All category/collection **mock imagery = SVG** under `public/assets/categories-experience/beds-and-mattresses/`.
- Respect `.page-shell` gutters (`globals.css`, `page-gutters.mdc`). No second horizontal padding layer.
- Furniture and Kids premium hubs must stay visually unchanged.

---

## 1. Why redesign now

The beds hub already has premium plumbing (serene layout, BFF rails, dusk SVG pack, smokes). After recent iterations it reads **fragmented**:

| Issue | Today | Target |
|-------|--------|--------|
| Visual family | Sky-blue serene cards + ritual labels | Home-aligned: `#eaeded` canvas, white card shells, teal accent CTAs |
| Hero | Centered dusk banner, dense copy stack | Home-style story grid: one calm hero + 2 side “rest moments” (SVG) |
| Navigation | Standalone quick-jump pill rail | Home `DepartmentStrip` pattern: circular chapter icons in a white carousel shell |
| Mosaic | 3×3 ritual grid, heavy labels | Feel-good shop cards: pastel frames, lighter copy, one featured wide tile |
| Middle sections | Generic spotlight + rails + signature | Ordered like home: deals mood → product rail → editorial pair → signature |
| Footer trust | Generic `DepartmentHubStoryBand` (“Eythal promise”) | Beds-specific `SavingsBand`-style rest promises (delivery, trial, returns) |
| Motion | Some serene CSS transitions | Match home: gentle hover lift, `prefers-reduced-motion` guards everywhere |

**Goal:** Same emotional quality as home — *pleasant, layered, breathable* — while keeping beds identity (rest, calm, sleep) through copy and SVG art, not through a separate dark design language.

---

## 2. Home page alignment matrix

Use home as the **pattern library**, not a pixel clone.

| Home pattern | Home reference | Beds hub adoption |
|--------------|----------------|-------------------|
| Page canvas | `--background` / `--surface-muted` `#eaeded` | Shell background matches home; section interiors = white cards |
| Gutter + max width | `.page-shell` via `SiteChrome` | Keep hub `max-w-[1600px]`; align padding tokens to `--page-gutter*` |
| Section header | Eyebrow (accent) → H2 → muted subtitle → optional “See all” | Reuse anatomy on every hub block |
| Primary CTA | `rounded-full bg-[var(--brand-accent)]` pill | Replace serene-only teal gradient CTA with shared accent token |
| Secondary CTA | White pill, slate border | “All departments” / “Browse all sleep” |
| White card shell | `rounded-sm bg-white shadow-sm ring-1 ring-black/5` | Wrap quick-jump, mosaic lead, rails, signature rail |
| Pastel emphasis | Deal cards: rose/emerald/sky rotating gradients | Assign 3 rest moods to spotlight pair + 1 featured mosaic tile |
| Horizontal rails | `ScrollCarousel` + ~200px tiles | Product rails + signature rail use same carousel primitive |
| Editorial pair | `CategorySpotlightPair` lifestyle banners | Two collection chapters with SVG hero art + gradient overlay |
| Value band | `SavingsBand` / `EythalStoryBand` frosted panel | Beds “Rest assured” band with 4 sleep-specific promises |
| Imagery | `MediaImage` + server URLs; SVG/PNG from data | Static SVG from `departmentAssets`; BFF hero URL optional overlay |

**Key files to mirror (not duplicate):**
- `src/app/globals.css` — brand tokens
- `src/features/home/components/HomeSections.tsx` — card shells, CTAs, rails
- `src/components/commerce/ScrollCarousel.tsx` — horizontal scroll
- `docs/DESIGN-PRINCIPLES.md` — feel-good rules

---

## 3. Target page architecture (top → bottom)

Proposed section stack for `DepartmentHubView` when `premiumHubLayout === 'serene'` and `l1Code === 'beds-and-mattresses'`:

```
┌─────────────────────────────────────────────────────────────┐
│ Breadcrumbs (Shop By Categories / Beds & Mattresses)        │
├─────────────────────────────────────────────────────────────┤
│ A. REST HERO GRID (new SereneHero v2)                       │
│    [ Large calm hero SVG banner ] [ Side tile: Mattresses ] │
│                                    [ Side tile: Beds      ] │
│    Primary CTA + secondary; trust line; optional chips      │
├─────────────────────────────────────────────────────────────┤
│ B. QUICK REST STRIP (home DepartmentStrip pattern)           │
│    White card + ScrollCarousel of 10 chapter icon circles   │
│    SVG: collection *-hero.svg cropped to icon frame         │
├─────────────────────────────────────────────────────────────┤
│ C. CHOOSE YOUR RITUAL (mosaic v2)                           │
│    Section header in white lead card                        │
│    Row 1: 1 featured wide tile (Mattresses) span 2 cols     │
│    Rows 2–4: 3×3 grid of remaining 9 collections            │
│    Each tile: *-bg.svg, feeling line, soft hover lift       │
├─────────────────────────────────────────────────────────────┤
│ D. TONIGHT'S PICKS (BFF product rails)                      │
│    Home NewArrivalsRow pattern — intro panel + carousel     │
│    Data: experiencePage.rails[] (unchanged contract)          │
├─────────────────────────────────────────────────────────────┤
│ E. REST EDITORIAL PAIR (spotlight v2)                       │
│    Two lifestyle banners — Storage Beds + Sofa Cum Beds     │
│    Full-bleed collection *-hero.svg + readable overlay copy │
├─────────────────────────────────────────────────────────────┤
│ F. SIGNATURE RAIL (sleep edit)                                │
│    Home-style rail header + ScrollCarousel of ProductCards    │
│    ES q=sleep (unchanged merchandising lock)                │
├─────────────────────────────────────────────────────────────┤
│ G. REST ASSURED BAND (replace generic story band)           │
│    4-up frosted grid: delivery, trial nights, returns, care │
│    Copy from bedsPremiumLock (new REST_PROMISES block)      │
└─────────────────────────────────────────────────────────────┘
```

**Remove / defer:**
- Standalone `DepartmentHubQuickJump` pill rail (merged into B).
- Generic `DepartmentHubStoryBand` on beds (replaced by G).
- Sponsor ad slot (removed per product decision; do not reintroduce without flag).

---

## 4. Visual system — beds × home

### 4.1 Palette (shift from isolated serene tokens to shared brand + sleep accent)

| Token | Home | Beds hub (proposed) |
|-------|------|---------------------|
| Page canvas | `#eaeded` | Same — hub shell background |
| Primary CTA | `--brand-accent` `#27bdbb` | Same (wind-down still on-brand) |
| Section accent eyebrow | `--brand-accent` | Same |
| Sleep wash | — | Soft sky tint `#f0f9ff` **inside** cards only, not full-page indigo |
| Text | `slate-900` headings, `slate-600` body | Same scale as home |
| Card border | `ring-black/5` | Same |

Keep `--department-accent: #38bdf8` as a **secondary** sleep highlight (mosaic art frames, icon rings), not the primary CTA color.

### 4.2 Typography

| Role | Class pattern (match home) |
|------|----------------------------|
| Eyebrow | `text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-accent)]` |
| Section H2 | `text-xl font-bold sm:text-2xl text-slate-900` |
| Hero H1 | `text-2xl sm:text-3xl font-bold tracking-tight text-slate-900` |
| Feeling line | `text-sm italic text-sky-600` (beds-only flourish) |
| Trust / meta | `text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500` |

### 4.3 Surfaces & motion

- **Cards:** white shell + optional inner pastel gradient (sky/lavender/mint rotation by index).
- **Hover:** `-translate-y-0.5`, `shadow-md`, art `scale-[1.02]` (disabled under `prefers-reduced-motion`).
- **Spacing:** section `py-8` rhythm; gap `4`/`6` between cards — match home vertical breathing room.

---

## 5. SVG art strategy (mock imagery)

All imagery stays SVG-generated; no photographic mocks.

### 5.1 Asset inventory (existing + new)

| Asset | Path | Use |
|-------|------|-----|
| Hub hero sky | `hero-bg.svg` | Hero grid background (refresh: warmer daybreak blue, clearer bed vignettes) |
| Hub side tiles (new) | `hero-side-mattresses.svg`, `hero-side-beds.svg` | Right column promo tiles in hero grid |
| Chapter icons (new) | `collections/{slug}-icon.svg` OR crop from `*-hero.svg` | Quick rest strip circles |
| Mosaic tiles | `collections/{slug}-bg.svg` | Ritual grid (regenerate: slightly richer color, home-level friendliness) |
| Editorial banners | `collections/{slug}-hero.svg` | Spotlight pair backgrounds |
| Tile fallback | `tile-bg.svg` | Missing slug fallback |

**Generator:** extend `scripts/generate-beds-premium-art.mjs`  
**Validator:** extend `scripts/validate-beds-premium-art.mjs` (file count + `beds-premium-dusk` marker)  
**Marker:** keep `data-beds-premium-art="v1"` for smoke compatibility.

### 5.2 Art direction (feel-good)

Per `DESIGN-PRINCIPLES.md`:
- Rounded friendly silhouettes, soft shadows, pastel fills.
- No text baked into SVG (copy lives in HTML).
- No people; beds, mattresses, pillows, moons, stars, lamps as motifs.
- Slightly **happier** than current dusk: brighter sky gradients, warm lamp glow, avoid muddy grey washes.

---

## 6. Component plan

### 6.1 Reuse from home (extract or import)

| New beds usage | Source |
|----------------|--------|
| `ScrollCarousel` | `@/components/commerce/ScrollCarousel` |
| Section header row | Extract thin `SectionIntro` from home `SectionShell` pattern |
| Product rail layout | Adapt `NewArrivalsRow` structure in `DepartmentHubProductRails` |
| Value band layout | Adapt `SavingsBand` → `DepartmentRestAssuredBand` (beds copy) |

### 6.2 New / refactor in department-experience

| Component | Action |
|-----------|--------|
| `SereneHero.tsx` | **v2:** home `HeroStoryGrid` layout — 1 large + 2 stacked side promos; SVG backgrounds |
| `DepartmentHubQuickJump.tsx` | **Replace on beds** with `BedsQuickRestStrip.tsx` (circular carousel) |
| `SubsectionMosaic.tsx` | **Beds branch:** featured mattresses wide tile + 3×3 grid; home card shell |
| `DepartmentHubSpotlightPair.tsx` | **Beds branch:** match `CategorySpotlightPair` overlay + CTA |
| `DepartmentHubStoryBand.tsx` | **Skip for beds**; new `DepartmentRestAssuredBand.tsx` |
| `DepartmentHubView.tsx` | Conditional composition for beds serene v2 |
| `department-experience-tokens.css` | New block `[data-department-hub-layout='serene'][data-department-hub='beds-and-mattresses']` scoped to home-aligned tokens; deprecate duplicate CTA gradients |

### 6.3 Copy lock (`bedsPremiumLock.ts`)

Add blocks (no deploy for copy-only BFF changes where Mongo mirrors UI):

```ts
REST_HERO_SIDE_TILES: [{ slug, title, blurb }]  // mattresses, beds
REST_PROMISES: [{ glyph, title, body }]         // 4 trust items
QUICK_STRIP_LABEL: 'Jump to a collection'
SIGNATURE_RAIL: (existing BEDS_SIGNATURE_RAIL_LOCK)
```

Sync Mongo via `beds-premium-content-lock.ts` in Phase 3.

---

## 7. Phased implementation

### Phase 0 — Lock & home alignment spec (0.5 day) ✅
- [x] Approve this plan + section stack
- [x] Update `bedsPremiumLock.ts` with REST_PROMISES, hero side tiles copy
- [x] Document home ↔ beds token mapping in `CATEGORIES-EXPERIENCE-CATALOG.md` addendum
- [x] Validator: `pnpm catx:beds:p0:validate` still green · `pnpm catx:beds:feel-good:p0:validate`

### Phase 1 — Shell & hero grid (1 day) ✅
- [x] Hub shell: `#eaeded` canvas, home spacing rhythm
- [x] `SereneHero` v2 (hero grid + 2 side SVG tiles)
- [x] Regenerate `hero-bg.svg` + 2 side SVGs
- [x] CSS: home-aligned CTAs (`--brand-accent`), focus rings
- [x] Smoke: hero grid markers, side SVG URLs in SSR HTML

### Phase 2 — Quick rest strip (0.5 day) ✅
- [x] `BedsQuickRestStrip` using `ScrollCarousel`
- [x] Icon SVGs (generate or derive from hero art)
- [x] Remove standalone pill quick-jump for beds only
- [x] Smoke: `data-beds-quick-rest-strip`, 10 chapter links

### Phase 3 — Mosaic v2 (1 day) ✅
- [x] Featured wide mattresses tile + 3×3 grid
- [x] White section lead card; remove mosaic subtitle (already empty)
- [x] Regenerate 10 `*-bg.svg` with feel-good art pass
- [x] Hover/motion aligned with home deal cards
- [x] Smoke: featured tile marker, ritual labels, bento grid class

### Phase 4 — Rails & editorial (1 day) ✅
- [x] Refactor `DepartmentHubProductRails` to home rail chrome
- [x] Refactor `DepartmentHubSpotlightPair` for beds (CategorySpotlightPair pattern)
- [x] Signature rail: home header + carousel; keep ES `q=sleep`
- [x] Smoke: rails render, signature products ≥1, spotlight hrefs

### Phase 5 — Rest assured band + copy sync (0.5 day) ✅
- [x] `DepartmentRestAssuredBand` replaces story band on beds
- [x] Mongo/BFF content sync (`beds-premium-content-lock.ts`)
- [x] `pnpm catx:beds:p3:validate`

### Phase 6 — SVG art sweep (0.5 day) ✅
- [x] Run `pnpm catx:beds:art:generate` with updated generator
- [x] Validate 34 managed files (hero, side, icon, mosaic bg)
- [x] Delete orphaned `sponsor-emma-mattresses.svg` + generator exclude list

### Phase 7 — QA, a11y, deploy (0.5 day) ✅
- [x] Extend `smoke-beds-premium-experience.sh` for v2 markers
- [x] `prefers-reduced-motion` pass on new animations
- [x] Keyboard focus order: hero → strip → mosaic → rails
- [x] `./scripts/buyer-stack-rebuild-apps.sh`
- [x] Visual QA checklist (below)

**Deploy:** `./scripts/buyer-stack-rebuild-apps.sh` then `./scripts/smoke-beds-premium-experience.sh` + `./scripts/smoke-categories-experience.sh`

**Estimated effort:** ~5 days focused UI + art + smokes.

---

## 8. Data & BFF (no contract break)

| Surface | Source | Change |
|---------|--------|--------|
| Collections list | BFF subsections + manifest fallback | None |
| Hero image URL | BFF `hero.imageUrl` | Optional; static SVG remains fallback |
| Product rails | BFF `rails[]` | None |
| Signature rail | ES search `q=sleep` | None |
| Trust copy | UI lock → Mongo page content | New REST_PROMISES block in Phase 5 |

---

## 9. Success criteria

### Feel (qualitative)
- [ ] Page feels as “happy and delivering” as home within 5 seconds of landing
- [ ] Clear path: hero CTA → chapter → products
- [ ] No section reads empty, grey, or corporate
- [ ] Beds identity = calm rest, not furniture amber or kids coral

### Enterprise (quantitative)
- [x] All smokes pass: `./scripts/smoke-beds-premium-experience.sh`, `./scripts/smoke-categories-experience.sh`
- [x] Lighthouse: no layout shift from SVG heroes (explicit width/height or aspect-ratio)
- [x] a11y: focus visible on all interactive elements; reduced motion respected
- [x] Gutter rule: no horizontal overflow at 320px / 768px / 1280px

### Visual QA checklist (post Phase 7)
1. Hero: 3-panel grid balanced on desktop; stacked on mobile
2. Quick strip: all 10 chapters visible via scroll
3. Mosaic: mattresses featured tile spans correctly; 9 tiles in grid
4. Rails: products show price/rating when BFF supplies them
5. Signature: “Tonight's rest edit” loads ≥5 cards
6. Rest assured: 4 promises, beds-specific copy

---

## 10. Out of scope (this pass)

- L2 chapter page redesign (`/categories/beds-and-mattresses/{slug}`) — follow-up plan
- L3 PLP layout changes
- New sponsor/ad slots
- BFF schema version bump
- Non-beds serene layout consumers (none today)

---

## 11. Implementation order (recommended)

```mermaid
flowchart LR
  P0[Phase 0 Lock] --> P1[Phase 1 Hero]
  P1 --> P2[Phase 2 Quick strip]
  P2 --> P3[Phase 3 Mosaic]
  P3 --> P4[Phase 4 Rails]
  P4 --> P5[Phase 5 Trust band]
  P5 --> P6[Phase 6 Art sweep]
  P6 --> P7[Phase 7 QA]
```

**First PR (smallest shippable win):** Phase 0 + Phase 1 — home-aligned shell and hero grid. Delivers the biggest feel-good jump with lowest risk.

---

## 12. Key files (implementation index)

| Area | Path |
|------|------|
| Route | `buyer-web-app-ui-v1/src/app/categories/[...slug]/page.tsx` |
| Hub composition | `buyer-web-app-ui-v1/src/features/catalogue/department-experience/DepartmentHubView.tsx` |
| Hero | `hub-hero-variants/SereneHero.tsx` |
| Copy lock | `beds/bedsPremiumLock.ts` |
| Theme | `themes/l1/beds-and-mattresses.theme.ts` |
| Layout config | `hubLayoutConfig.ts` |
| CSS | `department-experience-tokens.css` |
| SVG generator | `scripts/generate-beds-premium-art.mjs` |
| Smokes | `scripts/smoke-beds-premium-experience.sh` |
| Home reference | `features/home/components/HomeSections.tsx`, `HomeExtraWidgets.tsx` |
| Design principles | `docs/DESIGN-PRINCIPLES.md` |
| Prior beds plan | `BEDS-PREMIUM-EXPERIENCE-PLAN.md` (superseded in spirit by this doc for hub UX) |

---

*Next step: approve Phase 0–1 scope, then implement hero grid + shell alignment.*
