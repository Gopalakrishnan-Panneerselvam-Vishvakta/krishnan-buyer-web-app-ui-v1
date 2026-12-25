# Electronics hub — feel-good enterprise redesign plan

**Page:** `http://localhost:3000/categories/electronics`  
**Status:** Phase 8 complete — program signed off ✅  
**North star:** A bright, calm **“everyday connected — ready when you are”** department that feels as polished and delivering as the home page — enterprise retail with sky-cyan tech energy **inside SVG art only**, not a midnight navy **circuit theatre**, monospace **“Module 01–10”** catalogue dump, or dark gridline signature shelf.

**Reference patterns:**
- Home page composition — `FURNITURE-HUB-HOMEPAGE-FEEL-REDESIGN-PLAN.md` (section rhythm, rails, spotlight, trust)
- Feel-good v2 playbook (shipped) — `BEDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `LIVING-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `KITCHEN-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `LIGHTING-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `DECOR-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `SPORTS-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `APPLIANCES-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `SPIRITUAL-HUB-FEEL-GOOD-REDESIGN-PLAN.md` (lock file, 7-section stack, mosaic skip, smokes, art sweep)
- Electronics premium baseline — `DEPARTMENT-PREMIUM-ROLLOUT-PLAN.md` CX12 (`pulse` layout, `electronics-premium-pulse` art marker)

**Constraints (unchanged):**
- UI → BFF → mock/API → Mongo + Elasticsearch. No hard-coded product arrays in components.
- All category/collection **mock imagery = SVG** under `public/assets/categories-experience/electronics/`.
- Respect `.page-shell` gutters (`globals.css`, `.cursor/rules/page-gutters.mdc`). No second horizontal padding layer.
- Other premium hubs must stay visually unchanged unless explicitly opted in.
- **Retire the dark `pulse` hub skin on the feel-good branch** — keep `pulse` layout id for L2/chapter compat only where needed; hub SSR uses feel-good markers.

---

## 1. Why redesign now

Electronics already has premium plumbing (`pulse` layout, BFF rails, ES signature `q=television`, 22 SVG assets, smokes) **plus** the CX3+ generic home-feel stack (pill quick-jump, mosaic, rails, spotlight, generic story band). After ten feel-good v2 hubs shipped, electronics still reads **off-brand and stuck between two visual stories**:

| Issue | Today (`pulse` premium + home-feel) | Target (feel-good v2) |
|-------|--------------------------------------|------------------------|
| Visual family | Near-black navy hero, cyan neon CTAs, monospace `[ eyebrow ]`, dark module mosaic | Home-aligned: `#eaeded` canvas, white card shells, **`--brand-accent` teal CTAs**; sky `#0284c7` / cyan glow **inside SVG art and secondary signal pills only** |
| Hero | `PulseHero` — dark circuit board full-bleed, technical theatre | **Connected desk panorama** — one wide bright desk flat-lay SVG (phone, buds, watch, screen edge), copy **bottom-left** with readable gradient veil (home hero density) |
| First chapter beat | Pill quick-jump **and** 4-col **“Module 01–10”** dark module mosaic | **Signal spotlight duo** (2 device-bezel cards) + **browse-signal strip** — **no mosaic block** |
| Navigation language | “Module 01–10”, monospace brackets, cyan corner brackets on dark tiles | Minimal wayfinding: **“Browse the lineup”** link; chapter names only on tiles — **no module numbers** |
| Middle sections | Generic rails eyebrow + legacy spotlight + dark gridline “Screen edit” shelf | Ordered like home: **Fresh from the signal** rails → **screen moments editorial pair** → **Living-room screen edit** signature carousel |
| Footer trust | Generic `DepartmentHubStoryBand` (“Why shop … on Eythal”) | Electronics-specific **Power up with confidence** band (genuine specs, warranty clarity, easy returns, live picks) |
| Motion | Dark card glow pulses + module stagger theatre | Match home: gentle lift, `prefers-reduced-motion` guards everywhere |

**Goal:** Same emotional quality as home — *pleasant, warm, shoppable* — while keeping electronics identity (connected, sharp signal, everyday carry, screen-ready) through copy and SVG art, not through a numbered module catalogue or midnight circuit theatre.

