# Home Appliances hub — feel-good enterprise redesign plan

**Page:** `http://localhost:3000/categories/home-appliances`  
**Status:** Phase 8 complete — program signed off ✅  
**North star:** A bright, calm **“quiet power for every room”** department that feels as polished and delivering as the home page — precise enterprise retail with steel-blue utility **inside SVG art only**, not a centered blueprint showroom theatre, monospace **“Unit 01–10”** spec-card dump, or dark electronics-style circuit chrome.

**Reference patterns:**
- Home page composition — `FURNITURE-HUB-HOMEPAGE-FEEL-REDESIGN-PLAN.md` (section rhythm, rails, spotlight, trust)
- Feel-good v2 playbook (shipped) — `BEDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `LIVING-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `KITCHEN-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `LIGHTING-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `DECOR-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `SPORTS-HUB-FEEL-GOOD-REDESIGN-PLAN.md` (lock file, section stack, mosaic skip, smokes)
- Appliances premium baseline — `DEPARTMENT-PREMIUM-ROLLOUT-PLAN.md` CX11 (`showroom` layout, `appliances-premium-showroom` art marker)

**Constraints (unchanged):**
- UI → BFF → mock/API → Mongo + Elasticsearch. No hard-coded product arrays in components.
- All category/collection **mock imagery = SVG** under `public/assets/categories-experience/home-appliances/`.
- Respect `.page-shell` gutters (`globals.css`, `.cursor/rules/page-gutters.mdc`). No second horizontal padding layer.
- Other premium hubs (furniture, kids, beds, living, kitchen, lighting, decor, sports, etc.) must stay visually unchanged unless explicitly opted in.
- **Do not reuse electronics’ dark pulse/navy circuit aesthetic** — appliances stays bright steel-on-white calm utility (distinct from `electronics` CX12).

---

## 1. Why redesign now

Home Appliances already has premium plumbing (`showroom` layout, BFF rails, ES signature `q=stabilizer`, 22 SVG assets, smokes) **plus** the CX3+ generic home-feel stack (pill quick-jump, mosaic, rails, spotlight, generic story band). After eight feel-good v2 hubs shipped, appliances still reads **off-brand and catalogue-first**:

| Issue | Today (`showroom` premium + generic stack) | Target (feel-good v2) |
|-------|------------------------------------------|------------------------|
| Visual family | Centered blueprint grid hero + steel-blue rounded-md CTAs; page canvas not aligned to home `#eaeded` | Home-aligned: `#eaeded` canvas, white card shells, **`--brand-accent` teal CTAs**; steel blue `#1d4ed8` **inside SVG art and secondary spec pills only** |
| Hero | `ShowroomHero` — centered copy + spec-chip row + small podium art strip (bespoke showroom UI) | **Quiet utility panorama** — one bright wide white/soft-blue utility-shelf SVG banner, copy **bottom-left** with readable gradient veil (home hero density, not centered spec theatre) |
| First chapter beat | Pill quick-jump **and** horizontal **“Unit 01–10”** spec-card mosaic | **Power spotlight duo** (2 spec-sheet cards) + **browse-the-floor spec-chip strip** — **no mosaic block** |
| Navigation language | “Unit 01–10”, monospace unit labels, blueprint signature masthead | Minimal wayfinding: **“Browse the floor”** link; chapter names only on tiles — **no unit numbers** |
| Middle sections | Generic rails eyebrow + legacy spotlight + blueprint-grid signature shelf | Ordered like home: **Quiet picks from the floor** rails → **utility editorial pair** → **Smart utility edit** signature carousel |
| Footer trust | Generic `DepartmentHubStoryBand` (“Why shop … on Eythal”) | Appliances-specific **Run with confidence** band (energy/spec clarity, quiet performance, easy returns, live picks) |
| Motion | Blueprint grid hover + spec-card stagger | Match home: gentle lift, `prefers-reduced-motion` guards everywhere |

