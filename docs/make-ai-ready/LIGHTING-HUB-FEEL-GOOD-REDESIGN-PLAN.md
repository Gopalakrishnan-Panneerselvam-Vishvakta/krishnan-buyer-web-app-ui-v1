# Lighting hub — feel-good enterprise redesign plan

**Page:** `http://localhost:3000/categories/lighting`  
**Status:** Phase 7 complete — feel-good v2 shipped  
**North star:** A bright, happy **“switch on the mood”** department that feels as polished and delivering as the home page — warm enterprise retail with twilight glow in the art, not a dark dimmer theatre, cold fluorescent lab, or numbered scene catalogue.

**Reference patterns:**
- Home page composition — `FURNITURE-HUB-HOMEPAGE-FEEL-REDESIGN-PLAN.md` (section rhythm, rails, spotlight, trust)
- Feel-good v2 playbook (shipped) — `BEDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `LIVING-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `KITCHEN-HUB-FEEL-GOOD-REDESIGN-PLAN.md` (lock file, section stack, mosaic skip, smokes)
- Lighting premium baseline — `DEPARTMENT-PREMIUM-ROLLOUT-PLAN.md` CX8 (`glow` layout, `lighting-premium-glow` art marker)

**Constraints (unchanged):**
- UI → BFF → mock/API → Mongo + Elasticsearch. No hard-coded product arrays in components.
- All category/collection **mock imagery = SVG** under `public/assets/categories-experience/lighting/`.
- Respect `.page-shell` gutters (`globals.css`, `.cursor/rules/page-gutters.mdc`). No second horizontal padding layer.
- Other premium hubs (furniture, kids, beds, living, kitchen, etc.) must stay visually unchanged unless explicitly opted in.

---

## 1. Why redesign now

Lighting already has premium plumbing (`glow` layout, BFF rails, ES signature `q=lamp`, smokes) **plus** the CX3+ home-feel stack (pill quick-jump, mosaic, rails, spotlight, generic story band). After beds, living, and kitchen feel-good v2 shipped, lighting still reads **off-brand and stuck between two visual stories**:

| Issue | Today (`glow` premium + home-feel) | Target (feel-good v2) |
|-------|--------------------------------------|------------------------|
| Visual family | Split identity: lock/docs say **dark charcoal golden hour**; CSS/art drifted to **ice-white fluorescent** with sky-blue CTAs | Home-aligned: `#eaeded` canvas, white card shells, **`--brand-accent` teal CTAs**; twilight amber glow **inside SVG art only** |
| Hero | Right-aligned copy over full-bleed art (`GlowHero`) — bespoke side stack, not home delivering rhythm | **Switch-on panorama** — one wide twilight room banner, copy **bottom-left** with readable gradient veil (home hero density, not right-rail theatre) |
| First chapter beat | Pill quick-jump **and** 3-col **“Scene 01–10”** dimmer mosaic | **Ambient beam duo** (2 wide mood beams) + **choose-your-glow icon strip** — **no mosaic block** |
| Navigation language | “Scene 01–10”, dimmer-card hover theatre | Minimal wayfinding: **“Choose your glow”** link; chapter names only on tiles — **no scene numbers** |
| Middle sections | Generic rails eyebrow + spotlight + candlelit “Golden hour” signature chrome | Ordered like home: **First light picks** rails → **ambient editorial pair** → **Glow edit** signature carousel |
| Footer trust | Generic `DepartmentHubStoryBand` (“Why shop … on Eythal”) | Lighting-specific **Light with confidence** band (bulb fit, fragile glass, wattage clarity, easy returns) |
| Motion | Glow CSS + mosaic brighten-on-hover | Match home: gentle lift, `prefers-reduced-motion` guards everywhere |

**Goal:** Same emotional quality as home — *pleasant, warm, shoppable* — while keeping lighting identity (mood, glow, ambient scenes) through copy and SVG art, not through a separate dark “dimmer board” or cold fluorescent design language.