**Lessons from shipped feel-good hubs (apply from day one):**
- Do **not** ship a large mosaic section — users bounce off dense numbered grids (“Module 01–10”, “Offering 01–10”, “Unit 01–10”, “Lane 01–10”).
- Do **not** clone beds/living **vertical 2-side hero grid + circular icon strip**.
- Do **not** clone kitchen **gather-table panorama + 3-up spotlight row + squircle plate strip**.
- Do **not** clone lighting **switch-on panorama + wide cinematic beam duo + lantern-arch strip**.
- Do **not** clone decor **style-shelf panorama + portrait mat-frame duo + picture-frame strip**.
- Do **not** clone sports **track panorama + shield-badge duo + lane-capsule strip**.
- Do **not** clone appliances **utility panorama + spec-sheet duo + spec-chip strip**.
- Do **not** clone spiritual **altar panorama + lotus-thali duo + toran-seal strip**.
- Do **not** clone furniture **amber editorial split + numbered mosaic tiles**.
- Do **not** clone kids **coral storybook bento + in-hero chapter tabs**.
- Use a **small text link** above the chapter strip (not a full section header card).
- Icon strip must **fill the white shell** on desktop (`justify-content: space-between`, top padding so SVG motifs are not clipped).
- Resolve **midnight circuit vs happy retail drift** in one art direction: **bright connected-desk enterprise** (bright page, sky-cyan energy in art only).

---

## 2. Differentiation — do not repeat other hubs

Electronics feel-good v2 must **not** reuse these shipped patterns:

| Hub | Pattern to avoid | Electronics instead |
|-----|------------------|---------------------|
| **Furniture** | Amber editorial split hero, numbered mosaic tiles, pill quick-jump as primary nav | No mosaic; no amber editorial panel |
| **Kids** | Coral storybook mosaic, in-hero chapter tabs, 5-col snap grid | No playful chapter badges; no bento mosaic |
| **Beds** | Serene sky **vertical** hero grid, **circular** quick-rest strip, Rest assured band | **Horizontal connected-desk panorama** + **device-bezel duo**; **signal-node** icon tiles; Power up with confidence band |
| **Living** | Spa teal **vertical** hero grid, **circular** layer strip, Layer with confidence | Sky wash in art only; **signal-node** tiles (not circles) |
| **Kitchen** | Gather table banner + **3-course spotlight row**, **squircle plate** strip, Gather with confidence | **Two** device-bezel cards (not three); **signal-node** tiles (not plates) |
| **Lighting** | Switch-on panorama + **2 wide cinematic beam cards**, **lantern-arch** strip, Light with confidence | Desk panorama + **compact device-bezel duo** (portrait screen frame with inner glow ring — not wide beams); **signal-node** tiles (not lantern arches) |
| **Decor** | Style shelf panorama + **2 portrait mat-frame cards**, **picture-frame** strip, Style with confidence | Desk panorama + **device-bezel duo** (screen bezel chrome — not mat frames); **signal-node** tiles (not picture frames) |
| **Sports** | Track panorama + **shield-badge duo**, **lane-capsule** strip, Move with confidence | Desk panorama + **device-bezel duo** (not shield badges); **signal-node** tiles (not lane capsules) |
| **Appliances** | Utility panorama + **spec-sheet duo** (energy stripe), **spec-chip** strip, Run with confidence | Desk panorama + **device-bezel duo** (not spec sheets); **signal-node** tiles (not spec chips) |
| **Spiritual** | Altar panorama + **lotus-thali duo**, **toran-seal** strip, Devote with confidence | Desk panorama + **device-bezel duo** (not lotus-thali); **signal-node** tiles (not toran seals) |

**Also retire (current pulse — do not carry forward verbatim on feel-good hub):**
- Near-black navy full-bleed **circuit board** hero with monospace `[ eyebrow ]` brackets
- 4-col **module-grid** mosaic with **“Module 01–10”** labels and cyan corner brackets
- Dark gridline **signature shelf** masthead (`department-signature-rail--pulse` navy wash + cyan uppercase pill)
- Cyan-on-navy rectangular hero CTAs (replace with brand-accent pills on feel-good branch)

**Electronics-only identity keywords:** connected, signal-sharp, screen-ready, pocket tech, everyday carry, plug-and-play, movie night, desk setup — never “ritual”, “layer”, “gather”, “utility workhorse”, “game day”, “styling corner”, “rest”, **“Module 01–10”** numbering, or midnight circuit theatre.

