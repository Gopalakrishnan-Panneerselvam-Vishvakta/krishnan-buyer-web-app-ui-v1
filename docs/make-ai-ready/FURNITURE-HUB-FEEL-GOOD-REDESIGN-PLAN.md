# Furniture — Home & Office hub — feel-good enterprise redesign plan

**Page:** `http://localhost:3000/categories/furniture-home-and-office`  
**Status:** Phase 8 complete — program signed off ✅
**North star:** A bright, happy **“every room, ready for real life”** department that feels as polished and delivering as the home page — warm enterprise retail with honey-amber wood warmth **inside SVG art only**, not a split editorial collage, numbered room mosaic, in-hero pill dump, or generic Eythal promise footer.

**Reference patterns:**
- Home page composition — `FURNITURE-HUB-HOMEPAGE-FEEL-REDESIGN-PLAN.md` (section rhythm, rails, spotlight, trust)
- Feel-good v2 playbook (shipped) — `BEDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `LIVING-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `KITCHEN-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `LIGHTING-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `DECOR-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `SPORTS-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `APPLIANCES-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `SPIRITUAL-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `ELECTRONICS-HUB-FEEL-GOOD-REDESIGN-PLAN.md` (lock file, 7-section stack, mosaic skip, smokes, art sweep)
- Furniture premium baseline — `FURNITURE-PREMIUM-EXPERIENCE-PLAN.md` CX0 (`editorial` layout, `furniture-premium-vignette` art marker)

**Constraints (unchanged):**
- UI → BFF → mock/API → Mongo + Elasticsearch. No hard-coded product arrays in components.
- All category/collection **mock imagery = SVG** under `public/assets/categories-experience/furniture-home-and-office/`.
- Respect `.page-shell` gutters (`globals.css`, `.cursor/rules/page-gutters.mdc`). No second horizontal padding layer.
- Other premium hubs must stay visually unchanged unless explicitly opted in.
- **Retire the legacy editorial flagship stack on the feel-good branch** — keep `editorial` layout id for L2/chapter compat where needed; hub SSR uses feel-good markers.

---

## 1. Why redesign now

Furniture was the **first premium flagship** (Phases 0–7) and the template for the CX3+ home-feel rollout. It now sits in an awkward middle state: richer than generic hubs, but **behind** the ten feel-good v2 departments on home alignment, mosaic removal, and trust-band specificity.

| Issue | Today (`editorial` premium + home-feel) | Target (feel-good v2) |
|-------|----------------------------------------|------------------------|
| Visual family | Amber editorial **split grid** hero, warm mosaic, amber rectangular CTAs, white page stack | Home-aligned: `#eaeded` canvas, white card shells, **`--brand-accent` teal CTAs**; honey amber `#b45309` **inside SVG art and secondary pills only** |
| Hero | `EditorialHero` — `1.55fr/1fr` media collage + quick-jump pills **inside hero** | **Open-plan room panorama** — one wide bright connected-rooms SVG (living → dining → WFH flow), copy **bottom-left** with readable gradient veil |
| First chapter beat | Pill quick-jump **and** 3-col **“Choose your room”** mosaic with index badges | **Room-band spotlight duo** (2 landscape zone cards) + **walk-through-rooms strip** — **no mosaic block** |
| Navigation language | Mosaic index badges, feeling lines omitted on hub tiles | Minimal wayfinding: **“Walk through the rooms”** link; chapter names on doorway-portal tiles only — **no index numbers** |
| Middle sections | Generic rails eyebrow + legacy spotlight (indices 2–3) + signature + generic story band | Ordered like home: **Comfort-forward picks** rails → **room moments editorial pair** → **The comfort edit** signature carousel |
| Footer trust | Generic `DepartmentHubStoryBand` (“Why shop … on Eythal”) | Furniture-specific **Settle in with confidence** band (assembly clarity, durable frames, room delivery, easy returns) |
| Motion | Editorial luxe hover + mosaic stagger | Match home: gentle lift, `prefers-reduced-motion` guards everywhere |