**Goal:** Same emotional quality as home — *pleasant, warm, shoppable* — while keeping appliances identity (quiet power, spec-checked, utility, workhorse reliability) through copy and SVG art, not through a numbered unit catalogue or blueprint showroom theatre.

**Lessons from shipped feel-good hubs (apply from day one):**
- Do **not** ship a large mosaic section — users bounce off dense numbered grids (“Unit 01–10”, “Lane 01–10”, “Course 01–10”).
- Do **not** clone beds/living **vertical 2-side hero grid + circular icon strip**.
- Do **not** clone kitchen **gather-table panorama + 3-up spotlight row + squircle plate strip**.
- Do **not** clone lighting **switch-on panorama + wide cinematic beam duo + lantern-arch strip**.
- Do **not** clone decor **style-shelf panorama + portrait mat-frame duo + picture-frame strip**.
- Do **not** clone sports **track panorama + shield-badge duo + lane-capsule strip**.
- Do **not** clone furniture **amber editorial split + numbered mosaic tiles**.
- Do **not** clone kids **coral storybook bento + in-hero chapter tabs**.
- Use a **small text link** above the chapter strip (not a full section header card).
- Icon strip must **fill the white shell** on desktop (`justify-content: space-between`, top padding so SVG motifs are not clipped).
- Resolve **showroom blueprint vs happy retail drift** in one art direction: **bright morning utility enterprise** (bright page, steel-blue energy in art only).

---

## 2. Differentiation — do not repeat other hubs

Home Appliances feel-good v2 must **not** reuse these shipped patterns:

| Hub | Pattern to avoid | Appliances instead |
|-----|------------------|-------------------|
| **Furniture** | Amber editorial split hero, numbered mosaic tiles, pill quick-jump as primary nav | No mosaic; no amber editorial panel |
| **Kids** | Coral storybook mosaic, in-hero chapter tabs, 5-col snap grid | No playful chapter badges; no bento mosaic |
| **Beds** | Serene sky **vertical** hero grid, **circular** quick-rest strip, Rest assured band | **Horizontal utility panorama** + **spec-sheet duo**; **spec-chip** icon tiles; Run with confidence band |
| **Living** | Spa teal **vertical** hero grid, **circular** layer strip, Layer with confidence | Soft blue wash in art only; **spec-chip** tiles (not circles) |
| **Kitchen** | Gather table banner + **3-course spotlight row**, **squircle plate** strip, Gather with confidence | **Two** spec-sheet cards (not three); **spec-chip** tiles (not plates) |
| **Lighting** | Switch-on panorama + **2 wide cinematic beam cards**, **lantern-arch** strip, Light with confidence | Utility panorama + **compact spec-sheet duo** (energy-label stripe frame, not wide beams); **spec-chip** tiles (not arches) |
| **Decor** | Style shelf panorama + **2 portrait mat-frame cards**, **picture-frame** strip, Style with confidence | Utility shelf panorama + **spec-sheet duo** (not mat frames); **spec-chip** tiles (not picture frames) |
| **Sports** | Track panorama + **shield-badge duo**, **lane-capsule** strip, Move with confidence | Utility panorama + **spec-sheet duo** (not shield badges); **spec-chip** tiles (not lane capsules) |
| **Electronics** | Midnight navy **pulse** hero, cyan circuit traces, module-grid mosaic, dark signature shelf | **Bright white/steel** utility calm — never dark navy circuit chrome on the hub |

**Appliances-only identity keywords:** quiet power, spec-checked, energy smart, utility, workhorse, humming house, plug-and-trust — never “ritual”, “layer”, “gather”, “glow”, “corner”, “styling”, “course”, “rest”, “match”, “move”, **“Unit 01–10”** numbering, or blueprint showroom theatre.

**Unique geometry summary (appliances-only):**