**Lessons from beds + living + kitchen feel-good (apply from day one):**
- Do **not** ship a large mosaic section — users bounce off dense numbered grids (“Scene 01–10”).
- Do **not** clone beds/living **vertical 2-side hero grid + circular icon strip**.
- Do **not** clone kitchen **3-up spotlight trio + squircle plate strip**.
- Use a **small text link** above the chapter strip (not a full section header card).
- Icon strip must **fill the white shell** on desktop (`justify-content: space-between`, top padding so SVG motifs are not clipped).
- Resolve the **fluorescent vs golden-hour drift** in one art direction: **twilight enterprise** (bright page, warm pools in art).

---

## 2. Differentiation — do not repeat other hubs

Lighting feel-good v2 must **not** reuse these shipped patterns:

| Hub | Pattern to avoid | Lighting instead |
|-----|------------------|------------------|
| **Furniture** | Amber editorial split hero, numbered mosaic tiles, pill quick-jump as primary nav | No mosaic; no editorial emoji panel; amber is **secondary glow wash only** |
| **Kids** | Coral storybook mosaic, in-hero chapter tabs, 5-col snap grid | No playful chapter badges; no bento mosaic |
| **Beds** | Serene sky **vertical** hero grid (1 large + 2 stacked side tiles), **circular** quick-rest strip, Rest assured band | **Horizontal panorama hero** + **2-up ambient beam duo**; **lantern-arch portrait** icon frames; Light with confidence band |
| **Living** | Spa teal **vertical** hero grid, **circular** layer strip, Layer with confidence, ES `q=bath` | Twilight room art; **tall arch-tile** strip; Glow edit + ES `q=lamp` unchanged |
| **Kitchen** | Gather table banner + **3-course spotlight row**, **squircle plate** strip, Gather with confidence | **Two** wide mood beams (not three cards); **lantern-arch** tiles (not plates); Light with confidence band |

**Lighting-only identity keywords:** glow, mood, ambient, switch, illuminate, scene — never “ritual”, “layer”, “gather”, “rest”, “spa”, “course”, or **“Scene 01–10”** numbering.

**Unique geometry summary (lighting-only):**

| Element | Geometry |
|---------|----------|
| Hero | Full-width panorama, **bottom-left** copy block |
| First beat | **2** wide horizontal “beam” cards (not 3 spotlight cards) |
| Wayfinding | **Lantern-arch portrait** tiles (~3:4), horizontal carousel |
| Trust close | **Light with confidence** 4-up frosted grid |

---

## 3. Target page architecture (top → bottom)

Proposed section stack for `DepartmentHubView` when `l1Code === 'lighting'` and `feelGoodHub === true`:

```
┌─────────────────────────────────────────────────────────────┐
│ Breadcrumbs (Shop By Categories / Lighting)                 │
├─────────────────────────────────────────────────────────────┤
│ A. SWITCH-ON PANORAMA HERO (GlowHero v2 — home banner)     │
│    [ Full-width twilight room SVG — warm pools, soft edges ]│
│    Copy bottom-left: eyebrow · tagline · H1 · subtitle     │
│    Primary CTA (brand pill) + secondary “All departments”   │
├─────────────────────────────────────────────────────────────┤
│ B. AMBIENT BEAM DUO (home CategorySpotlightPair rhythm, 2-up)│
│    Fill the room · Focus the corner                         │
│    SVG: hero-spot-fill-the-room.svg · hero-spot-focus-the-corner.svg│
│    Short blurb · “Mood pick” pill · links to chapter pairs  │
├─────────────────────────────────────────────────────────────┤
│ C. CHOOSE YOUR GLOW STRIP (home DepartmentStrip variant)    │
│    Small link: "Choose your glow" → #lighting-choose-glow   │
│    White card + ScrollCarousel of 10 **lantern-arch** icons │
│    SVG: collections/{slug}-icon.svg                         │
├─────────────────────────────────────────────────────────────┤
│ D. FIRST LIGHT PICKS (BFF product rails)                    │
│    Home NewArrivalsRow pattern — white rail cards           │
│    Data: experiencePage.rails[] (unchanged contract)        │
├─────────────────────────────────────────────────────────────┤
│ E. AMBIENT EDITORIAL PAIR (spotlight v2)                    │
│    Two lifestyle banners — e.g. table-lamps + decorative-lighting│
│    Full-bleed collection *-hero.svg + readable overlay      │
├─────────────────────────────────────────────────────────────┤
│ F. SIGNATURE GLOW RAIL                                      │
│    Home-style header + ScrollCarousel of ProductCards         │
│    ES q=lamp (unchanged merchandising lock)                   │
│    Pill copy: **Glow edit** (feel-good; drop dark shelf chrome)│
├─────────────────────────────────────────────────────────────┤
│ G. LIGHT WITH CONFIDENCE BAND (replace generic story band)  │
│    4-up frosted grid: bulb fit & compatibility, fragile glass,│
│    wattage clarity, easy returns, live lighting catalogue   │
│    Copy from lightingPremiumLock (LIGHTING_LIGHT_PROMISES)  │
└─────────────────────────────────────────────────────────────┘
```