**Goal:** Same emotional quality as home — *pleasant, warm, shoppable* — while keeping furniture identity (rooms, comfort, honest materials, work-from-home, storage) through copy and SVG art, not through a split editorial collage or numbered room catalogue.

**Lessons from shipped feel-good hubs (apply from day one):**
- Do **not** ship a large mosaic section — users bounce off dense numbered grids.
- Do **not** clone beds/living **vertical 2-side hero grid + circular icon strip**.
- Do **not** clone kitchen **gather-table panorama + 3-up spotlight row + squircle plate strip**.
- Do **not** clone lighting **switch-on panorama + wide cinematic beam duo + lantern-arch strip**.
- Do **not** clone decor **style-shelf panorama + portrait mat-frame duo + picture-frame strip**.
- Do **not** clone sports **track panorama + shield-badge duo + lane-capsule strip**.
- Do **not** clone appliances **utility panorama + spec-sheet duo + spec-chip strip**.
- Do **not** clone spiritual **altar panorama + lotus-thali duo + toran-seal strip**.
- Do **not** clone electronics **connected-desk panorama + device-bezel duo + signal-node strip**.
- Do **not** clone kids **coral storybook bento + in-hero chapter tabs**.
- Do **not** carry forward **today’s furniture editorial split + mosaic + in-hero pills** on the feel-good branch.
- Use a **small text link** above the chapter strip (not a full section header card).
- Icon strip must **fill the white shell** on desktop (`justify-content: space-between`, top padding so SVG motifs are not clipped).

---

## 2. Differentiation — do not repeat other hubs

Furniture feel-good v2 must **not** reuse these shipped patterns:

| Hub | Pattern to avoid | Furniture instead |
|-----|------------------|-------------------|
| **Furniture (today)** | Amber editorial split hero, in-hero quick-jump pills, numbered mosaic tiles | No split collage; no mosaic; no pills in hero |
| **Kids** | Coral storybook mosaic, in-hero chapter tabs, 5-col snap grid | No playful chapter badges; no bento mosaic |
| **Beds** | Serene sky **vertical** hero grid, **circular** quick-rest strip, Rest assured band | **Horizontal open-plan panorama** + **landscape room-band duo**; **doorway-portal** tiles; Settle in with confidence band |
| **Living** | Spa teal **vertical** hero grid, **circular** layer strip, Layer with confidence | Honey wood wash in art only; **doorway-portal** tiles (not circles); comfort edit + ES `q=sofa` unchanged |
| **Kitchen** | Gather table banner + **3-course spotlight row**, **squircle plate** strip | **Two** landscape room-band cards (not three); **doorway-portal** tiles (not plates) |
| **Lighting** | Switch-on panorama + **2 wide cinematic beam cards**, **lantern-arch portrait** strip | Open-plan **room flow** art (not mood beams); **room-band duo with baseboard stripe** (not wide beams); **doorway portal** tiles with **visible side jambs** (not tall lantern arches) |
| **Decor** | Style shelf panorama + **2 portrait mat-frame cards**, **picture-frame** strip | Room **panorama** (whole rooms, not shelf vignette); **landscape room-band** duo (not portrait mat frames); **doorway portal** tiles (not picture frames) |
| **Sports** | Track panorama + **shield-badge duo**, **lane-capsule** strip | Room panorama + **room-band duo** (not shield badges); **doorway portal** tiles (not lane capsules) |
| **Appliances** | Utility panorama + **spec-sheet duo** (energy stripe), **spec-chip** strip | Room panorama + **room-band duo** (not spec sheets); **doorway portal** tiles (not spec chips) |
| **Spiritual** | Altar panorama + **lotus-thali duo**, **toran-seal** strip | Secular room panorama + **room-band duo** (not lotus-thali); **doorway portal** tiles (not toran seals) |
| **Electronics** | Connected-desk flat-lay + **device-bezel duo**, **signal-node** strip | **Open-plan room flow** (not desk flat-lay); **room-band duo** (not screen bezels); **doorway portal** tiles (not signal nodes) |