| Element | Geometry |
|---------|----------|
| Hero | Full-width **bright utility shelf / counter** panorama, **bottom-left** copy block |
| First beat | **2 spec-sheet spotlight cards** (rounded rectangle with **left energy-rating stripe** — not portrait mat, not wide beams, not shield badge, not 3-up row) |
| Wayfinding | **Spec-chip** tiles (horizontal rounded-md chips with inner appliance glyph + soft steel ring), horizontal carousel |
| Signature | **Smart utility edit** pill on white card shell (drop blueprint-grid dark shelf chrome) |
| Trust close | **Run with confidence** 4-up frosted grid |

---

## 3. Target page architecture (top → bottom)

Proposed section stack for `DepartmentHubView` when `l1Code === 'home-appliances'` and `feelGoodHub === true`:

```
┌─────────────────────────────────────────────────────────────┐
│ Breadcrumbs (Shop By Categories / Home Appliances)          │
├─────────────────────────────────────────────────────────────┤
│ A. QUIET UTILITY PANORAMA HERO (ShowroomHero v2 — home banner)│
│    [ Full-width bright white/soft-blue utility-shelf SVG ]  │
│    Copy bottom-left: eyebrow · tagline · H1 · subtitle     │
│    Primary CTA (brand pill) + secondary “All departments”   │
├─────────────────────────────────────────────────────────────┤
│ B. POWER SPOTLIGHT DUO (home CategorySpotlightPair rhythm, 2-up)│
│    Cool the room · Morning counter                          │
│    SVG: hero-spot-cool-the-room.svg · hero-spot-morning-counter.svg│
│    Spec-sheet cards · “Utility pick” pill · chapter links   │
├─────────────────────────────────────────────────────────────┤
│ C. BROWSE-THE-FLOOR STRIP (home DepartmentStrip variant)    │
│    Small link: "Browse the floor" → #appliances-browse-floor│
│    White card + ScrollCarousel of 10 **spec-chip** icons    │
│    SVG: collections/{slug}-icon.svg                         │
├─────────────────────────────────────────────────────────────┤
│ D. QUIET PICKS FROM THE FLOOR (BFF product rails)             │
│    Home NewArrivalsRow pattern — white rail cards           │
│    Data: experiencePage.rails[] (unchanged contract)        │
├─────────────────────────────────────────────────────────────┤
│ E. UTILITY EDITORIAL PAIR (spotlight v2)                    │
│    Two lifestyle banners — e.g. large-appliances + water-solutions│
│    Full-bleed collection *-hero.svg + readable overlay      │
├─────────────────────────────────────────────────────────────┤
│ F. SIGNATURE SMART UTILITY RAIL                             │
│    Home-style header + ScrollCarousel of ProductCards       │
│    ES q=stabilizer (unchanged merchandising lock)           │
│    Pill copy: **Smart utility edit** (feel-good; drop blueprint shelf)│
├─────────────────────────────────────────────────────────────┤
│ G. RUN WITH CONFIDENCE BAND (replace generic story band)    │
│    4-up frosted grid: energy/spec clarity, quiet performance,│
│    easy returns, live appliance catalogue                   │
│    Copy from appliancesPremiumLock (APPLIANCES_RUN_PROMISES)│
└─────────────────────────────────────────────────────────────┘
```

**Remove / defer on feel-good appliances:**
- Standalone `DepartmentHubQuickJump` pill rail (replaced by C).
- `SubsectionMosaic` spec-grid (`department-collection-mosaic__spec-grid`) — removed.
- Generic `DepartmentHubStoryBand` (replaced by G).
- Legacy centered `ShowroomHero` blueprint grid + podium strip hero.
- Mosaic lead card (“The floor units” H2 block with unit rules).
- **Unit 01–10** postcard labels (`department-postcard__unit-label`).
- Blueprint-grid signature shelf chrome (`department-signature-rail--showroom` dark wash).

**Locked section stack (for shell focus order + smokes):**

```ts
[
  'quiet-utility-hero',
  'power-spotlight-duo',
  'browse-the-floor-strip',
  'quiet-picks-rails',
  'utility-editorial-pair',
  'signature-smart-utility-rail',
  'run-confidence-band',
]
```

