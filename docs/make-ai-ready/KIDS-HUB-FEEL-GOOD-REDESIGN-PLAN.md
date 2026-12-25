# Kids Exclusive hub — feel-good enterprise redesign plan

**Page:** `http://localhost:3000/categories/kids-exclusive`  
**Status:** Phase 8 complete — program signed off ✅  
**North star:** A bright, happy **“every little world, ready to grow”** department that feels as polished and delivering as the home page — enterprise retail with coral + sky wonder **inside SVG art only**, not a split storybook collage, **Turn the page** numbered mosaic, in-hero chapter chip dump, or generic Eythal promise footer.

**Reference patterns:**
- Home page composition — `FURNITURE-HUB-HOMEPAGE-FEEL-REDESIGN-PLAN.md` (section rhythm, rails, spotlight, trust)
- Feel-good v2 playbook (shipped) — `FURNITURE-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `BEDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `LIVING-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `KITCHEN-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `LIGHTING-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `DECOR-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `SPORTS-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `APPLIANCES-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `SPIRITUAL-HUB-FEEL-GOOD-REDESIGN-PLAN.md`, `ELECTRONICS-HUB-FEEL-GOOD-REDESIGN-PLAN.md` (lock file, 7-section stack, mosaic skip, smokes, art sweep)
- Kids premium baseline — `KIDS-PREMIUM-EXPERIENCE-PLAN.md` (Phases 0–7), `KIDS-MOSAIC-PREMIUM-REDESIGN-PLAN.md` (Storybook Luxe mosaic — **retire on feel-good branch**)

**Constraints (unchanged):**
- UI → BFF → mock/API → Mongo + Elasticsearch. No hard-coded product arrays in components.
- All category/collection **mock imagery = SVG** under `public/assets/categories-experience/kids-exclusive/`.
- Respect `.page-shell` gutters (`globals.css`, `.cursor/rules/page-gutters.mdc`). No second horizontal padding layer.
- Other premium hubs must stay visually unchanged unless explicitly opted in.
- **Retire the legacy playful storybook stack on the feel-good branch** — keep `playful` layout id for L2/chapter compat where needed; hub SSR uses feel-good markers.

---

## 1. Why redesign now

Kids was an early premium flagship (Phases 0–7) with a strong **Storybook Luxe** mosaic and `PlayfulHero` split grid. After ten feel-good v2 departments shipped on the home-aligned playbook, kids still reads **stuck between two visual stories**:

| Issue | Today (`playful` premium + Storybook Luxe) | Target (feel-good v2) |
|-------|-------------------------------------------|------------------------|
| Visual family | Coral/sky **split storybook hero** + in-hero chapter chips + 5×2 **Turn the page** mosaic | Home-aligned: `#eaeded` canvas, white card shells, **`--brand-accent` teal CTAs**; coral `#e8590c` + sky `#0ea5e9` **inside SVG art and secondary pills only** |
| Hero | `PlayfulHero` — text column + contained art frame + quick-jump chips **inside hero** | **Playroom panorama** — one wide bright nursery→playroom SVG sweep, copy **bottom-left** with readable gradient veil |
| First chapter beat | Pill quick-jump **and** 5×2 storybook mosaic with chapter badges | **Story-spread spotlight duo** (2 open-book landscape cards) + **bubble-trail chapter strip** — **no mosaic block** |
| Navigation language | “Chapter 01–10”, emoji glyph badges, mosaic bento anchors | Minimal wayfinding: **“Follow the story trail”** link; chapter names on **speech-bubble** tiles only — **no index numbers** |
| Middle sections | Generic rails eyebrow + legacy spotlight + signature + generic story band | Ordered like home: **Wonder-forward picks** rails → **little moments editorial pair** → **The little world edit** signature carousel |
| Footer trust | Generic `DepartmentHubStoryBand` (“Why shop … on Eythal”) | Parent-specific **Growing with confidence** band (age-fit guidance, gentle materials, safety clarity, easy returns) |
| Motion | Storybook luxe hover + mosaic stagger | Match home: gentle lift, `prefers-reduced-motion` guards everywhere |

**Goal:** Same emotional quality as home — *pleasant, warm, shoppable* — while keeping kids identity (wonder, safety, gentle play, growing up) through copy and SVG art, not through a split storybook collage or numbered chapter catalogue.