**Also retire (current editorial flagship — do not carry forward verbatim on feel-good hub):**
- `EditorialHero` **1.55fr/1fr split collage** with quick-jump pills embedded in hero base
- 3-col **“Choose your room”** mosaic with index badges / featured first tile
- Generic `DepartmentHubStoryBand` footer
- Amber-on-white rectangular hero CTAs (replace with brand-accent pills on feel-good branch)

**Furniture-only identity keywords:** room, comfort, layout, storage, sink-in, work-from-home, honest materials, everyday living — never “ritual”, “layer”, “gather”, “glow”, “signal”, “utility workhorse”, “game day”, “styling corner”, “rest”, **“Room 01–10”** numbering, or split editorial collage theatre.

**Unique geometry summary (furniture-only):**

| Element | Geometry |
|---------|----------|
| Hero | Full-width **open-plan room flow** panorama (living → dining → WFH zones on bright `#eaeded`-friendly art), **bottom-left** copy block |
| First beat | **2 landscape room-band cards** (16:9 room slice with **warm wood baseboard stripe** along bottom edge — living zone + work zone; not portrait frames, not device bezels, not spec sheets, not 3-up row) |
| Wayfinding | **Doorway-portal** tiles (rounded arch top + **visible side door jambs** + collection glyph inside), horizontal carousel |
| Signature | **The comfort edit** pill on white card shell (drop editorial luxe chrome) |
| Trust close | **Settle in with confidence** 4-up frosted grid |

**Why room-band duo ≠ other duos:** decor uses **portrait mat corners**; electronics uses **portrait screen bezel + inner glow ring**; appliances uses **left energy-rating stripe on landscape spec sheets**; spiritual uses **octagonal lotus-thali**; sports uses **shield crest**; lighting uses **wide cinematic mood beams**. Furniture uses a **landscape room slice with a continuous baseboard wood stripe** — unique spatial furniture language.

**Why doorway-portal ≠ other strips:** not circular (beds/living), not squircle plate (kitchen), not tall lantern arch (lighting), not picture frame (decor), not lane capsule (sports), not spec chip (appliances), not toran seal (spiritual), not signal node (electronics). Doorway portals read as **room entries** with side jambs.

---

## 3. Target page architecture (top → bottom)

Proposed section stack for `DepartmentHubView` when `l1Code === 'furniture-home-and-office'` and `feelGoodHub === true`:

```
┌─────────────────────────────────────────────────────────────┐
│ Breadcrumbs (Shop By Categories / Furniture — Home & Office)│
├─────────────────────────────────────────────────────────────┤
│ A. OPEN-PLAN ROOM PANORAMA HERO (EditorialHero v2 — banner) │
│    [ Full-width bright open-plan SVG — sofa, dining, desk  │
│      zones flowing left-to-right on warm neutral floor ]    │
│    Copy bottom-left: eyebrow · tagline · H1 · subtitle     │
│    Primary CTA (brand pill) + secondary “All departments”   │
├─────────────────────────────────────────────────────────────┤
│ B. ROOM-BAND SPOTLIGHT DUO (home CategorySpotlightPair, 2-up)│
│    Living zone · Work zone                                  │
│    SVG: hero-spot-living-zone.svg · hero-spot-work-zone.svg │
│    Landscape cards + baseboard stripe · “Room pick” pill    │
├─────────────────────────────────────────────────────────────┤
│ C. WALK-THROUGH-ROOMS STRIP (home DepartmentStrip variant)  │
│    Small link: "Walk through the rooms" → #furniture-walk-rooms│
│    White card + ScrollCarousel of 10 **doorway-portal** icons │
│    SVG: collections/{slug}-icon.svg                         │
├─────────────────────────────────────────────────────────────┤
│ D. COMFORT-FORWARD PICKS (BFF product rails)              │
│    Home NewArrivalsRow pattern — white rail cards           │
│    Data: experiencePage.rails[] (unchanged contract)        │
│    Locked copy: “Start with sofas” / “More comfort edits”   │
├─────────────────────────────────────────────────────────────┤
│ E. ROOM MOMENTS EDITORIAL PAIR (spotlight v2)             │
│    Two lifestyle banners — e.g. tables + wardrobes          │
│    Full-bleed collection *-hero.svg + readable overlay      │
├─────────────────────────────────────────────────────────────┤
│ F. SIGNATURE COMFORT RAIL                                    │
│    Home-style header + ScrollCarousel of ProductCards       │
│    ES q=sofa (unchanged merchandising lock)                 │
│    Pill copy: **The comfort edit** (feel-good; drop editorial chrome)│
├─────────────────────────────────────────────────────────────┤
│ G. SETTLE IN WITH CONFIDENCE BAND (replace generic story)   │
│    4-up frosted grid: assembly guidance, durable frames,    │
│    room delivery, easy returns                              │
│    Copy from furniturePremiumLock (FURNITURE_SETTLE_PROMISES)│
└─────────────────────────────────────────────────────────────┘
```