**Remove / defer on feel-good lighting:**
- Standalone `DepartmentHubQuickJump` pill rail (replaced by C).
- `SubsectionMosaic` glow dimmer grid (removed — same decision as beds/living/kitchen v2).
- Generic `DepartmentHubStoryBand` (replaced by G).
- Legacy right-aligned fluorescent hero copy stack (`department-hub-hero__glow-copy` right rail).
- Mosaic lead card (“Scenes for the evening” H2 block).
- **Scene 01–10** postcard labels (`department-postcard__scene-label`).

**Locked section IDs** (`LIGHTING_HUB_SECTION_STACK`):

```ts
[
  'switch-on-hero',
  'ambient-beam-duo',
  'choose-glow-strip',
  'first-light-rails',
  'ambient-editorial-pair',
  'signature-glow-rail',
  'light-confidence-band',
]
```

**Why this stack is unique:** beds/living use a **2-side vertical hero grid**; kitchen uses **one banner + 3-up spotlights**; lighting uses **one panorama + 2-up beam duo + lantern-arch strip** — the only hub with portrait arch tiles and a two-card first beat.

---

## 4. Home page alignment matrix

Use home as the **pattern library**, not a pixel clone.

| Home pattern | Home reference | Lighting hub adoption |
|--------------|----------------|------------------------|
| Page canvas | `--background` / `--surface-muted` `#eaeded` | Shell background matches home; section interiors = white cards |
| Gutter + max width | `.page-shell` via `SiteChrome` | Keep hub `max-w-[1600px]`; align padding to `--page-gutter*` |
| Section header | Eyebrow (accent) → H2 → muted subtitle → optional “See all” | Use on rails + signature only; **not** on chapter strip |
| Primary CTA | `rounded-full bg-[var(--brand-accent)]` pill | Replace glow sky-blue pill with shared accent token |
| Secondary CTA | White pill, slate border | “All departments” / first collection |
| White card shell | `rounded-sm bg-white shadow-sm ring-1 ring-black/5` | Wrap beam duo, icon strip, rails, signature rail |
| Pastel emphasis | Deal cards: rose/emerald/sky rotation | Assign amber / violet / cream washes to beam duo + editorial pair |
| Horizontal rails | `ScrollCarousel` + ~190–210px tiles | Product rails + signature rail use same carousel primitive |
| Editorial pair | `CategorySpotlightPair` lifestyle banners | Two mid-list chapters with SVG hero art |
| Value band | `SavingsBand` / `EythalStoryBand` frosted panel | **Light with confidence** — 4 lighting-specific promises |
| Department wayfinding | `DepartmentStrip` circular icons | **`LightingChooseGlowStrip`** — lantern-arch portrait icons + compact link |
| Imagery | SVG/PNG from data; no baked text in art | Static SVG from `departmentAssets`; BFF hero URL optional overlay |

**Key files to mirror (not duplicate):**
- `src/app/globals.css` — brand tokens
- `src/features/home/components/HomeSections.tsx` — card shells, CTAs, editorial pair rhythm
- `src/components/commerce/ScrollCarousel.tsx` — horizontal scroll
- `src/features/catalogue/department-experience/KitchenPickCourseStrip.tsx` — strip wiring reference (swap shape + copy)
- `src/features/catalogue/department-experience/kitchen/kitchenPremiumLock.ts` — lock file + section stack pattern
- `docs/DESIGN-PRINCIPLES.md` — feel-good rules