**Why this stack is unique:** kitchen uses **gather-table + 3-up row**; sports uses **track panorama + shield duo**; decor uses **style shelf + mat frames**; appliances uses **utility shelf panorama + 2 spec-sheet cards + spec-chip strip** — the only hub with **energy-label stripe card frames** and **horizontal spec-chip chapter tiles**.

---

## 4. Home page alignment matrix

Use home as the **pattern library**, not a pixel clone.

| Home pattern | Home reference | Appliances hub adoption |
|--------------|----------------|-------------------------|
| Page canvas | `--background` / `--surface-muted` `#eaeded` | Shell background matches home; section interiors = white cards |
| Gutter + max width | `.page-shell` via `SiteChrome` | Keep hub `max-w-[1600px]`; align padding to `--page-gutter*` |
| Section header | Eyebrow (accent) → H2 → muted subtitle → optional “See all” | Use on rails + signature only; **not** on chapter strip |
| Primary CTA | `rounded-full bg-[var(--brand-accent)]` pill | Replace showroom steel-blue rectangular CTA with shared accent token |
| Secondary CTA | White pill, slate border | “All departments” / first collection |
| White card shell | `rounded-sm bg-white shadow-sm ring-1 ring-black/5` | Wrap spotlight duo, icon strip, rails, signature rail |
| Pastel emphasis | Deal cards: rose/emerald/sky rotation | Assign soft blue / slate / cream washes to spotlight duo + editorial pair |
| Horizontal rails | `ScrollCarousel` + ~190–210px tiles | Product rails + signature rail use same carousel primitive |
| Editorial pair | `CategorySpotlightPair` lifestyle banners | Two mid-list chapters with SVG hero art |
| Value band | `SavingsBand` / `EythalStoryBand` frosted panel | **Run with confidence** — 4 appliance-specific promises |
| Department wayfinding | `DepartmentStrip` circular icons | **`AppliancesBrowseTheFloorStrip`** — spec-chip icons + compact link |
| Imagery | SVG/PNG from data; no baked text in art | Static SVG from `departmentAssets`; BFF hero URL optional overlay |

**Key files to mirror (not duplicate):**
- `src/app/globals.css` — brand tokens
- `src/features/home/components/HomeSections.tsx` — card shells, CTAs, rhythm
- `src/components/commerce/ScrollCarousel.tsx` — horizontal scroll
- `src/features/catalogue/department-experience/SportsPickYourGearStrip.tsx` — strip wiring reference (swap shape + copy)
- `src/features/catalogue/department-experience/sports/sportsPremiumLock.ts` — lock file + section stack pattern
- `docs/DESIGN-PRINCIPLES.md` — feel-good rules

---

## 5. Visual system — appliances × home

### 5.1 Palette (shift from blueprint showroom to shared brand + steel utility accent)

| Token | Home | Appliances hub (proposed) |
|-------|------|---------------------------|
| Page canvas | `#eaeded` | Same — hub shell background |
| Primary CTA | `--brand-accent` `#27bdbb` | Same (happy delivering = on-brand teal) |
| Section accent eyebrow | `--brand-accent` | Same on rails/signature |
| Department accent | — | Steel blue `#1d4ed8` / soft `#dbeafe` **inside** cards and SVG art only |
| Active wash | — | Soft blue `#eff6ff` / slate `#f8fafc` **inside** cards and SVG art only |
| Department accent | `#1d4ed8` steel | **Secondary** only — spec-chip rings, “Utility pick” pills, art highlights — not primary CTA |

Keep `--department-accent: #1d4ed8` as a **secondary** utility highlight, not the primary CTA color (match beds/kitchen/sports secondary-accent pattern).

### 5.2 Copy lock (Phase 0 — extend `appliancesPremiumLock.ts`)