### Section stack lock (Phase 0)

```typescript
export const FURNITURE_HUB_SECTION_STACK = [
  'open-plan-room-hero',
  'room-band-spotlight-duo',
  'walk-through-rooms-strip',
  'comfort-forward-rails',
  'room-moments-editorial-pair',
  'signature-comfort-rail',
  'settle-in-confidence-band',
] as const;
```

### SSR / a11y markers

| Marker | Value |
|--------|-------|
| `data-furniture-feel-good-hub` | `feel-good-v2` |
| `data-furniture-feel-good-mosaic-skip` | `1` |
| `data-furniture-feel-good-section` | one per section id above |
| `data-furniture-feel-good-focus-stack` | ordered section ids for keyboard QA |
| `data-department-premium-a11y` | `furniture-home-and-office` |

### Home alignment export (Phase 0)

```typescript
export const FURNITURE_HOME_ALIGNMENT = {
  pageCanvas: '#eaeded',
  primaryCtaToken: 'var(--brand-accent)',
  primaryCtaDarkToken: 'var(--brand-accent-dark)',
  linkToken: 'var(--brand-link)',
  cardShellClass: 'rounded-sm bg-white shadow-sm ring-1 ring-black/5',
  sectionEyebrowToken: 'var(--brand-accent)',
  hubVersion: 'feel-good-v2',
} as const;
```

---

## 4. Home page alignment matrix

Use home as the **pattern library**, not a pixel clone.

| Home pattern | Home reference | Furniture hub adoption |
|--------------|----------------|------------------------|
| Page canvas | `--surface-muted` `#eaeded` | Shell background matches home; section interiors = white cards |
| Gutter + max width | `.page-shell` via `SiteChrome` | Keep hub `max-w-[1600px]`; align padding to `--page-gutter*` |
| Section header | Eyebrow → H2 → muted subtitle → optional “See all” | Use on rails + signature only; **not** on chapter strip |
| Primary CTA | `rounded-full bg-[var(--brand-accent)]` pill | Replace amber rectangular CTAs with shared accent token |
| Secondary CTA | White pill, slate border | “All departments” / first collection |
| White card shell | `rounded-sm bg-white shadow-sm ring-1 ring-black/5` | Wrap doorway strip, rails, signature rail |
| Editorial pair | `CategorySpotlightPair` | Room-band duo (landscape + baseboard stripe) |
| Horizontal rails | `ScrollCarousel` | Product rails + signature rail |
| Value band | `SavingsBand` frosted panel | Settle in with confidence — 4 furniture promises |
| Department wayfinding | `DepartmentStrip` | `FurnitureWalkThroughRoomsStrip` — doorway-portal tiles |
| Imagery | SVG from data; no baked text in art | Static SVG from `departmentAssets`; BFF hero URL optional overlay |