---

## 5. Visual system — lighting × home

### 5.1 Palette (shift from dark/fluorescent glow to shared brand + twilight accent)

| Token | Home | Lighting hub (proposed) |
|-------|------|-------------------------|
| Page canvas | `#eaeded` | Same — hub shell background |
| Primary CTA | `--brand-accent` `#27bdbb` | Same (happy delivering = on-brand teal) |
| Section accent eyebrow | `--brand-accent` | Same on rails/signature |
| Glow wash | — | Warm amber `#fef3c7` / twilight violet `#ede9fe` / soft cream `#fffbeb` **inside** cards only |
| Department accent | `#d97706` warm amber | **Secondary** only — icon arch rings, art glow pools, “Mood pick” pills — not primary CTA |
| Twilight edge light | — | Soft indigo `#818cf8` at **15–25% opacity** in SVG art only — not page background |
| Text | `slate-900` headings, `slate-600` body | Same scale as home |

Keep `--department-accent: #d97706` as a **secondary** glow highlight, not the primary CTA color (match kitchen herb / living spa / beds sleep-accent pattern). **Do not reuse furniture editorial amber panels** (`#b45309` as a dominant hero wash).

### 5.2 Typography

| Role | Class pattern (match home) |
|------|----------------------------|
| Eyebrow | `text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-accent)]` |
| Section H2 | `text-xl font-bold sm:text-2xl text-slate-900` |
| Hero H1 | `text-2xl sm:text-3xl font-bold tracking-tight text-slate-900` |
| Feeling line | `text-sm text-slate-600` or `text-amber-900/80` on beam cards |
| Compact link | `text-sm font-medium text-[var(--brand-link)] hover:underline` |
| Trust / meta | `text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500` |

### 5.3 Surfaces & motion

- **Cards:** white shell + optional inner pastel gradient (amber/violet/cream rotation by chapter index).
- **Hover:** subtle lift on beam cards and arch icons; rail tile lift; disabled under `prefers-reduced-motion`.
- **Spacing:** section rhythm aligned with kitchen/living feel-good v2 (`1.75rem` stack gap); icon strip top padding prevents SVG clip.
- **Shell markers:** `data-lighting-feel-good-hub="feel-good-v2"` + `data-lighting-feel-good-focus-stack` on `DepartmentExperienceShell`.
- **CLS guard:** `aspect-ratio: 4 / 3` on hero main panel (mobile); `overflow-x: clip` on hub shell.

---

## 6. SVG art pack (mock imagery)

**Root:** `public/assets/categories-experience/lighting/`  
**Generator:** `scripts/generate-lighting-premium-art.mjs` (extend for feel-good v2)  
**Validator:** `scripts/validate-lighting-feel-good-art.mjs` (new; mirror kitchen)  
**Markers:** retain `lighting-premium-glow` + add `lighting-feel-good-art-v2` / `lighting-feel-good-tile-v2` on every managed file.

### 6.1 Managed files (~35)

| Asset | Purpose |
|-------|---------|
| `hero-bg.svg` | Switch-on panorama — wide twilight room with multiple warm glow pools (bright enterprise canvas, **no dark charcoal page**) |
| `hero-spot-fill-the-room.svg` | Beam duo — ceiling / pendant / chandelier vignette |
| `hero-spot-focus-the-corner.svg` | Beam duo — table + floor lamp vignette |
| `tile-bg.svg` | Hub index / fallback tile |
| `collections/{slug}-hero.svg` ×10 | Editorial + chapter heroes |
| `collections/{slug}-bg.svg` ×10 | Tile / card backgrounds |
| `collections/{slug}-icon.svg` ×10 | Choose-your-glow lantern-arch icons |

**Ten L2 slugs:** `chandeliers`, `pendant-lights`, `ceiling-lights`, `wall-lights`, `table-lamps`, `floor-lamps`, `bulbs-and-tubes`, `strip-and-cabinet-lighting`, `outdoor-and-solar-lighting`, `decorative-lighting`.

### 6.2 Art direction (distinct from other departments)