| Field | Proposed feel-good value |
|-------|--------------------------|
| `feelGoodHub` | `true` |
| `feelGoodHubVersion` | `feel-good-v2` |
| `skipHubMosaic` | `true` |
| `replaceGenericStoryBand` | `true` |
| `pickYourGearLinkLabel` → rename | `browseTheFloorLinkLabel: 'Browse the floor'` |
| `pickYourGearStripAnchor` → rename | `browseTheFloorStripAnchor: 'appliances-browse-floor'` |
| `pickYourGearIconShape` | `'spec-chip'` (rounded-md horizontal chip — unique in family) |
| Hub rails eyebrow | `Quiet picks from the floor` |
| Hub rails secondary | `More workhorse picks` |
| Signature pill | `Smart utility edit` (keep ES `q=stabilizer`) |
| Confidence eyebrow | `Run with confidence` |
| Confidence title | `Every plug deserves a clear answer` |
| Phase 3 marker (subtitle) | `quiet workhorses` (keep existing lock marker) |

**Power spotlight duo (Phase 2):**

```ts
APPLIANCES_POWER_SPOTLIGHT_DUO = [
  {
    slug: 'cool-the-room',
    title: 'Cool the room',
    blurb: 'Coolers, ACs, and air that behaves when the day heats up.',
    hrefSlug: 'cooling-and-air-treatment',
    artAsset: 'hero-spot-cool-the-room.svg',
    pillLabel: 'Utility pick',
  },
  {
    slug: 'morning-counter',
    title: 'Morning counter',
    blurb: 'Mixers, kettles, and helpers that start breakfast on time.',
    hrefSlug: 'kitchen-appliances',
    artAsset: 'hero-spot-morning-counter.svg',
    pillLabel: 'Utility pick',
  },
] as const;
```

**Utility editorial pair (Phase 4):**

```ts
APPLIANCES_UTILITY_EDITORIAL_PAIR = [
  { slug: 'large-appliances', eyebrow: 'Big machines, bigger relief', tone: 'fridge' },
  { slug: 'water-solutions', eyebrow: 'Every glass, worry-free', tone: 'purifier' },
] as const;
```

**Run with confidence promises (Phase 5):**

```ts
APPLIANCES_RUN_PROMISES = [
  { glyph: '⚡', title: 'Energy and specs, spelled out', body: 'Wattage, capacity, and star ratings called out before you add to cart.' },
  { glyph: '🔇', title: 'Quiet performance you can trust', body: 'Live catalogue specs for machines built to hum, not shout.' },
  { glyph: '↩', title: 'Easy returns on every order', body: 'Changed your mind on a fit or finish? Returns stay simple before the next chore.' },
  { glyph: '✓', title: 'Live picks from the catalogue', body: 'Rails and signature shelves pull from the same live appliance inventory as search.' },
] as const;
```

Sync Mongo via `appliances-premium-content-lock.ts` in Phase 5.

---

## 6. Component map

| Section | New / extended component | Shared hub module |
|---------|--------------------------|-------------------|
| A | `QuietUtilityPanoramaFeelGoodHero` in `ShowroomHero.tsx` | `DepartmentHero` + `department-hub-hero--showroom-feel-good` |
| B | `AppliancesPowerSpotlightDuo.tsx` | Pattern from `SportsPlaySpotlightDuo.tsx` |
| C | `AppliancesBrowseTheFloorStrip.tsx` | Pattern from `SportsPickYourGearStrip.tsx` |
| D | `DepartmentHubProductRails` | `feelGoodAppliances`, `APPLIANCES_QUIET_PICKS_RAILS` |
| E | `DepartmentHubSpotlightPair` | `APPLIANCES_UTILITY_EDITORIAL_PAIR` |
| F | `DepartmentSignatureRail` | `APPLIANCES_SIGNATURE_RAIL_LOCK`, `department-signature-rail--showroom-feel-good` |
| G | `AppliancesRunConfidenceBand.tsx` | Pattern from `SportsMoveConfidenceBand.tsx` |
| Shell | `DepartmentExperienceShell.tsx` | `feelGoodHubKind: 'appliances'`, focus stack attr |
| Hub | `DepartmentHubView.tsx` | Gate mosaic + quick-jump skip; wire new sections |
| CSS | `department-experience-tokens.css` | `[data-appliances-feel-good-hub='feel-good-v2']` block |
| Assets | `departmentAssets.ts` | `appliancesHubHeroSpotUrl`, `collectionChapterIconUrl` for spec-chip icons |