**Key files to mirror (not duplicate):**
- `src/app/globals.css` — brand tokens
- `src/features/home/components/HomeSections.tsx` — card shells, CTAs, `SavingsBand`
- `src/components/commerce/ScrollCarousel.tsx`
- `src/features/catalogue/department-experience/electronics/ElectronicsBrowseSignalStrip.tsx` — strip reference
- `src/features/catalogue/department-experience/electronics/ElectronicsPowerUpConfidenceBand.tsx` — confidence band reference
- `docs/DESIGN-PRINCIPLES.md`

---

## 5. Copy & merchandising lock (Phase 0)

Extend `furniture/furniturePremiumLock.ts` (UI) and `furniture-premium-content-lock.ts` (mock) — do not fork strings.

| Block | Locked copy |
|-------|-------------|
| Hub tagline | **Every room, ready for real life** (evolve from “Rooms that work as hard as you do” on feel-good branch only) |
| Hub subtitle | From existing lock — sink-in sofas → WFH setups |
| Walk-through link | **Walk through the rooms** → `#furniture-walk-rooms` |
| Room-band duo | **Living zone** (sofas chapter) · **Work zone** (office-furniture chapter) |
| Rails eyebrow | **Comfort-forward picks** |
| Rail 1 title | **Start with sofas** (BFF mood primary — unchanged) |
| Rail 2 title | **More comfort edits** |
| Editorial pair | **tables** + **wardrobes** (mid-list; lock-driven) |
| Signature | **The comfort edit** — ES `q=sofa` (unchanged strategy) |
| Confidence band | **Settle in with confidence** — 4 promises (assembly clarity, durable frames, room delivery, easy returns) |

**Ten L2 collections** — order unchanged; add `icon` art paths; feeling lines surface on doorway-portal tile labels (not mosaic index badges).

---

## 6. SVG art system (Phase 6)

All mock imagery under `public/assets/categories-experience/furniture-home-and-office/`.

### Art direction
- **Bright open-plan enterprise** — warm honey wood and soft linen in SVG fills only; page canvas stays `#eaeded`.
- **No baked text** in SVGs (copy lives in React + lock).
- **No emoji** panels; no editorial split collage assets.
- Markers: `furniture-feel-good-art-v2`, `furniture-feel-good-tile-v2`, `furniture-feel-good-icon-v2`; retain legacy `furniture-premium-vignette` comment for traceability.

### File manifest (~34 files)

| Asset | Count | Notes |
|-------|-------|-------|
| `hero-bg.svg` | 1 | Open-plan room flow panorama |
| `tile-bg.svg` | 1 | Shared doorway-portal wash |
| `hero-spot-living-zone.svg` | 1 | Room-band duo — living |
| `hero-spot-work-zone.svg` | 1 | Room-band duo — WFH |
| `collections/{slug}-hero.svg` | 10 | Chapter heroes (refresh vignettes) |
| `collections/{slug}-bg.svg` | 10 | Tile backgrounds |
| `collections/{slug}-icon.svg` | 10 | **New** doorway-portal strip icons |
| **Total** | **34** | Up from 22 (no icons today) |

**Generator:** rewrite `scripts/generate-furniture-premium-art.mjs` for feel-good v2.  
**Validator:** new `scripts/validate-furniture-feel-good-art.mjs` (replace legacy 22-file validator on feel-good branch).

---

## 7. Component map

| Section | Component | Notes |
|---------|-----------|-------|
| A | `EditorialHero` v2 **or** `OpenPlanRoomHero.tsx` | Prefer extending `EditorialHero` with `feelGoodFurniture` branch; bottom-left copy; full-width panorama |
| B | `FurnitureRoomBandSpotlightDuo.tsx` | New; landscape cards + baseboard stripe |
| C | `FurnitureWalkThroughRoomsStrip.tsx` | New; doorway-portal tiles + anchor link |
| D | `DepartmentHubProductRails` | Add `feelGoodFurniture` + `FURNITURE_COMFORT_FORWARD_RAILS` copy lock |
| E | `DepartmentHubSpotlightPair` | Add `FURNITURE_ROOM_MOMENTS_EDITORIAL_PAIR` |
| F | `DepartmentSignatureRail` | `department-signature-rail--editorial-feel-good`; suppress legacy editorial luxe pill |
| G | `FurnitureSettleInConfidenceBand.tsx` | Replaces `DepartmentHubStoryBand` on feel-good branch |