**Lessons from shipped feel-good hubs (apply from day one):**
- Do **not** ship a large mosaic section — parents bounce off dense numbered grids.
- Do **not** clone furniture **open-plan room flow + doorway-portal strip**.
- Do **not** clone beds/living **vertical 2-side hero grid + circular icon strip**.
- Do **not** clone kitchen **gather-table panorama + squircle plate strip**.
- Do **not** clone lighting **switch-on panorama + lantern-arch strip**.
- Do **not** clone decor **style-shelf panorama + picture-frame strip**.
- Do **not** clone sports **track panorama + lane-capsule strip**.
- Do **not** clone appliances **utility panorama + spec-chip strip**.
- Do **not** clone spiritual **altar panorama + toran-seal strip**.
- Do **not** clone electronics **connected-desk panorama + signal-node strip**.
- Do **not** carry forward **today’s kids storybook split hero + Turn the page mosaic + in-hero chapter chips** on the feel-good branch.
- Use a **small text link** above the chapter strip (not a full section header card).
- Bubble tiles must **fill the white shell** on desktop (`justify-content: space-between`, top padding so SVG motifs are not clipped).

---

## 2. Differentiation — do not repeat other hubs

Kids feel-good v2 must **not** reuse these shipped patterns:

| Hub | Pattern to avoid | Kids instead |
|-----|------------------|--------------|
| **Kids (today)** | Split storybook hero, in-hero chapter tabs, 5×2 **Turn the page** mosaic, chapter index badges | No split collage; no mosaic; no pills/chips in hero |
| **Furniture** | Open-plan room panorama + **room-band duo** (baseboard stripe) + **doorway-portal** strip | **Playroom panorama** + **story-spread duo** (book spine) + **speech-bubble** strip |
| **Beds** | Serene **vertical** hero grid, **circular** quick-rest strip | **Horizontal playroom panorama**; **speech-bubble** tiles (not circles) |
| **Living** | Spa teal **vertical** hero grid, **circular** layer strip | Playroom flow art; **speech-bubble** tiles (not circles) |
| **Kitchen** | Gather table banner + **squircle plate** strip | Playroom/nursery art; **speech-bubble** tiles (not plates) |
| **Lighting** | Switch-on panorama + **lantern-arch portrait** strip | Bright playroom wash; **speech-bubble** tiles (not lantern arches) |
| **Decor** | Style shelf panorama + **picture-frame** strip | Whole **playroom flow** (not shelf vignette); **speech-bubble** tiles (not picture frames) |
| **Sports** | Track panorama + **shield-badge duo** + **lane-capsule** strip | Playroom panorama + **story-spread duo** (not shields); **speech-bubble** tiles |
| **Appliances** | Utility panorama + **spec-sheet duo** + **spec-chip** strip | Playroom panorama + **story-spread duo** (not spec sheets); **speech-bubble** tiles |
| **Spiritual** | Altar panorama + **lotus-thali duo** + **toran-seal** strip | Secular playroom art + **story-spread duo** (not lotus-thali); **speech-bubble** tiles |
| **Electronics** | Connected-desk flat-lay + **device-bezel duo** + **signal-node** strip | **Playroom/nursery flow** (not desk flat-lay); **story-spread duo** (not bezels); **speech-bubble** tiles |

**Also retire (current playful flagship — do not carry forward verbatim on feel-good hub):**
- `PlayfulHero` **1fr / min(280px) split grid** with in-hero `KidsQuickJumpChips`
- 5×2 **“Turn the page”** mosaic with `department-postcard--storybook-luxe`, chapter badges, bento anchors
- Generic `DepartmentHubStoryBand` footer
- Coral rectangular hero CTAs on feel-good branch (replace with brand-accent pills)

**Kids-only identity keywords:** wonder, gentle play, growing up, nap time, creative corners, parent-trust, safe materials, little worlds — never “room flow”, “rest ritual”, “layer”, “gather”, “glow”, “styling corner”, “game day”, “utility workhorse”, “devotion”, “signal”, **“Chapter 01–10”** numbering, or split storybook theatre.

**Unique geometry summary (kids-only):**

| Element | Geometry |
|---------|----------|
| Hero | Full-width **playroom panorama** (nursery crib corner → toy bins → reading nook on bright `#eaeded`-friendly art), **bottom-left** copy block |
| First beat | **2 landscape story-spread cards** (16:9 open-book spread with **visible center spine gutter** + **scalloped top page edge** — snuggle corner + creative play; not portrait frames, not device bezels, not room-band baseboard, not 3-up row) |
| Wayfinding | **Speech-bubble** tiles (rounded bubble body + **small downward tail** + collection glyph inside), horizontal carousel |
| Signature | **The little world edit** pill on white card shell (drop playful spark shelf chrome) |
| Trust close | **Growing with confidence** 4-up frosted grid (parent promises) |