---

## 7. SVG art direction (mock imagery)

All paths under `public/assets/categories-experience/home-appliances/`.

| Asset | Count | Direction |
|-------|-------|-----------|
| `hero-bg.svg` | 1 | Bright morning utility shelf panorama — fridge edge + kettle + soft airflow lines on white/soft-blue wash; marker `appliances-feel-good-art-v2` |
| `hero-spot-cool-the-room.svg` | 1 | Spec-sheet card frame + cooler/AC vignette |
| `hero-spot-morning-counter.svg` | 1 | Spec-sheet card frame + mixer/kettle vignette |
| `tile-bg.svg` | 1 | Soft utility tile fallback; marker `appliances-feel-good-tile-v2` |
| `collections/{slug}-hero.svg` | 10 | Bright utility chapter heroes — no baked text |
| `collections/{slug}-bg.svg` | 10 | Soft blue/slate tile backgrounds |
| `collections/{slug}-icon.svg` | 10 | **Spec-chip** strip icons; marker `appliances-feel-good-icon-v2` |

**Target file count:** ~34 SVGs (same envelope as kitchen/lighting/decor/sports feel-good v2).

**Generator:** extend `scripts/generate-appliances-premium-art.mjs` with feel-good v2 pass + dedicated `scripts/validate-appliances-feel-good-art.mjs`.

**Markers:**
- Legacy (keep in footer for rollout compat): `appliances-premium-showroom`
- Feel-good: `appliances-feel-good-art-v2`, `appliances-feel-good-tile-v2`, `appliances-feel-good-icon-v2`
- **No baked text** in SVG (aria-label on root `<svg>` only)

---

## 8. Implementation phases

### Phase 0 — Lock + validator (0.5 day) ✅
- [x] Extend `appliances/appliancesPremiumLock.ts`: `APPLIANCES_HUB_SECTION_STACK`, `APPLIANCES_HOME_ALIGNMENT`, `feelGoodHub`, `skipHubMosaic`, duo/strip/rail/confidence locks
- [x] Add `scripts/validate-appliances-feel-good-phase0.mjs` + `pnpm catx:appliances:feel-good:p0:validate`

### Phase 1 — Quiet utility panorama hero + shell (0.5 day) ✅
- [x] `ShowroomHero.tsx` → `QuietUtilityPanoramaFeelGoodHero` with `data-appliances-feel-good-section="quiet-utility-hero"`
- [x] `DepartmentHero.tsx` → `appliancesFeelGoodHubEnabled` + `department-hub-hero--showroom-feel-good`
- [x] CSS: `#eaeded` shell, panorama veil, brand-accent CTA, `aspect-ratio: 4/3`
- [x] Art: `hero-bg.svg` with `appliances-feel-good-art-v2`
- [x] `DepartmentExperienceShell.tsx`: `data-appliances-feel-good-hub`, focus stack
- [x] `DepartmentHubView.tsx`: skip pill quick-jump + mosaic when `feelGoodAppliances`

### Phase 2 — Power spotlight duo + browse-the-floor strip (0.5 day) ✅
- [x] `AppliancesPowerSpotlightDuo.tsx`, `AppliancesBrowseTheFloorStrip.tsx`
- [x] Wire in `DepartmentHubView.tsx`
- [x] Art: `hero-spot-*.svg`, 10× `collections/{slug}-icon.svg`
- [x] Phase 2 CSS (spec-sheet duo + spec-chip strip)

### Phase 3 — Mosaic skip hardening (0.25 day) ✅
- [x] Guard `SubsectionMosaic` with `!feelGoodAppliances`
- [x] `data-appliances-feel-good-mosaic-skip="1"` on shell
- [x] Validator + smokes assert no mosaic, no “The floor units”, no `__spec-grid`, no unit labels