**Unique geometry summary (electronics-only):**

| Element | Geometry |
|---------|----------|
| Hero | Full-width **bright connected-desk flat-lay** panorama (phone, buds, watch, screen edge on light sky desk), **bottom-left** copy block |
| First beat | **2 device-bezel spotlight cards** (portrait rounded-rect with **thin inner glow ring** — like a lit screen frame; not spec-sheet stripe, not lotus-thali, not shield, not mat frame, not 3-up row) |
| Wayfinding | **Signal-node** tiles (rounded-square with **corner LED dot** + collection glyph), horizontal carousel |
| Signature | **Living-room screen edit** pill on white card shell (drop dark gridline shelf chrome) |
| Trust close | **Power up with confidence** 4-up frosted grid |

**Why device-bezel ≠ other duos:** appliances uses **left energy-rating stripe** on landscape spec sheets; decor uses **portrait mat corners**; spiritual uses **octagonal lotus-thali + petal ring**; sports uses **shield crest**; lighting uses **wide cinematic beams**. Electronics uses a **portrait screen bezel frame with inner sky glow ring** — unique to connected devices.

**Why signal-node ≠ other strips:** not circular (beds/living), not squircle plate (kitchen), not lantern arch (lighting), not picture frame (decor), not lane capsule (sports), not spec chip (appliances), not toran seal (spiritual).

---

## 3. Target page architecture (top → bottom)

Proposed section stack for `DepartmentHubView` when `l1Code === 'electronics'` and `feelGoodHub === true`:

```
┌─────────────────────────────────────────────────────────────┐
│ Breadcrumbs (Shop By Categories / Electronics)              │
├─────────────────────────────────────────────────────────────┤
│ A. CONNECTED DESK PANORAMA HERO (PulseHero v2 — home banner)│
│    [ Full-width bright desk flat-lay SVG — phone, buds,   │
│      watch, monitor edge on sky-white surface ]             │
│    Copy bottom-left: eyebrow · tagline · H1 · subtitle     │
│    Primary CTA (brand pill) + secondary “All departments”   │
├─────────────────────────────────────────────────────────────┤
│ B. SIGNAL SPOTLIGHT DUO (home CategorySpotlightPair rhythm, 2-up)│
│    Movie night setup · Pocket everyday                      │
│    SVG: hero-spot-movie-night.svg · hero-spot-pocket-everyday.svg│
│    Device-bezel cards · “Signal pick” pill · chapter links  │
├─────────────────────────────────────────────────────────────┤
│ C. BROWSE-SIGNAL STRIP (home DepartmentStrip variant)       │
│    Small link: "Browse the lineup" → #electronics-signal-lineup│
│    White card + ScrollCarousel of 10 **signal-node** icons  │
│    SVG: collections/{slug}-icon.svg                         │
├─────────────────────────────────────────────────────────────┤
│ D. FRESH FROM THE SIGNAL (BFF product rails)                │
│    Home NewArrivalsRow pattern — white rail cards           │
│    Data: experiencePage.rails[] (unchanged contract)        │
├─────────────────────────────────────────────────────────────┤
│ E. SCREEN MOMENTS EDITORIAL PAIR (spotlight v2)             │
│    Two lifestyle banners — e.g. home-theatre + monitors      │
│    Full-bleed collection *-hero.svg + readable overlay      │
├─────────────────────────────────────────────────────────────┤
│ F. SIGNATURE LIVING-ROOM SCREEN EDIT RAIL                   │
│    Home-style header + ScrollCarousel of ProductCards       │
│    ES q=television (unchanged merchandising lock)           │
│    Pill copy: **Living-room screen edit** (feel-good; drop dark pulse shelf)│
├─────────────────────────────────────────────────────────────┤
│ G. POWER UP WITH CONFIDENCE BAND (replace generic story band)│
│    4-up frosted grid: genuine specs, warranty clarity,      │
│    easy returns, live electronics catalogue                 │
│    Copy from electronicsPremiumLock (ELECTRONICS_POWER_UP_PROMISES)│
└─────────────────────────────────────────────────────────────┘
```