**Why story-spread duo ≠ other duos:** furniture uses **landscape room slice + baseboard**; decor uses **portrait mat corners**; electronics uses **portrait screen bezel + inner glow ring**; appliances uses **left energy-rating stripe on spec sheets**; spiritual uses **octagonal lotus-thali**; sports uses **shield crest**; lighting uses **wide cinematic mood beams**. Kids uses an **open book spread with center spine shadow and scalloped page top** — unique storybook spatial language without reusing today’s split hero grid.

**Why speech-bubble strip ≠ other strips:** not circular (beds/living), not squircle plate (kitchen), not tall lantern arch (lighting), not picture frame (decor), not lane capsule (sports), not spec chip (appliances), not toran seal (spiritual), not signal node (electronics), not doorway portal (furniture). Speech bubbles read as **joyful kid conversation / story beats** with a soft tail anchor.

---

## 3. Target page architecture (top → bottom)

Proposed section stack for `DepartmentHubView` when `l1Code === 'kids-exclusive'` and `feelGoodHub === true`:

```
┌─────────────────────────────────────────────────────────────┐
│ Breadcrumbs (Shop By Categories / Kids Exclusive)             │
├─────────────────────────────────────────────────────────────┤
│ A. PLAYROOM PANORAMA HERO (PlayfulHero v2 — banner)          │
│    [ Full-width bright playroom SVG — crib nook, toy shelf, │
│      reading corner flowing left-to-right on soft floor ]   │
│    Copy bottom-left: eyebrow · tagline · H1 · subtitle      │
│    Primary CTA (brand pill) + secondary “All departments”   │
├─────────────────────────────────────────────────────────────┤
│ B. STORY-SPREAD SPOTLIGHT DUO (home CategorySpotlightPair, 2-up)│
│    Snuggle corner · Creative play                           │
│    SVG: hero-spot-snuggle-corner.svg · hero-spot-creative-play.svg│
│    Landscape open-book cards + spine gutter · “Story pick” pill│
├─────────────────────────────────────────────────────────────┤
│ C. BUBBLE-TRAIL CHAPTER STRIP (home DepartmentStrip variant)│
│    Small link: "Follow the story trail" → #kids-story-trail │
│    White card + ScrollCarousel of 10 **speech-bubble** icons│
│    SVG: collections/{slug}-icon.svg                         │
├─────────────────────────────────────────────────────────────┤
│ D. WONDER-FORWARD PICKS (BFF product rails)                 │
│    Home NewArrivalsRow pattern — white rail cards           │
│    Eyebrow: “Wonder-forward picks” (locked copy)            │
│    Data: experiencePage.rails[] (unchanged contract)        │
├─────────────────────────────────────────────────────────────┤
│ E. LITTLE MOMENTS EDITORIAL PAIR (spotlight v2)             │
│    Two lifestyle banners — soft-toys + learning-and-play    │
│    Full-bleed collection *-hero.svg + readable overlay      │
├─────────────────────────────────────────────────────────────┤
│ F. SIGNATURE LITTLE WORLD RAIL                              │
│    Home-style header + ScrollCarousel of ProductCards       │
│    ES q=kids (unchanged merchandising lock)                 │
│    Pill copy: **The little world edit**                     │
├─────────────────────────────────────────────────────────────┤
│ G. GROWING WITH CONFIDENCE BAND (replace generic story band)│
│    4-up frosted grid: age-fit guidance, gentle materials,   │
│    safety clarity, easy returns on every little order       │
│    Copy from kidsPremiumLock (KIDS_GROWING_PROMISES)        │
└─────────────────────────────────────────────────────────────┘
```

**Remove / defer on feel-good kids-exclusive:**
- Standalone `DepartmentHubQuickJump` pill rail (replaced by C).
- `SubsectionMosaic` storybook grid (**Turn the page** — removed; same decision as furniture/decor/electronics v2).
- Generic `DepartmentHubStoryBand` (replaced by G).
- Legacy split storybook hero panel (`department-hub-hero__storybook-grid` text + art columns).
- In-hero `KidsQuickJumpChips` rail.
- Mosaic lead card (“Turn the page” H2 block).
- **Chapter 01–10** postcard labels (`department-postcard__storybook-chapter-badge`).

**Locked section stack (for shell focus order + smokes):**

```ts
export const KIDS_HUB_SECTION_STACK = [
  'playroom-panorama-hero',
  'story-spread-spotlight-duo',
  'bubble-trail-chapter-strip',
  'wonder-forward-rails',
  'little-moments-editorial-pair',
  'signature-little-world-rail',
  'growing-with-confidence-band',
] as const;
```

---

## 4. Home page alignment matrix

Use home as the **pattern library**, not a pixel clone.