- **Palette:** twilight cream `#fffbeb`, amber pool `#fbbf24`, soft violet edge `#a5b4fc`, slate fixture silhouettes `#334155` — **no near-black hub canvas**, no spa teal, no kitchen herb, no beds serene blue, no cold fluorescent `#38bdf8` lab look.
- **Motifs:** pendant domes, table-lamp cones, fairy-light strings, ceiling wash cones, bulb filaments — simplified geometric vignettes (same generator discipline as kitchen/living).
- **No baked `<text>`** in SVG — all copy lives in React components only (feel-good v2 rule).
- **No orphan assets** — deprecate any legacy glow-only files via `DEPRECATED_ORPHANS` in generator.

### 6.3 Beam duo → chapter mapping (lock file)

| Beam card | Title (proposed) | Primary slugs | href pattern |
|-----------|------------------|---------------|--------------|
| Fill the room | Fill the room | `ceiling-lights`, `chandeliers`, `pendant-lights` | `/categories/lighting/ceiling-lights` |
| Focus the corner | Focus the corner | `table-lamps`, `floor-lamps` | `/categories/lighting/table-lamps` |

Export as `LIGHTING_AMBIENT_BEAM_DUO` in `lightingPremiumLock.ts` (mirror `KITCHEN_COURSE_SPOTLIGHT_TILES` shape, but **2 tiles only**).

---

## 7. Component map

| Section | New / changed component | Notes |
|---------|-------------------------|-------|
| A | `GlowHero.tsx` → `SwitchOnPanoramaFeelGoodHero` branch when `feelGoodHub` | Reuse `HeroVariantProps`; shell classes `department-hub-hero--glow-feel-good`; **bottom-left** copy |
| B | `LightingAmbientBeamDuo.tsx` | New — 2-up grid; data from `LIGHTING_AMBIENT_BEAM_DUO` in lock |
| C | `LightingChooseGlowStrip.tsx` | New — lantern-arch portrait icons; anchor `id="lighting-choose-glow"` |
| D | `DepartmentHubProductRails.tsx` | Add `feelGoodLighting` flag + `LIGHTING_FIRST_LIGHT_RAILS` copy |
| E | `DepartmentHubSpotlightPair.tsx` | Add `feelGoodLighting` + `LIGHTING_AMBIENT_EDITORIAL_PAIR` slugs |
| F | `DepartmentSignatureRail.tsx` | Carousel for lighting feel-good; pill **Glow edit**; class `department-signature-rail--glow-feel-good` |
| G | `LightingLightConfidenceBand.tsx` | New — replaces story band when `feelGoodLighting` |
| Shell | `DepartmentExperienceShell.tsx` | `feelGoodHubKind: 'lighting'`, focus stack attr |
| Hub | `DepartmentHubView.tsx` | Gate mosaic + quick-jump skip; wire new sections |
| Lock | `lighting/lightingPremiumLock.ts` | Extend with `LIGHTING_HUB_SECTION_STACK`, promises, beam duo, feel-good flags |
| Mock | `lighting-premium-content-lock.ts` | Sync SEO + page content with feel-good copy |
| CSS | `department-experience-tokens.css` | `[data-lighting-feel-good-hub='feel-good-v2']` block |
| Theme | `themes/l1/lighting.theme.ts` | Subtitle sync; `feelGoodHub` wiring when enabled |

---

## 8. Copy lock (proposed updates)

Add to `lightingPremiumLock.ts` (feel-good v2 block):