**Remove / defer on feel-good electronics:**
- Standalone `DepartmentHubQuickJump` pill rail (replaced by C).
- `SubsectionMosaic` module-grid (`department-collection-mosaic__module-grid`) — removed.
- Generic `DepartmentHubStoryBand` (replaced by G).
- Legacy `PulseHero` midnight circuit board + monospace bracket eyebrow.
- Mosaic lead card (“System modules” H2 block with module rules).
- **Module 01–10** postcard labels (`department-postcard__module-label`).
- Dark gridline signature shelf chrome (`department-signature-rail--pulse` navy wash).

**Locked section stack (for shell focus order + smokes):**

```ts
export const ELECTRONICS_HUB_SECTION_STACK = [
  'connected-desk-hero',
  'signal-spotlight-duo',
  'browse-signal-strip',
  'fresh-from-signal-rails',
  'screen-moments-editorial-pair',
  'signature-screen-edit-rail',
  'power-up-confidence-band',
] as const;
```

**Why this stack is unique:** the only hub with **connected-desk panorama + device-bezel duo + signal-node strip** — bright tech retail without dark circuit chrome or numbered module grids.

---

## 4. Home page alignment matrix

Use home as the **pattern library**, not a pixel clone.

| Home pattern | Home reference | Electronics hub adoption |
|--------------|----------------|--------------------------|
| Page canvas | `--background` / `#eaeded` | Shell background matches home; section interiors = white cards |
| Gutter + max width | `.page-shell` via `SiteChrome` | Keep hub `max-w-[1600px]`; no second horizontal padding |
| Section header | Eyebrow (accent) → H2 → muted subtitle → optional “See all” | Reuse anatomy on rails, signature, confidence band |
| Primary CTA | `rounded-full bg-[var(--brand-accent)]` pill | Replace cyan-on-navy rectangular CTA with shared brand accent |
| Secondary CTA | White pill, slate border | “All departments” |
| White card shell | `rounded-sm bg-white shadow-sm ring-1 ring-black/5` | Wrap signal strip, rails, signature rail |
| Horizontal rails | `ScrollCarousel` + fixed-width `ProductCard` | Product rails + signature rail |
| Editorial pair | `CategorySpotlightPair` lifestyle banners | Screen moments pair with collection hero SVG |
| Value band | `EythalStoryBand` / `SavingsBand` frosted panel | Power up with confidence — 4 electronics promises |
| Department wayfinding | `DepartmentStrip` circular icons | **`ElectronicsBrowseSignalStrip`** — signal-node icons + compact link |
| Imagery | SVG/PNG from data paths | Static SVG from `departmentAssets`; **no baked text in SVG** |

---

## 5. Lock file extensions (`electronics/electronicsPremiumLock.ts`)

Extend (do not fork) the existing lock:

```ts
export const ELECTRONICS_HOME_ALIGNMENT = {
  hubVersion: 'feel-good-v2' as const,
  pageCanvas: '#eaeded',
  primaryCtaToken: 'var(--brand-accent)',
  primaryCtaDarkToken: 'var(--brand-accent-dark)',
  linkToken: 'var(--brand-link)',
  cardShellClass: 'rounded-sm bg-white shadow-sm ring-1 ring-black/5',
  sectionEyebrowToken: 'var(--brand-accent)',
  /** Secondary tech highlight for signal rings and desk washes — not primary CTA. */
  signalAccent: '#0284c7',
  signalAccentSoft: '#e0f2fe',
  deskWash: '#f8fafc',
} as const;

export const ELECTRONICS_SIGNAL_SPOTLIGHT_DUO = [
  {
    slug: 'movie-night',
    title: 'Movie night setup',
    blurb: 'Televisions and sound that turn the living room into cinema night.',
    hrefSlug: 'televisions',
    artAsset: 'hero-spot-movie-night.svg',
    pillLabel: 'Signal pick',
  },
  {
    slug: 'pocket-everyday',
    title: 'Pocket everyday',
    blurb: 'Phones, buds, and wearables that stay sharp from morning to night.',
    hrefSlug: 'mobile-phones',
    artAsset: 'hero-spot-pocket-everyday.svg',
    pillLabel: 'Signal pick',
  },
] as const;

export const ELECTRONICS_POWER_UP_PROMISES = [
  { glyph: '📶', title: 'Genuine specs upfront', body: 'Screen size, connectivity, and compatibility called out before you add to cart.' },
  { glyph: '🛡', title: 'Warranty clarity', body: 'Brand and coverage notes where the catalogue supplies them — no guesswork at checkout.' },
  { glyph: '↩', title: 'Easy returns on every order', body: 'Changed your mind on a model or fit? Returns stay simple before the next upgrade.' },
  { glyph: '✓', title: 'Live picks from the catalogue', body: 'Rails and signature shelves pull from the same live electronics inventory as search.' },
] as const;

export const ELECTRONICS_POWER_UP_CONFIDENCE_BAND = {
  eyebrow: 'Power up with confidence',
  title: 'Every device deserves a clear answer',
  blurb: 'The same feel-good standards you expect on home — applied to every signal shelf.',
} as const;

export const ELECTRONICS_FRESH_SIGNAL_RAILS = {
  eyebrow: 'Fresh from the signal',
  seeAllLabel: 'See all picks',
  secondaryEyebrow: 'More screen-ready shelves',
} as const;

export const ELECTRONICS_SACRED_SCREEN_MOMENTS_EDITORIAL_PAIR = [
  { slug: 'home-theatre', tone: 'cinema' as const },
  { slug: 'monitors', tone: 'desk' as const },
] as const;

// In ELECTRONICS_PREMIUM_DESIGN:
feelGoodHub: true,
feelGoodHubVersion: ELECTRONICS_HOME_ALIGNMENT.hubVersion,
skipHubMosaic: true,
replaceGenericStoryBand: true,
browseSignalLinkLabel: 'Browse the lineup',
browseSignalStripAnchor: 'electronics-signal-lineup',
browseSignalIconShape: 'signal-node', // documentation — unique geometry
```

**Merchandising locks (unchanged):**
- Signature rail: ES `q=television` — `ELECTRONICS_SIGNATURE_RAIL_LOCK`
- Rails: BFF `experiencePage.rails[]` — no L1 bleed
- Editorial pair slugs: `home-theatre`, `monitors` (adjust if BFF art/copy prefers `cameras` + `wearables`)

---

## 6. Component map

| Section | New / extended component | Shared hub module |
|---------|--------------------------|-------------------|
| A | `ConnectedDeskPanoramaFeelGoodHero` in `PulseHero.tsx` | `DepartmentHero` + `department-hub-hero--pulse-feel-good` |
| B | `ElectronicsSignalSpotlightDuo.tsx` | New — device-bezel 2-up cards |
| C | `ElectronicsBrowseSignalStrip.tsx` | New — signal-node icon carousel |
| D | — | `DepartmentHubProductRails` (`feelGoodElectronics`, `ELECTRONICS_FRESH_SIGNAL_RAILS`) |
| E | — | `DepartmentHubSpotlightPair` (`ELECTRONICS_SCREEN_MOMENTS_EDITORIAL_PAIR`) |
| F | — | `DepartmentSignatureRail` (carousel, `department-signature-rail--pulse-feel-good`) |
| G | `ElectronicsPowerUpConfidenceBand.tsx` | Replaces `DepartmentHubStoryBand` when `feelGoodElectronics` |

**Shell / wiring:**
- `DepartmentExperienceShell.tsx`: `data-electronics-feel-good-hub="feel-good-v2"`, `data-electronics-feel-good-focus-stack`, `data-electronics-feel-good-mosaic-skip="1"`, `data-department-premium-a11y="electronics"`
- `DepartmentHubView.tsx`: skip quick-jump + mosaic when `feelGoodElectronics`; ordered section render matching stack

**SSR section markers (for smokes + catalog):**

| Section id | DOM marker |
|------------|------------|
| `connected-desk-hero` | `data-electronics-feel-good-section="connected-desk-hero"`, `data-electronics-connected-desk-hero` |
| `signal-spotlight-duo` | `data-electronics-signal-spotlight-duo` |
| `browse-signal-strip` | `data-electronics-browse-signal-strip`, `id="electronics-signal-lineup"` |
| `fresh-from-signal-rails` | `data-electronics-feel-good-rails` |
| `screen-moments-editorial-pair` | `data-electronics-feel-good-spotlight` |
| `signature-screen-edit-rail` | `data-electronics-feel-good-signature-rail` |
| `power-up-confidence-band` | `data-electronics-feel-good-power-up-confidence` |

---