| Home pattern | Home reference | Kids hub adoption |
|--------------|----------------|-------------------|
| Page canvas | `--background` / `--surface-muted` `#eaeded` | Shell background matches home; section interiors = white cards |
| Gutter + max width | `.page-shell` via `SiteChrome` | Keep hub `max-w-[1600px]`; align padding to `--page-gutter*` |
| Section header | Eyebrow (accent) → H2 → muted subtitle → optional “See all” | Use on rails + signature only; **not** on chapter strip |
| Primary CTA | `rounded-full bg-[var(--brand-accent)]` pill | Replace coral-only rectangular CTA with shared accent token |
| Secondary CTA | White pill, slate border | “All departments” / first collection |
| White card shell | `rounded-sm bg-white shadow-sm ring-1 ring-black/5` | Wrap story-spread duo, bubble strip, rails, signature rail |
| Pastel emphasis | Deal cards: rose/emerald/sky rotation | Assign peach `#ffedd5` / sky `#e0f2fe` / coral `#ffe4d6` washes **inside** cards only |
| Horizontal rails | `ScrollCarousel` + ~190–210px tiles | Product rails + signature rail use same carousel primitive |
| Editorial pair | `CategorySpotlightPair` lifestyle banners | Two mid-list chapters with SVG hero art |
| Value band | `SavingsBand` / `EythalStoryBand` frosted panel | **Growing with confidence** — 4 parent-trust promises |
| Department wayfinding | `DepartmentStrip` circular icons | **`KidsBubbleTrailChapterStrip`** — speech-bubble icons + compact link |
| Imagery | SVG/PNG from data; no baked text in art | Static SVG from `departmentAssets`; BFF hero URL optional overlay |

**Key files to mirror (not duplicate):**
- `src/app/globals.css` — brand tokens
- `src/features/home/components/HomeSections.tsx` — card shells, CTAs, section rhythm
- `src/components/commerce/ScrollCarousel.tsx` — horizontal scroll
- `src/features/catalogue/department-experience/furniture/FurnitureWalkThroughRoomsStrip.tsx` — strip wiring reference (swap shape + copy)
- `src/features/catalogue/department-experience/furniture/furniturePremiumLock.ts` — lock file + section stack pattern
- `docs/DESIGN-PRINCIPLES.md` — feel-good rules

---

## 5. Visual system — kids × home

### 5.1 Palette (shift from isolated playful tokens to shared brand + wonder accent)

| Token | Home | Kids hub (proposed) |
|-------|------|---------------------|
| Page canvas | `#eaeded` | Same — hub shell background |
| Primary CTA | `--brand-accent` `#27bdbb` | Same (happy delivering = on-brand teal) |
| Section accent eyebrow | `--brand-accent` | Same on rails/signature |
| Wonder wash | — | Peach `#ffedd5` / sky `#e0f2fe` / coral `#ffe4d6` **inside** cards and SVG art only |
| Department accent | `#e8590c` coral | **Secondary** only — story-pick pills, bubble ring highlights, art accents — not primary CTA |
| Sky highlight | `#0ea5e9` | **Secondary** — bubble tails, glyph badges in art — not page background |
| Text | `slate-900` headings, `slate-600` body | Same scale as home |

Keep `--department-accent: #e8590c` and sky `#0ea5e9` as **secondary** wonder highlights, not the primary CTA color (match furniture room-accent, decor curated-accent, electronics signal-accent pattern).

### 5.2 Typography

| Role | Class pattern (match home) |
|------|----------------------------|
| Eyebrow | `text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-accent)]` |
| Section H2 | `text-xl font-bold sm:text-2xl text-slate-900` |
| Hero H1 | `text-2xl sm:text-3xl font-bold tracking-tight text-slate-900` |
| Feeling line | `text-sm text-slate-600` or `text-slate-800/90` on spotlight cards |
| Compact link | `text-sm font-medium text-[var(--brand-link)] hover:underline` |
| Trust / meta | `text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500` |

Friendly weight (700) on hero H1 is OK — softer letter-spacing than furniture editorial (800).

### 5.3 Surfaces & motion

- **Cards:** white shell + optional inner peach/sky gradient (coral/sky rotation by chapter index).
- **Hover:** subtle lift on story-spread cards and speech-bubble icons; rail tile lift; disabled under `prefers-reduced-motion`.
- **Spacing:** section rhythm aligned with furniture/decor feel-good v2 (`1.75rem` stack gap); bubble strip top padding prevents SVG clip.
- **Shell markers:** `data-kids-feel-good-hub="feel-good-v2"` + `data-kids-feel-good-focus-stack` on `DepartmentExperienceShell`.
- **Gutter guard:** `overflow-x: clip` on hub shell; hero main panel `aspect-ratio: 4 / 3` on mobile for CLS.

---

## 6. SVG art pack (mock imagery)