### Phase 4 — Rails, editorial pair, signature carousel (0.5 day)
- [x] `DepartmentHubProductRails`: `feelGoodAppliances`, `APPLIANCES_QUIET_PICKS_RAILS`
- [x] `DepartmentHubSpotlightPair`: `APPLIANCES_UTILITY_EDITORIAL_PAIR`
- [x] `DepartmentSignatureRail`: carousel, `department-signature-rail--showroom-feel-good`
- [x] Phase 4 CSS + `feelGoodAppliances={feelGoodAppliances}` in hub view

### Phase 5 — Run with confidence band + copy sync (0.5 day)
- [x] `AppliancesRunConfidenceBand.tsx` replaces `DepartmentHubStoryBand` on feel-good appliances
- [x] `appliances-premium-content-lock.ts`: synced promises/band copy, `APPLIANCES_FEEL_GOOD_PHASE5_MARKER`
- [x] `validate-department-premium-phase3.ts`: appliances Phase 5 SEO marker check

### Phase 6 — SVG art sweep (0.5 day)
- [x] Full feel-good v2 generator pass (~34 files)
- [x] `appliances-feel-good-art-v2` / tile / icon markers; no baked text; no orphans
- [x] `pnpm catx:appliances:art:validate` → dedicated feel-good validator

### Phase 7 — QA, a11y, deploy (0.5 day)
- [x] Extend `smoke-appliances-premium-experience.sh` — focus stack order + a11y checks
- [x] Update `smoke-categories-experience.sh` appliances branch
- [x] `prefers-reduced-motion` + focus-visible on all interactive elements
- [x] Keyboard focus order: hero → duo → strip → rails → editorial → signature → confidence band
- [x] `./scripts/buyer-stack-rebuild-apps.sh`

### Phase 8 — Catalog sync & program sign-off (0.25 day) ✅
- [x] Update `CATEGORIES-EXPERIENCE-CATALOG.md` — feel-good v2 hub stack, SSR markers, art paths (~34 SVGs)
- [x] Mark enterprise quantitative success criteria (smokes, CLS, a11y, gutters)
- [x] Extend `validate-appliances-feel-good-phase0.mjs` + `smoke-appliances-premium-experience.sh` with Phase 8 catalog needles
- [x] Full validator chain gate: `pnpm catx:appliances:feel-good:p0:validate` + `pnpm catx:appliances:art:validate`

**Deploy:** `./scripts/buyer-stack-rebuild-apps.sh` then `./scripts/smoke-appliances-premium-experience.sh` + `./scripts/smoke-categories-experience.sh`

**Estimated effort:** ~4.5 days focused UI + art + smokes.

---

## 9. Success criteria

### Feel (qualitative)
- [ ] Page feels as “happy and delivering” as home within 5 seconds of landing
- [ ] Clear path: hero CTA → utility pick card → spec-chip icon → products
- [ ] No section reads empty, grey, or corporate
- [ ] Appliances identity = quiet power / spec-checked / utility / workhorse, not beds sleep, living spa, kitchen gather, lighting glow, decor styling, sports motion, or electronics dark pulse

### Enterprise (quantitative)
- [x] All smokes pass: `./scripts/smoke-appliances-premium-experience.sh`, `./scripts/smoke-categories-experience.sh`
- [x] Lighthouse: no layout shift from SVG heroes (`aspect-ratio` on hero main panel)
- [x] a11y: focus visible on all interactive elements; reduced motion respected
- [x] Gutter rule: no horizontal overflow at 320px / 768px / 1280px

### Visual QA checklist (post Phase 7)
1. Hero: full-width quiet utility panorama balanced on desktop; readable stacked copy on mobile (bottom-left)
2. Power duo: 2 equal spec-sheet cards; energy stripe + SVG motifs not clipped
3. Browse-the-floor strip: compact link only; 10 spec-chip icons fill shell on desktop
4. **No mosaic** on hub
5. Rails: products show price/rating when BFF supplies them
6. Signature: “Smart utility edit” loads ≥5 cards
7. Run with confidence: 4 promises, appliance-specific copy