## 7. SVG art plan (~34 files)

| Asset | Count | Notes |
|-------|-------|-------|
| `hero-bg.svg` | 1 | Bright connected-desk panorama — sky-white desk, phone, buds, watch, monitor edge; marker `electronics-feel-good-art-v2` |
| `hero-spot-movie-night.svg` | 1 | Device-bezel card frame + TV/soundbar vignette |
| `hero-spot-pocket-everyday.svg` | 1 | Device-bezel card frame + phone/buds vignette |
| `tile-bg.svg` | 1 | Soft sky tile fallback; marker `electronics-feel-good-tile-v2` |
| `collections/{slug}-hero.svg` | 10 | Bright chapter heroes — no baked text |
| `collections/{slug}-bg.svg` | 10 | Soft sky/slate tile backgrounds |
| `collections/{slug}-icon.svg` | 10 | **Signal-node** strip icons; marker `electronics-feel-good-icon-v2` |

**Target file count:** ~34 SVGs (same envelope as appliances/spiritual feel-good v2).

**Generator:** extend `scripts/generate-electronics-premium-art.mjs` with feel-good v2 pass + dedicated `scripts/validate-electronics-feel-good-art.mjs`.

**Markers:**
- Legacy (rollout compat): `electronics-premium-pulse`
- Feel-good: `electronics-feel-good-art-v2`, `electronics-feel-good-tile-v2`, `electronics-feel-good-icon-v2`
- **No baked `<text>`** in SVG (aria-label on root `<svg>` only)

**Art principles:**
- Sky `#0284c7`, ice `#f0f9ff`, slate `#334155`, soft cyan `#67e8f9` — **bright desk calm**, not `#060b1a` navy boards
- Circuit traces may appear **inside** small vignettes/icons as subtle line art — never as full-page dark chrome
- Signal-node icons: rounded-square tile + **corner LED dot** (single cyan pixel) — unique vs all other hub icon shapes
- Device-bezel duo frames: portrait rounded-rect + inner glow ring (screen-ready metaphor)

**Palette lock vs Home Appliances:** appliances steel blue is `#1d4ed8` on white utility shelves; electronics sky is `#0284c7` on bright desk washes — keep distinct in art even though both use `#eaeded` page shell.

---

## 8. Implementation phases

### Phase 0 — Lock + validator (0.5 day) ✅
- [x] Extend `electronics/electronicsPremiumLock.ts`: `ELECTRONICS_HUB_SECTION_STACK`, `ELECTRONICS_HOME_ALIGNMENT`, `feelGoodHub`, `skipHubMosaic`, duo/strip/rail/confidence locks
- [x] Add `scripts/validate-electronics-feel-good-phase0.mjs` + `pnpm catx:electronics:feel-good:p0:validate`
- [x] Extend `smoke-electronics-premium-experience.sh` with Phase 0 feel-good lock gate

### Phase 1 — Connected desk panorama hero + shell (0.5 day)
- [x] `PulseHero.tsx` → `ConnectedDeskPanoramaFeelGoodHero` with `data-electronics-feel-good-section="connected-desk-hero"`
- [x] `DepartmentHero.tsx` → `electronicsFeelGoodHubEnabled` + `department-hub-hero--pulse-feel-good`
- [x] CSS: `#eaeded` shell, panorama veil, brand-accent CTA, `aspect-ratio: 4/3`, `overflow-x: clip`
- [x] Art: regenerate `hero-bg.svg` with `electronics-feel-good-art-v2`
- [x] `DepartmentExperienceShell.tsx`: `data-electronics-feel-good-hub`, focus stack
- [x] `DepartmentHubView.tsx`: skip pill quick-jump + mosaic when `feelGoodElectronics`

### Phase 2 — Signal spotlight duo + browse-signal strip (0.5 day)
- [x] `ElectronicsSignalSpotlightDuo.tsx`, `ElectronicsBrowseSignalStrip.tsx`
- [x] Wire in `DepartmentHubView.tsx`
- [x] Art: `hero-spot-*.svg`, 10× `collections/{slug}-icon.svg`
- [x] Phase 2 CSS (device-bezel duo + signal-node strip)