**Root:** `public/assets/categories-experience/kids-exclusive/`  
**Generator:** `scripts/generate-kids-premium-art.mjs` (extend for feel-good v2)  
**Validator:** `scripts/validate-kids-feel-good-art.mjs` (new; mirror furniture)  
**Markers:** retain `kids-premium-play` lineage + add `kids-feel-good-art-v2` / `kids-feel-good-tile-v2` / `kids-feel-good-icon-v2` on every managed file.

### 6.1 Managed files (~34)

| Asset | Purpose |
|-------|---------|
| `hero-bg.svg` | Playroom panorama — wide nursery/playroom flow (crib nook → toy shelf → reading corner; bright cream + sky, **no split storybook panel**) |
| `hero-spot-snuggle-corner.svg` | Story-spread spotlight — soft toys, bedding, nap nook motifs |
| `hero-spot-creative-play.svg` | Story-spread spotlight — blocks, learning toys, art corner motifs |
| `tile-bg.svg` | Hub index / fallback tile |
| `collections/{slug}-hero.svg` ×10 | Editorial + chapter heroes |
| `collections/{slug}-bg.svg` ×10 | Tile / card backgrounds |
| `collections/{slug}-icon.svg` ×10 | Bubble-trail speech-bubble icons (**new**) |

**Ten L2 slugs:** `kids-furniture`, `soft-toys`, `kids-tableware`, `kids-storage`, `kids-room-decor`, `baby-care`, `kids-safety`, `kids-clothing-accessories`, `learning-and-play`, `kids-bedding`.

### 6.2 Art direction (distinct from other departments)

- **Palette:** warm peach `#ffedd5`, sky `#e0f2fe`, coral `#e8590c`, soft cream `#fffbeb` — **no amber furniture wash**, no spa teal, no serene blue beds dusk, no kitchen herb green, no museum terracotta, no navy electronics pulse.
- **Motifs:** crib, blocks, plush toys, tiny chairs, storage bins, bibs, safety gates — simplified geometric vignettes (same generator discipline as furniture/electronics).
- **Bubble geometry:** rounded bubble body + small downward tail on icon tiles (distinct from doorway portal, picture frame, circle, squircle, lantern arch, lane capsule, spec chip, toran seal, signal node).
- **Story-spread geometry:** landscape card art with implied **center spine shadow** + **scalloped top page edge** (CSS + SVG coordination).
- **No baked `<text>`** in SVG — all copy lives in React components only (feel-good v2 rule).
- **No orphan assets** — deprecate legacy storybook-only-only files via `DEPRECATED_ORPHANS` in generator.
- **Emoji glyphs:** optional in React badges only (`kidsChapterGlyphs.ts`) — not baked into SVG art.

---

## 7. Component map

| Section | Component | Notes |
|---------|-----------|-------|
| A | `PlayfulHero.tsx` → `PlayroomPanoramaFeelGoodHero` | New feel-good branch; bottom-left copy; brand-accent CTA; **no in-hero chips** |
| B | `KidsStorySpreadSpotlightDuo.tsx` | New — 2-up open-book landscape grid; data from `KIDS_STORY_SPREAD_SPOTLIGHT_DUO` in lock |
| C | `KidsBubbleTrailChapterStrip.tsx` | New — speech-bubble icons; anchor `id="kids-story-trail"` |
| D | `DepartmentHubProductRails.tsx` | Add `feelGoodKids` flag + `KIDS_WONDER_FORWARD_RAILS` copy |
| E | `DepartmentHubSpotlightPair.tsx` | Add `feelGoodKids` + `KIDS_LITTLE_MOMENTS_EDITORIAL_PAIR` slugs |
| F | `DepartmentSignatureRail.tsx` | Carousel for kids feel-good; pill **The little world edit**; class `department-signature-rail--playful-feel-good` |
| G | `KidsGrowingWithConfidenceBand.tsx` | New — replaces story band when `feelGoodKids` |
| Shell | `DepartmentExperienceShell.tsx` | `feelGoodHubKind: 'kids'`, focus stack attr, mosaic skip |
| Hub | `DepartmentHubView.tsx` | Gate mosaic + quick-jump skip; wire new sections |
| Lock | `kids/kidsPremiumLock.ts` | Extend with `KIDS_HUB_SECTION_STACK`, promises, story-spread duo, feel-good flags |
| Mock | `kids-premium-content-lock.ts` | Sync SEO + page content with feel-good copy |
| CSS | `department-experience-tokens.css` | `[data-kids-feel-good-hub='feel-good-v2']` block |
| Assets | `departmentAssets.ts` | `kidsHubHeroSpotUrl`, `collectionChapterIconUrl` for kids-exclusive icons |

---

## 8. Copy lock (proposed updates)

Add to `kidsPremiumLock.ts` (feel-good v2 block):