---

## 10. Out of scope (this pass)

- L2 chapter page redesign (`/categories/home-appliances/{slug}`) — follow-up plan
- L3 PLP layout changes
- New sponsor/ad slots
- BFF schema version bump
- Reusing beds/living vertical hero grid, kitchen squircle strip, lighting lantern-arch strip, decor picture-frame strip, sports lane-capsule strip, or furniture numbered mosaic verbatim
- Restoring centered blueprint showroom hero, Unit 01–10 mosaic, or blueprint-grid signature shelf
- Electronics dark pulse visual language (keep appliances bright utility calm)

---

## 11. Phase dependency graph

```mermaid
flowchart TD
  P0[Phase 0 Lock] --> P1[Phase 1 Hero + shell]
  P1 --> P2[Phase 2 Power duo + strip]
  P2 --> P3[Phase 3 Mosaic skip]
  P3 --> P4[Phase 4 Rails + editorial + signature]
  P4 --> P5[Phase 5 Confidence band + mock]
  P5 --> P6[Phase 6 SVG art sweep]
  P6 --> P7[Phase 7 QA + deploy]
  P7 --> P8[Phase 8 Catalog sign-off]
```

**First PR (smallest shippable win):** Phase 0 + Phase 1 — home-aligned shell and quiet utility panorama hero. Delivers the biggest feel-good jump with lowest risk.

---

## 12. Quick reference — today vs target

| | Today (`/categories/home-appliances`) | Target (feel-good v2) |
|---|--------------------------------------|------------------------|
| Canvas | White stack / blueprint showroom | Home `#eaeded` shell |
| Hero | Centered `ShowroomHero` + spec chips + podium strip | Quiet utility panorama, bottom-left copy |
| Chapters | Pills + **Unit 01–10** spec-card mosaic | Browse-the-floor spec-chip strip only |
| Rails | Generic “Fresh from the catalogue” | Quiet picks from the floor (locked copy) |
| Spotlight | Legacy index 2–3 banners | Lock-driven large-appliances + water-solutions |
| Signature | Blueprint-grid “Smart utility” shelf | White-card **Smart utility edit** carousel |
| Trust | Generic Eythal story band | Run with confidence (4 appliance promises) |
| Art | 22 SVGs, no icon pack | ~34 SVGs incl. hero spots + `{slug}-icon.svg` ×10 |

---

## 13. Key files (implementation index)

| Area | Path |
|------|------|
| Plan | `APPLIANCES-HUB-FEEL-GOOD-REDESIGN-PLAN.md` |
| Lock | `buyer-web-app-ui-v1/src/features/catalogue/department-experience/appliances/appliancesPremiumLock.ts` |
| Hero | `hub-hero-variants/ShowroomHero.tsx`, `DepartmentHero.tsx` |
| New sections | `AppliancesPowerSpotlightDuo.tsx`, `AppliancesBrowseTheFloorStrip.tsx`, `AppliancesRunConfidenceBand.tsx` |
| Hub wiring | `DepartmentHubView.tsx`, `DepartmentExperienceShell.tsx` |
| Shared hub | `DepartmentHubProductRails.tsx`, `DepartmentHubSpotlightPair.tsx`, `DepartmentSignatureRail.tsx` |
| CSS | `department-experience-tokens.css` |
| Art | `scripts/generate-appliances-premium-art.mjs`, `scripts/validate-appliances-feel-good-art.mjs` |
| Mock | `buyer-web-app-api-local-mock/scripts/appliances-premium-content-lock.ts` |
| Smokes | `scripts/smoke-appliances-premium-experience.sh`, `scripts/smoke-categories-experience.sh` |
| Catalog | `CATEGORIES-EXPERIENCE-CATALOG.md` |

*Next step after approval: Phase 0 lock file + validator, then Phase 1 quiet utility panorama hero.*