### Phase 3 — Mosaic skip hardening (0.25 day)
- [x] Guard `SubsectionMosaic` with `!feelGoodElectronics`
- [x] `data-electronics-feel-good-mosaic-skip="1"` on shell
- [x] Validator + smokes assert no mosaic, no “System modules” grid, no `__module-grid`, no module labels

### Phase 4 — Rails, editorial pair, signature carousel (0.5 day) ✅
- [x] `DepartmentHubProductRails`: `feelGoodElectronics`, `ELECTRONICS_FRESH_SIGNAL_RAILS`
- [x] `DepartmentHubSpotlightPair`: `ELECTRONICS_SCREEN_MOMENTS_EDITORIAL_PAIR`
- [x] `DepartmentSignatureRail`: carousel, `department-signature-rail--pulse-feel-good` (suppress legacy `__pulse-pill` / dark shelf)
- [x] Phase 4 CSS + `feelGoodElectronics={feelGoodElectronics}` in hub view

### Phase 5 — Power up with confidence band + copy sync (0.5 day) ✅
- [x] `ElectronicsPowerUpConfidenceBand.tsx` replaces `DepartmentHubStoryBand` on feel-good electronics hub
- [x] `electronics-premium-content-lock.ts`: synced promises/band copy, `ELECTRONICS_FEEL_GOOD_PHASE5_MARKER`
- [x] `validate-department-premium-phase3.ts`: electronics Phase 5 marker check

### Phase 6 — SVG art sweep (0.5 day) ✅
- [x] Full feel-good v2 generator pass (~34 files)
- [x] `electronics-feel-good-art-v2` / tile / icon markers; no baked text; no orphans
- [x] `pnpm catx:electronics:art:validate` → dedicated feel-good validator

### Phase 7 — QA, a11y, deploy (0.5 day) ✅
- [x] Extend `smoke-electronics-premium-experience.sh` — focus stack order + a11y checks
- [x] Update `smoke-categories-experience.sh` electronics branch
- [x] `prefers-reduced-motion` + focus-visible on all interactive elements
- [x] Keyboard focus order: hero → duo → strip → rails → editorial → signature → confidence band
- [x] `./scripts/buyer-stack-rebuild-apps.sh`

### Phase 8 — Catalog sync & program sign-off (0.25 day) ✅
- [x] Update `CATEGORIES-EXPERIENCE-CATALOG.md` — feel-good v2 hub stack, SSR markers, art paths (~34 SVGs)
- [x] Mark enterprise quantitative success criteria (smokes, CLS, a11y, gutters)
- [x] Extend `validate-electronics-feel-good-phase0.mjs` + smokes with Phase 8 catalog needles
- [x] Full validator chain gate: `pnpm catx:electronics:feel-good:p0:validate` + `pnpm catx:electronics:art:validate`

**Phase 8 complete — program signed off** (2026-07-24): catalog synced, validator chain green, smokes pass.

**Deploy:** `./scripts/buyer-stack-rebuild-apps.sh` then `./scripts/smoke-electronics-premium-experience.sh` + `./scripts/smoke-categories-experience.sh`

**Estimated effort:** ~4.5 days focused UI + art + smokes.

---

## 9. Success criteria

### Feel (qualitative)
- [ ] Page feels as “happy and delivering” as home within 5 seconds of landing
- [ ] Clear path: hero CTA → signal pick card → signal-node icon → products
- [ ] No section reads empty, grey, or corporate
- [ ] Electronics identity = connected / screen-ready / pocket tech / sharp signal — not beds sleep, living spa, kitchen gather, lighting glow, decor styling, sports motion, appliances utility, or spiritual ritual calm

### Enterprise (quantitative)
- [x] All smokes pass: `./scripts/smoke-electronics-premium-experience.sh`, `./scripts/smoke-categories-experience.sh`
- [x] Lighthouse: no layout shift from SVG heroes (`aspect-ratio` on hero main panel)
- [x] a11y: focus visible on all interactive elements; reduced motion respected
- [x] Gutter rule: no horizontal overflow at 320px / 768px / 1280px

### Visual QA checklist (post Phase 7)
1. Hero: full-width connected-desk panorama balanced on desktop; readable stacked copy on mobile (bottom-left)
2. Signal duo: 2 equal device-bezel cards; inner glow ring + SVG motifs not clipped
3. Browse-signal strip: compact link only; 10 signal-node icons fill shell on desktop
4. **No mosaic** on hub
5. Rails: products show price/rating when BFF supplies them
6. Signature: “Living-room screen edit” loads ≥5 cards
7. Power up with confidence: 4 promises, electronics-specific copy