```ts
export const KIDS_HOME_ALIGNMENT = {
  hubVersion: 'feel-good-v2' as const,
  pageCanvas: '#eaeded',
  primaryCtaToken: 'var(--brand-accent)',
  primaryCtaDarkToken: 'var(--brand-accent-dark)',
  linkToken: 'var(--brand-link)',
  cardShellClass: 'rounded-sm bg-white shadow-sm ring-1 ring-black/5',
  sectionEyebrowToken: 'var(--brand-accent)',
  wonderAccent: '#e8590c',
  wonderAccentSoft: '#ffedd5',
  skyWash: '#e0f2fe',
} as const;

export const KIDS_PREMIUM_DESIGN = {
  // …existing fields…
  feelGoodHub: true,
  feelGoodHubVersion: 'feel-good-v2',
  skipHubMosaic: true,
  replaceGenericStoryBand: true,
  storyTrailLinkLabel: 'Follow the story trail',
  storyTrailStripAnchor: 'kids-story-trail',
  /** Speech-bubble horizontal tile — not circular, doorway, picture-frame, etc. */
  chapterIconShape: 'speech-bubble' as const,
  hubTagline: 'Every little world, ready to grow',
};

export const KIDS_STORY_SPREAD_SPOTLIGHT_DUO = [
  {
    slug: 'snuggle-corner',
    hrefSlug: 'soft-toys',
    title: 'Snuggle corner',
    blurb: 'Soft toys and bedding that turn nap time into a favourite ritual.',
    artAsset: 'hero-spot-snuggle-corner.svg',
    pillLabel: 'Story pick',
  },
  {
    slug: 'creative-play',
    hrefSlug: 'learning-and-play',
    title: 'Creative play',
    blurb: 'Blocks, puzzles, and learning toys that grow with curious minds.',
    artAsset: 'hero-spot-creative-play.svg',
    pillLabel: 'Story pick',
  },
] as const;

export const KIDS_WONDER_FORWARD_RAILS = {
  eyebrow: 'Wonder-forward picks',
  seeAllLabel: 'See all picks',
  secondaryEyebrow: 'More little-world edits',
};

export const KIDS_LITTLE_MOMENTS_EDITORIAL_PAIR = [
  { slug: 'soft-toys', eyebrow: 'Huggable favourites', tone: 'snuggle' },
  { slug: 'learning-and-play', eyebrow: 'Curious corners', tone: 'play' },
] as const;

export const KIDS_GROWING_PROMISES = [
  { glyph: '🎯', title: 'Age-fit guidance upfront', body: '…' },
  { glyph: '🧸', title: 'Gentle materials you can trust', body: '…' },
  { glyph: '🛡', title: 'Safety called out clearly', body: '…' },
  { glyph: '↩', title: 'Easy returns on every order', body: '…' },
] as const;

export const KIDS_GROWING_CONFIDENCE_BAND = {
  eyebrow: 'Growing with confidence',
  title: 'Every little shelf deserves a clear answer',
  blurb: 'The same feel-good standards you expect on home — applied to every kids collection.',
};
```

**Signature rail (unchanged merchandising):** keep `KIDS_SIGNATURE_RAIL_LOCK` with `strategy: 'theme-es-search'`, `query: 'kids'`, label **The little world edit**.

---

## 9. Implementation phases

### Phase 0 — Lock + home alignment spec (0.5 day) ✅
- [x] Extend `kids/kidsPremiumLock.ts` — section stack, home alignment, story-spread duo, growing promises, feel-good flags
- [x] Sync `kids-premium-content-lock.ts` + `KIDS_FEEL_GOOD_PHASE0_MARKER` in SEO description
- [x] `DepartmentExperienceShell` — `data-kids-feel-good-hub`, focus stack, mosaic skip
- [x] `validate-kids-feel-good-phase0.mjs` + `pnpm catx:kids:feel-good:p0:validate`

**Phase 0 complete** (2026-07-24): UI lock, mock sync, shell markers, hub mosaic skip wired.

### Phase 1 — Playroom panorama hero + shell (0.5 day)
- [x] `PlayroomPanoramaFeelGoodHero` branch in `PlayfulHero` / `DepartmentHero`
- [x] Hub shell `#eaeded`, white card rhythm, brand-accent CTAs
- [x] CSS block start in `department-experience-tokens.css`
- [x] Regenerate `hero-bg.svg` (playroom panorama v2)

### Phase 2 — Story-spread duo + bubble-trail strip (1 day)
- [x] `KidsStorySpreadSpotlightDuo.tsx` + `KidsBubbleTrailChapterStrip.tsx`
- [x] Wire in `DepartmentHubView.tsx`
- [x] Art: hero spots + 10 `{slug}-icon.svg` speech-bubble icons
- [x] Smokes: duo markers + strip anchor `id="kids-story-trail"`