**Hub wiring:** `DepartmentHubView.tsx`, `DepartmentExperienceShell.tsx` — gate with `feelGoodFurniture` from lock/theme (`feelGoodHub: true`).

**CSS:** new block in `department-experience-tokens.css` under `[data-furniture-feel-good-hub='feel-good-v2']`.

---

## 8. Phased delivery

### Phase 0 — Lock, section stack, home alignment (0.25 day) ✅
- [x] Extend `furniturePremiumLock.ts`: `FURNITURE_HUB_SECTION_STACK`, `FURNITURE_HOME_ALIGNMENT`, `feelGoodHub: true`, `skipHubMosaic: true`, duo/strip/rail/band locks
- [x] Mirror in `furniture-premium-content-lock.ts` + `department-premium-configs.ts`
- [x] `validate-furniture-feel-good-phase0.mjs` + `pnpm catx:furniture:feel-good:p0:validate`
- [x] No visual change until Phase 1 flag gates render

**Phase 0 complete** (2026-07-24): lock + mock sync green; hub UI unchanged until Phase 1.

### Phase 1 — Open-plan room hero + feel-good shell (0.5 day) ✅
- [x] `#eaeded` shell via `DepartmentExperienceShell` markers
- [x] Hero v2: full-width panorama, bottom-left copy, brand-accent CTAs (`EditorialHero` → `OpenPlanRoomPanoramaFeelGoodHero`)
- [x] Remove in-hero quick-jump on feel-good branch; skip mosaic on feel-good branch
- [x] Phase 1 CSS + validator/smoke needles

**Phase 1 complete** (2026-07-24): open-plan room panorama hero live; legacy editorial split collage retired on feel-good branch.

### Phase 2 — Room-band duo + walk-through-rooms strip (0.5 day) ✅
- [x] `FurnitureRoomBandSpotlightDuo.tsx` + `FurnitureWalkThroughRoomsStrip.tsx`
- [x] Compact “Walk through the rooms” link (not full header card)
- [x] Phase 2 CSS + validator needles + hero spot + chapter icon SVGs

**Phase 2 complete** (2026-07-24): landscape room-band duo with baseboard stripe; doorway-portal walk-through strip after hero; DOM order hero → duo → strip verified.

### Phase 3 — Mosaic skip (0.25 day) ✅
- [x] `data-furniture-feel-good-mosaic-skip="1"`; hide `SubsectionMosaic` + legacy quick-jump above mosaic
- [x] Validator + smokes assert no mosaic, no index badges, no `Choose your room` grid on feel-good hub

**Phase 3 complete** (2026-07-24): feel-good branch skips editorial mosaic + pill quick-jump; validator/smokes harden against `Choose your room`, index badges, and mosaic DOM leaks.

### Phase 4 — Rails, editorial pair, signature carousel (0.5 day) ✅
- [x] `DepartmentHubProductRails`: `feelGoodFurniture`, comfort-forward copy
- [x] `DepartmentHubSpotlightPair`: `FURNITURE_ROOM_MOMENTS_EDITORIAL_PAIR`
- [x] `DepartmentSignatureRail`: feel-good carousel modifier
- [x] Phase 4 CSS

**Phase 4 complete** (2026-07-24): comfort-forward rails, tables/wardrobes editorial pair, and signature comfort carousel live with honey-wood feel-good chrome.

### Phase 5 — Settle in with confidence band + mock sync (0.5 day) ✅
- [x] `FurnitureSettleInConfidenceBand.tsx` replaces `DepartmentHubStoryBand`
- [x] Mock lock + `validate-furniture-premium-phase3.ts` Phase 5 marker