---

## 10. Out of scope (this pass)

- L2 chapter page redesign (`/categories/electronics/{slug}`) — follow-up plan
- L3 PLP layout changes
- New sponsor/ad slots
- BFF schema version bump
- Reusing any other hub’s hero/strip/duo geometry verbatim (see §2)
- Restoring midnight navy pulse hero, Module 01–10 mosaic, or dark gridline signature shelf on feel-good branch
- Moving fans from Home Appliances — fans stay under Cooling & Air Treatment per catalog

---

## 11. Phase dependency graph

```mermaid
flowchart TD
  P0[Phase 0 Lock] --> P1[Phase 1 Hero + shell]
  P1 --> P2[Phase 2 Signal duo + strip]
  P2 --> P3[Phase 3 Mosaic skip]
  P3 --> P4[Phase 4 Rails + editorial + signature]
  P4 --> P5[Phase 5 Confidence band + mock]
  P5 --> P6[Phase 6 SVG art sweep]
  P6 --> P7[Phase 7 QA + deploy]
  P7 --> P8[Phase 8 Catalog sign-off]
```

**First PR (smallest shippable win):** Phase 0 + Phase 1 — home-aligned shell and connected desk panorama hero. Delivers the biggest feel-good jump with lowest risk (retires dark circuit theatre immediately).

---

## 12. Quick reference — today vs target

| | Today (`/categories/electronics`) | Target (feel-good v2) |
|---|--------------------------------|------------------------|
| Canvas | White stack / dark pulse theatre | Home `#eaeded` shell |
| Hero | `PulseHero` navy circuit board + monospace brackets | Connected desk panorama, bottom-left copy |
| Chapters | Pills + **Module 01–10** dark module mosaic | Browse-signal signal-node strip only |
| Rails | Generic “Fresh from the catalogue” | Fresh from the signal (locked copy) |
| Spotlight | Legacy index 2–3 banners | Lock-driven home-theatre + monitors chapters |
| Signature | Dark gridline “Screen edit” shelf | White-card **Living-room screen edit** carousel |
| Trust | Generic Eythal story band | Power up with confidence (4 electronics promises) |
| Art | 22 SVGs, no icon pack, navy circuit palette | ~34 SVGs incl. hero spots + `{slug}-icon.svg` ×10 |

---

## 13. Key files (implementation index)

| Area | Path |
|------|------|
| Lock | `buyer-web-app-ui-v1/src/features/catalogue/department-experience/electronics/electronicsPremiumLock.ts` |
| Hero | `hub-hero-variants/PulseHero.tsx`, `DepartmentHero.tsx` |
| New sections | `ElectronicsSignalSpotlightDuo.tsx`, `ElectronicsBrowseSignalStrip.tsx`, `ElectronicsPowerUpConfidenceBand.tsx` |
| Hub wiring | `DepartmentHubView.tsx`, `DepartmentExperienceShell.tsx`, `DepartmentHubProductRails.tsx`, `DepartmentHubSpotlightPair.tsx`, `DepartmentSignatureRail.tsx` |
| CSS | `department-experience-tokens.css` (`[data-electronics-feel-good-hub='feel-good-v2']` block) |
| Art | `scripts/generate-electronics-premium-art.mjs`, `public/assets/categories-experience/electronics/**` |
| Mock copy | `buyer-web-app-api-local-mock/scripts/electronics-premium-content-lock.ts` (create/extend) |
| Validate / smoke | `validate-electronics-feel-good-phase0.mjs`, `validate-electronics-feel-good-art.mjs`, `smoke-electronics-premium-experience.sh`, `smoke-categories-experience.sh` |
| Catalog | `CATEGORIES-EXPERIENCE-CATALOG.md` |

---

## 14. npm scripts (to add)

```json
"catx:electronics:feel-good:p0:validate": "node scripts/validate-electronics-feel-good-phase0.mjs",
"catx:electronics:art:validate": "node scripts/validate-electronics-feel-good-art.mjs"
```

(Replace legacy `DEPT=electronics node scripts/validate-department-premium-art.mjs` on the feel-good art validator in Phase 6.)