### Phase 3 — Mosaic skip validation hardening (0.25 day)
- [x] Confirm `skipHubMosaic: true` suppresses `SubsectionMosaic` + pill quick-jump on feel-good branch
- [x] Smokes assert no `Turn the page`, no `department-postcard__storybook-chapter-badge`, no in-hero `KidsQuickJumpChips`

### Phase 4 — Wonder-forward rails, editorial pair, signature carousel (1 day)
- [x] `DepartmentHubProductRails`: `feelGoodKids`, `KIDS_WONDER_FORWARD_RAILS`
- [x] `DepartmentHubSpotlightPair`: `KIDS_LITTLE_MOMENTS_EDITORIAL_PAIR`
- [x] `DepartmentSignatureRail`: `department-signature-rail--playful-feel-good`, ES `q=kids`, carousel ≥5 cards

### Phase 5 — Growing with confidence band + mock sync (0.5 day) ✅
- [x] `KidsGrowingWithConfidenceBand.tsx` replaces `DepartmentHubStoryBand`
- [x] Mock: `KIDS_GROWING_PROMISES`, `KIDS_FEEL_GOOD_PHASE5_MARKER` in SEO description
- [x] Full 7-section DOM order verified in smokes

### Phase 6 — SVG art sweep (0.5 day) ✅
- [x] Rewrite `generate-kids-premium-art.mjs` — feel-good v2, text-free, `#eaeded` washes
- [x] New `validate-kids-feel-good-art.mjs` (34 files, no orphans, no `<text>`)
- [x] `package.json`: `catx:kids:feel-good:art:validate`

### Phase 7 — QA, a11y, deploy (0.5 day) ✅
- [x] Extend `smoke-kids-premium-experience.sh` — focus stack + a11y + carousel ≥5
- [x] Update `smoke-categories-experience.sh` kids branch
- [x] `prefers-reduced-motion` + `focus-visible` on all hub sections
- [x] Keyboard focus order: hero → duo → strip → rails → editorial → signature → confidence band
- [x] `./scripts/buyer-stack-rebuild-apps.sh`

**Phase 7 complete** (2026-07-24): focus-visible rings on all v2 hub sections, reduced-motion pass, gutter guard, signature carousel ≥5 cards, full 7-section focus stack verified in smokes.

### Phase 8 — Catalog sync & program sign-off (0.25 day) ✅
- [x] Update `CATEGORIES-EXPERIENCE-CATALOG.md` — feel-good v2 stack, SSR markers, ~34 SVGs
- [x] Mark enterprise quantitative success criteria (smokes, CLS, a11y, gutters)
- [x] Extend `validate-kids-feel-good-phase0.mjs` + smokes with Phase 8 catalog needles
- [x] Full validator chain gate: `pnpm catx:kids:feel-good:p0:validate` + `pnpm catx:kids:art:validate`

**Phase 8 complete — program signed off** (2026-07-24): catalog synced, validator chain green, smokes pass.

**Deploy:** `./scripts/buyer-stack-rebuild-apps.sh` then `./scripts/smoke-kids-premium-experience.sh` + `./scripts/smoke-categories-experience.sh`

**Estimated effort:** ~4.5 days focused UI + art + smokes.

**First PR (smallest shippable win):** Phase 0 + Phase 1 — home-aligned shell and playroom panorama hero. Retires split storybook collage immediately.

---

## 10. Success criteria

### Feel (qualitative)
- [ ] Page feels as “happy and delivering” as home within 5 seconds of landing
- [ ] Clear path: hero CTA → story-spread card → speech-bubble portal → products
- [ ] No section reads empty, grey, or corporate
- [ ] Kids identity = wonder / gentle play / parent-trust / growing up — not furniture rooms, beds rest, living spa, kitchen gather, lighting glow, decor styling, sports motion, appliances utility, spiritual ritual, or electronics signal

### Enterprise (quantitative)
- [x] All smokes pass: `./scripts/smoke-kids-premium-experience.sh`, `./scripts/smoke-categories-experience.sh`
- [x] Lighthouse: no layout shift from SVG heroes (`aspect-ratio` on hero main panel)
- [x] a11y: focus visible on all interactive elements; reduced motion respected
- [x] Gutter rule: no horizontal overflow at 320px / 768px / 1280px

### Visual QA checklist (post Phase 7)
1. Hero: full-width playroom panorama balanced on desktop; readable stacked copy on mobile (bottom-left)
2. Story-spread duo: 2 equal landscape open-book cards; spine gutter + scalloped page top not clipped
3. Bubble-trail strip: compact link only; 10 speech-bubble icons fill shell on desktop
4. **No mosaic** on hub
5. Rails: products show price/rating when BFF supplies them
6. Signature: “The little world edit” loads ≥5 cards
7. Growing with confidence: 4 promises, parent-specific copy