**Phase 5 complete** (2026-07-24): four furniture-specific settle promises replace generic story band; L1 SEO description carries `FURNITURE_FEEL_GOOD_PHASE5_MARKER`.

### Phase 6 — SVG art sweep (0.5 day) ✅
- [x] Full feel-good v2 generator pass (~34 files incl. `{slug}-icon.svg` ×10)
- [x] `pnpm catx:furniture:art:validate` → dedicated feel-good validator

**Phase 6 complete** (2026-07-24): all 34 SVGs regenerated text-free with feel-good v2 art/tile/icon markers; `#eaeded` open-plan room washes on hub + chapter art.

### Phase 7 — QA, a11y, deploy (0.5 day) ✅
- [x] Extend `smoke-furniture-premium-experience.sh` — focus stack + a11y + carousel ≥5
- [x] Update `smoke-categories-experience.sh` furniture branch
- [x] `prefers-reduced-motion` + focus-visible on all interactive elements
- [x] Keyboard focus order: hero → duo → strip → rails → editorial → signature → confidence band
- [x] `./scripts/buyer-stack-rebuild-apps.sh`

**Phase 7 complete** (2026-07-24): focus-visible rings on all v2 hub sections, reduced-motion pass, gutter guard, signature carousel ≥5 cards, full 7-section focus stack verified in smokes.

### Phase 8 — Catalog sync & program sign-off (0.25 day) ✅
- [x] Update `CATEGORIES-EXPERIENCE-CATALOG.md` — feel-good v2 stack, SSR markers, ~34 SVGs
- [x] Mark enterprise quantitative success criteria (smokes, CLS, a11y, gutters)
- [x] Extend `validate-furniture-feel-good-phase0.mjs` + smokes with Phase 8 catalog needles
- [x] Full validator chain gate: `pnpm catx:furniture:feel-good:p0:validate` + `pnpm catx:furniture:art:validate`

**Phase 8 complete — program signed off** (2026-07-24): catalog synced, validator chain green, smokes pass.

**Deploy:** `./scripts/buyer-stack-rebuild-apps.sh` then `./scripts/smoke-furniture-premium-experience.sh` + `./scripts/smoke-categories-experience.sh`

**Estimated effort:** ~4.5 days focused UI + art + smokes.

**First PR (smallest shippable win):** Phase 0 + Phase 1 — home-aligned shell and open-plan room panorama hero. Retires editorial split collage immediately.

---

## 9. Success criteria

### Feel (qualitative)
- [ ] Page feels as “happy and delivering” as home within 5 seconds of landing
- [ ] Clear path: hero CTA → room-band card → doorway portal → products
- [ ] No section reads empty, grey, or corporate
- [ ] Furniture identity = rooms / comfort / honest materials / WFH — not beds rest, living spa, kitchen gather, lighting glow, decor styling, sports motion, appliances utility, spiritual ritual, electronics signal, or kids storybook

### Enterprise (quantitative)
- [x] All smokes pass: `./scripts/smoke-furniture-premium-experience.sh`, `./scripts/smoke-categories-experience.sh`
- [x] Lighthouse: no layout shift from SVG heroes (`aspect-ratio` on hero main panel)
- [x] a11y: focus visible on all interactive elements; reduced motion respected
- [x] Gutter rule: no horizontal overflow at 320px / 768px / 1280px

### Visual QA checklist (post Phase 7)
1. Hero: full-width open-plan panorama balanced on desktop; readable stacked copy on mobile (bottom-left)
2. Room-band duo: 2 equal landscape cards; baseboard stripe + SVG motifs not clipped
3. Walk-through-rooms strip: compact link only; 10 doorway-portal icons fill shell on desktop
4. **No mosaic** on hub
5. Rails: products show price/rating when BFF supplies them
6. Signature: “The comfort edit” loads ≥5 cards
7. Settle in with confidence: 4 promises, furniture-specific copy

---

## 10. Out of scope (this pass)