```ts
export const LIGHTING_HOME_ALIGNMENT = {
  hubVersion: 'feel-good-v2' as const,
  pageCanvas: '#eaeded',
  primaryCtaToken: 'var(--brand-accent)',
  glowAccent: '#d97706',
  glowAccentSoft: '#fef3c7',
  twilightEdge: '#818cf8',
  cardShellClass: 'rounded-sm bg-white shadow-sm ring-1 ring-black/5',
} as const;

export const LIGHTING_PREMIUM_DESIGN = {
  // …existing fields…
  feelGoodHub: true,
  feelGoodHubVersion: 'feel-good-v2',
  skipHubMosaic: true,
  replaceGenericStoryBand: true,
  chooseGlowLinkLabel: 'Choose your glow',
  chooseGlowStripAnchor: 'lighting-choose-glow',
  iconFrameShape: 'lantern-arch' as const,
};

export const LIGHTING_LIGHT_PROMISES = [
  { title: 'Bulb fit, spelled out', body: '…' },
  { title: 'Fragile glass, handled with care', body: '…' },
  { title: 'Wattage you can trust', body: '…' },
  { title: 'Easy returns on every glow', body: '…' },
] as const;

export const LIGHTING_LIGHT_CONFIDENCE_BAND = {
  eyebrow: 'Light with confidence',
  title: 'Every switch deserves a clear answer',
  blurb: '…',
} as const;

export const LIGHTING_FIRST_LIGHT_RAILS = {
  primaryEyebrow: 'First light picks',
  secondaryEyebrow: 'More ways to glow',
} as const;

export const LIGHTING_AMBIENT_EDITORIAL_PAIR = ['table-lamps', 'decorative-lighting'] as const;

export const LIGHTING_SIGNATURE_RAIL_LOCK = {
  // …existing ES q=lamp…
  pillLabel: 'Glow edit', // feel-good rename from "Golden hour"
};
```

**Mock phase marker:** `LIGHTING_FEEL_GOOD_PHASE5_MARKER` in `lighting-premium-content-lock.ts` (SEO patch string — e.g. `"switch on mood"`).

---

## 9. Implementation phases

### Phase 0 — Lock (0.5 day) ✅
- [x] Extend `lighting/lightingPremiumLock.ts` — section stack, home alignment, beam duo, promises, feel-good flags
- [x] Add `scripts/validate-lighting-feel-good-phase0.mjs` + `pnpm catx:lighting:feel-good:p0:validate`
- [x] Wire `DepartmentExperienceShell` feel-good kind `lighting` (placeholder attrs OK)

### Phase 1 — Switch-on panorama hero + shell (0.5 day) ✅
- [x] `GlowHero` feel-good branch — bottom-left copy, brand-accent CTA
- [x] `data-lighting-feel-good-hub="feel-good-v2"` on shell
- [x] Regenerate `hero-bg.svg` (twilight panorama v2)
- [x] CSS block in `department-experience-tokens.css`

### Phase 2 — Ambient beam duo + choose-your-glow strip (0.5 day) ✅
- [x] `LightingAmbientBeamDuo.tsx`, `LightingChooseGlowStrip.tsx`
- [x] Wire in `DepartmentHubView.tsx`; skip `DepartmentHubQuickJump` when `feelGoodLighting`
- [x] `hero-spot-fill-the-room.svg`, `hero-spot-focus-the-corner.svg`
- [x] `collections/{slug}-icon.svg` ×10 via art generator

### Phase 3 — Mosaic skip (0.25 day) ✅
- [x] `DepartmentHubView`: skip `SubsectionMosaic` when `feelGoodLighting`
- [x] Smokes assert no mosaic / no “Scenes for the evening” / no scene-number labels

### Phase 4 — Rails, editorial pair, signature carousel (0.5 day) ✅
- [x] `DepartmentHubProductRails` — `feelGoodLighting`, `LIGHTING_FIRST_LIGHT_RAILS`
- [x] `DepartmentHubSpotlightPair` — `LIGHTING_AMBIENT_EDITORIAL_PAIR`
- [x] `DepartmentSignatureRail` — **Glow edit** pill, feel-good carousel chrome
- [x] Phase 4 CSS block in tokens

### Phase 5 — Light with confidence band + copy sync (0.5 day) ✅
- [x] `LightingLightConfidenceBand.tsx` replaces story band
- [x] `lighting-premium-content-lock.ts` sync
- [x] `pnpm catx:lighting:p3:validate`

### Phase 6 — SVG art sweep (0.5 day) ✅
- [x] Full feel-good v2 generator pass (~34 files)
- [x] `lighting-feel-good-art-v2` / `lighting-feel-good-tile-v2` markers; no baked text; no orphans
- [x] `pnpm catx:lighting:art:validate` → dedicated feel-good validator