---

## 11. Out of scope (this pass)

- L2 chapter page redesign (`/categories/kids-exclusive/{slug}`) — follow-up plan
- L3 PLP layout changes beyond existing chapter return bar
- New sponsor/ad slots
- BFF schema version bump
- Reusing any other hub’s hero/strip/duo geometry verbatim (see §2)
- Restoring storybook split hero, Turn the page mosaic, or in-hero chapter chips on feel-good branch
- Changing signature ES strategy away from `q=kids` without merchandising sign-off

---

## 12. Phase dependency graph

```mermaid
flowchart TD
  P0[Phase 0 Lock] --> P1[Phase 1 Hero + shell]
  P1 --> P2[Phase 2 Story duo + bubble strip]
  P2 --> P3[Phase 3 Mosaic skip]
  P3 --> P4[Phase 4 Rails + editorial + signature]
  P4 --> P5[Phase 5 Confidence band + mock]
  P5 --> P6[Phase 6 SVG art sweep]
  P6 --> P7[Phase 7 QA + deploy]
  P7 --> P8[Phase 8 Catalog sign-off]
```

---

## 13. Quick reference — today vs target

| | Today (`/categories/kids-exclusive`) | Target (feel-good v2) |
|---|--------------------------------------|------------------------|
| Canvas | Grey shell / storybook bands | Home `#eaeded` shell |
| Hero | `PlayfulHero` split storybook + in-hero chapter chips | Playroom panorama, bottom-left copy |
| Chapters | Chips + **Turn the page** 5×2 mosaic | Bubble-trail speech-bubble strip only |
| Rails | Generic “Fresh from the catalogue” | Wonder-forward picks (locked copy) |
| Spotlight | Legacy index 2–3 banners | Lock-driven soft-toys + learning-and-play chapters |
| Signature | Playful spark “little world edit” shelf | White-card **The little world edit** carousel |
| Trust | Generic Eythal story band | Growing with confidence (4 parent promises) |
| Art | 22 SVGs, no icon pack, storybook vignettes | ~34 SVGs incl. hero spots + `{slug}-icon.svg` ×10 |

---

## 14. Key files (implementation index)

| Area | Path |
|------|------|
| Plan | `KIDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md` (this doc) |
| Prior premium | `KIDS-PREMIUM-EXPERIENCE-PLAN.md`, `KIDS-MOSAIC-PREMIUM-REDESIGN-PLAN.md` |
| UI lock | `buyer-web-app-ui-v1/src/features/catalogue/department-experience/kids/kidsPremiumLock.ts` |
| Mock lock | `buyer-web-app-api-local-mock/scripts/kids-premium-content-lock.ts` |
| Hub view | `buyer-web-app-ui-v1/src/features/catalogue/department-experience/DepartmentHubView.tsx` |
| Hero | `buyer-web-app-ui-v1/src/features/catalogue/department-experience/hub-hero-variants/PlayfulHero.tsx` |
| New sections | `kids/KidsStorySpreadSpotlightDuo.tsx`, `kids/KidsBubbleTrailChapterStrip.tsx`, `kids/KidsGrowingWithConfidenceBand.tsx` |
| CSS | `buyer-web-app-ui-v1/src/features/catalogue/department-experience/department-experience-tokens.css` |
| Art | `buyer-web-app-ui-v1/scripts/generate-kids-premium-art.mjs`, `validate-kids-feel-good-art.mjs` |
| Validator | `buyer-web-app-ui-v1/scripts/validate-kids-feel-good-phase0.mjs` |
| Smokes | `scripts/smoke-kids-premium-experience.sh`, `scripts/smoke-categories-experience.sh` |
| Catalog | `CATEGORIES-EXPERIENCE-CATALOG.md` § Kids Exclusive |
| Deploy | `./scripts/buyer-stack-rebuild-apps.sh` |

---

## 15. Commands (quick reference)

```bash
# Phase 0 lock validate (after Phase 0 implementation)
cd buyer-web-app-ui-v1 && pnpm catx:kids:feel-good:p0:validate

# Art generate / validate (after Phase 6)
cd buyer-web-app-ui-v1 && pnpm catx:kids:art:generate
cd buyer-web-app-ui-v1 && pnpm catx:kids:feel-good:art:validate

# Deploy + verify
./scripts/buyer-stack-rebuild-apps.sh
./scripts/smoke-kids-premium-experience.sh
./scripts/smoke-categories-experience.sh
```