- L2 chapter page redesign (`/categories/furniture-home-and-office/{slug}`) — follow-up plan
- L3 PLP layout changes
- New sponsor/ad slots
- BFF schema version bump
- Reusing any other hub’s hero/strip/duo geometry verbatim (see §2)
- Restoring editorial split collage, Choose your room mosaic, or in-hero pill rail on feel-good branch
- Changing signature ES strategy away from `q=sofa` without merchandising sign-off

---

## 11. Phase dependency graph

```mermaid
flowchart TD
  P0[Phase 0 Lock] --> P1[Phase 1 Hero + shell]
  P1 --> P2[Phase 2 Room duo + strip]
  P2 --> P3[Phase 3 Mosaic skip]
  P3 --> P4[Phase 4 Rails + editorial + signature]
  P4 --> P5[Phase 5 Confidence band + mock]
  P5 --> P6[Phase 6 SVG art sweep]
  P6 --> P7[Phase 7 QA + deploy]
  P7 --> P8[Phase 8 Catalog sign-off]
```

---

## 12. Quick reference — today vs target

| | Today (`/categories/furniture-home-and-office`) | Target (feel-good v2) |
|---|-----------------------------------------------|------------------------|
| Canvas | White stack / warm editorial bands | Home `#eaeded` shell |
| Hero | `EditorialHero` split collage + in-hero pills | Open-plan room panorama, bottom-left copy |
| Chapters | Pills + **Choose your room** mosaic | Walk-through-rooms doorway-portal strip only |
| Rails | Generic “Fresh from the catalogue” | Comfort-forward picks (locked copy) |
| Spotlight | Legacy index 2–3 banners | Lock-driven tables + wardrobes chapters |
| Signature | Editorial luxe “The comfort edit” | White-card **The comfort edit** carousel |
| Trust | Generic Eythal story band | Settle in with confidence (4 furniture promises) |
| Art | 22 SVGs, no icon pack, editorial vignettes | ~34 SVGs incl. hero spots + `{slug}-icon.svg` ×10 |

---

## 13. Key files (implementation index)

| Area | Path |
|------|------|
| Lock | `buyer-web-app-ui-v1/src/features/catalogue/department-experience/furniture/furniturePremiumLock.ts` |
| Hero | `hub-hero-variants/EditorialHero.tsx`, `DepartmentHero.tsx` |
| New sections | `furniture/FurnitureRoomBandSpotlightDuo.tsx`, `furniture/FurnitureWalkThroughRoomsStrip.tsx`, `furniture/FurnitureSettleInConfidenceBand.tsx` |
| Hub wiring | `DepartmentHubView.tsx`, `DepartmentExperienceShell.tsx`, `DepartmentHubProductRails.tsx`, `DepartmentHubSpotlightPair.tsx`, `DepartmentSignatureRail.tsx` |
| CSS | `department-experience-tokens.css` (`[data-furniture-feel-good-hub='feel-good-v2']` block) |
| Art | `scripts/generate-furniture-premium-art.mjs`, `public/assets/categories-experience/furniture-home-and-office/**` |
| Mock copy | `buyer-web-app-api-local-mock/scripts/furniture-premium-content-lock.ts` |
| Validate / smoke | `validate-furniture-feel-good-phase0.mjs`, `validate-furniture-feel-good-art.mjs`, `smoke-furniture-premium-experience.sh`, `smoke-categories-experience.sh` |
| Catalog | `CATEGORIES-EXPERIENCE-CATALOG.md` |
| Prior art | `FURNITURE-PREMIUM-EXPERIENCE-PLAN.md`, `FURNITURE-HUB-HOMEPAGE-FEEL-REDESIGN-PLAN.md` |

---

## 14. npm scripts (to add)

```json
"catx:furniture:feel-good:p0:validate": "node scripts/validate-furniture-feel-good-phase0.mjs",
"catx:furniture:art:validate": "node scripts/validate-furniture-feel-good-art.mjs"
```

(Replace legacy `DEPT=furniture node scripts/validate-furniture-premium-art.mjs` on the feel-good art validator in Phase 6.)