### Phase 7 — QA, a11y, deploy (0.5 day) ✅
- [x] Extend `smoke-lighting-premium-experience.sh` — focus stack order + a11y checks
- [x] Update `smoke-categories-experience.sh` lighting branch (mosaic skip, strip, focus stack)
- [x] `prefers-reduced-motion` + focus-visible on all interactive elements
- [x] Keyboard focus order: hero → beam duo → strip → rails → editorial → signature → confidence band
- [x] `./scripts/buyer-stack-rebuild-apps.sh`

**Deploy:** `./scripts/buyer-stack-rebuild-apps.sh` then `./scripts/smoke-lighting-premium-experience.sh` + `./scripts/smoke-categories-experience.sh`

**Estimated effort:** ~4.5 days focused UI + art + smokes.

---

## 10. Success criteria

### Feel (qualitative)
- [ ] Page feels as “happy and delivering” as home within 5 seconds of landing
- [ ] Clear path: hero CTA → beam card → arch icon → products
- [ ] No section reads empty, grey, or corporate
- [ ] Lighting identity = mood / glow / ambient, not beds sleep, living spa, kitchen gather, or furniture amber editorial

### Enterprise (quantitative)
- [x] All smokes pass: `./scripts/smoke-lighting-premium-experience.sh`, `./scripts/smoke-categories-experience.sh`
- [x] Lighthouse: no layout shift from SVG heroes (`aspect-ratio` on hero main panel)
- [x] a11y: focus visible on all interactive elements; reduced motion respected
- [x] Gutter rule: no horizontal overflow at 320px / 768px / 1280px

### Visual QA checklist (post Phase 7)
1. Hero: full-width twilight panorama balanced on desktop; readable stacked copy on mobile (bottom-left)
2. Beam duo: 2 equal wide cards; SVG motifs not clipped
3. Choose-your-glow strip: compact link only; 10 lantern-arch icons fill shell on desktop
4. **No mosaic** on hub
5. Rails: products show price/rating when BFF supplies them
6. Signature: “Glow edit” loads ≥5 cards
7. Light with confidence: 4 promises, lighting-specific copy

---

## 11. Out of scope (this pass)

- L2 chapter page redesign (`/categories/lighting/{slug}`) — follow-up plan
- L3 PLP layout changes
- New sponsor/ad slots
- BFF schema version bump
- Reusing beds/living vertical hero grid, kitchen squircle strip, or circular icon strip verbatim
- Restoring dark charcoal hub canvas or cold fluorescent sky-blue CTA system

---

## 12. Implementation order

```mermaid
flowchart LR
  P0[Phase 0 Lock] --> P1[Phase 1 Panorama hero]
  P1 --> P2[Phase 2 Beam duo + strip]
  P2 --> P3[Phase 3 Mosaic skip]
  P3 --> P4[Phase 4 Rails + editorial]
  P4 --> P5[Phase 5 Confidence band]
  P5 --> P6[Phase 6 Art sweep]
  P6 --> P7[Phase 7 QA + deploy]
```

**First PR (smallest shippable win):** Phase 0 + Phase 1 — home-aligned shell and switch-on panorama hero. Delivers the biggest feel-good jump with lowest risk.

---

## 13. Key files (implementation index)

| Area | Path |
|------|------|
| Route | `buyer-web-app-ui-v1/src/app/categories/[...slug]/page.tsx` |
| Hub compose | `buyer-web-app-ui-v1/src/features/catalogue/department-experience/DepartmentHubView.tsx` |
| Hero | `hub-hero-variants/GlowHero.tsx` |
| Copy lock | `lighting/lightingPremiumLock.ts` (extend) |
| Theme | `themes/l1/lighting.theme.ts` |
| Layout config | `hubLayoutConfig.ts` (legacy glow — keep for non-feel-good fallback) |
| CSS | `department-experience-tokens.css` |
| SVG generator | `scripts/generate-lighting-premium-art.mjs` |
| Smokes | `scripts/smoke-lighting-premium-experience.sh` |
| Home reference | `features/home/components/HomeSections.tsx`, `HeroCarousel.tsx` |
| Prior plans | `BEDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `LIVING-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `KITCHEN-HUB-FEEL-GOOD-REDESIGN-PLAN.md` |

---

*Next step: approve Phase 0–1 scope, then implement switch-on panorama hero + shell alignment.*
