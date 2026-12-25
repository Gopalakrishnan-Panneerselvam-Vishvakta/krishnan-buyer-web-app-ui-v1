# Furniture hub — “home-page feel” creative redesign plan

**Target URL:** `http://localhost:3000/categories/furniture-home-and-office` (composition rolls to all 11 L1 hubs).
**Status:** ✅ Complete (2026-07-24) — Phases 0–5 shipped to all 11 department hubs. Builds on `FURNITURE-PREMIUM-EXPERIENCE-PLAN.md`.
**Goal:** Make the L1 department hub feel as rich, warm, and “shoppable” as the home page — without forking the home code and without any fake product data.

> **Scope decision (confirmed):** roll the home-feel composition (rails, quick-jump, spotlight, story band, band rhythm) to **all 11 departments**; include the trust/story band; **reuse existing generated SVG art**.
>
> **Hero note:** the other 10 departments already ship bespoke, media-rich heroes (`LinenHero`, `MarketHero`, `GlowHero`, `GalleryHero`, `StadiumHero`, `ShowroomHero`, `SanctumHero`, `PulseHero`, `SereneHero`, `PlayfulHero` — each uses real `hubHeroBg` art). **Only furniture’s `editorial` layout still renders the `🛋` emoji panel.** So the Phase 1 hero fix is scoped to **`EditorialHero`** (furniture + the non-premium fallback); the bespoke heroes are left intact.

---

## 1. Diagnosis — why the hub doesn’t feel like home

What renders today for this URL (`DepartmentHubView.tsx`):

```
main.department-experience--hub  (space-y-10, single white stack)
├── DepartmentBreadcrumbs
├── DepartmentHero          → EditorialHero  (split grid; RIGHT PANEL = 🛋 emoji at text-8xl)
├── SubsectionMosaic        → 10 collection postcards
└── DepartmentSignatureRail → 5 products from one ES search (q="sofa")
```

The home page (`HomePageContent.tsx`) stacks ~16 sections with a deliberate rhythm.

| Gap | Home page | Furniture hub today |
|-----|-----------|---------------------|
| **Hero** | Real media carousel + gradient overlay + 2 side spotlight cards (`HeroCarousel.tsx`, `lg:grid-cols-[1.55fr_1fr]`) | Giant `🛋` emoji on a flat pastel panel (`EditorialHero.tsx`, `theme.iconGlyph`) |
| **Product density** | Products high up: Trending + New Arrivals rails (`ScrollCarousel`) | One 5-item rail, at the very bottom |
| **Section rhythm** | Alternating `bg-[var(--surface-muted)]` / `bg-white` bands, `py-8` | Uniform white `space-y-10` |
| **Surface vocabulary** | `rounded-3xl` pastel frames, lift-hover, `.room-drift` / `.occasion-float` motion | Flat `rounded-xl`, minimal motion |
| **Wayfinding** | Department strip pills, shop-by-room tiles | Only the 10-tile mosaic |
| **Story / trust** | `EythalStoryBand`, `SavingsBand` promise cards | None |

**Key unlock:** the hub already calls `getCategoryExperiencePage('furniture-home-and-office')`, whose response (`CategoryExperiencePageResponse`) carries **`rails: CategoryExperienceRailView[]`** (each with real `products: PlpProductsPageView`), **`l3Children: CategoryLeafChipView[]`**, and **`moodProfile`** — all live catalogue data we currently throw away. We can build home-grade richness from data we’re already fetching.

---

## 2. Design north star

Keep the shipped **warm-amber** identity (`#b45309` / `#fef3c7`, `department-experience-tokens.css`) and layer on the home page’s **visual grammar**:

- **Band rhythm** — alternate warm-neutral and white bands with generous `py-8`/`py-10` vertical rhythm (no double horizontal padding; rely on the hub’s `max-w-[1600px]` shell).
- **Surface tiers** (from home): utility = `rounded-sm/xl bg-white shadow-sm ring-1 ring-black/5`; editorial = `rounded-2xl/3xl` + amber-tinted gradient frame + `hover:-translate-y-1` lift.
- **Real imagery first** — replace the hero emoji with a media collage; lead with product rails.
- **Human copy** — reuse the locked furniture voice (`furniturePremiumLock.ts`: “Rooms that work as hard as you do”, per-collection feeling lines).
- **Motion, restrained** — reuse existing globals (`.room-drift`, `.occasion-float`) sparingly; honor `prefers-reduced-motion`.
- **Tokens only** — pull brand colors from CSS vars / theme tokens; never hardcode hex in JSX.

---

## 3. Target composition (top → bottom)

New/changed blocks in **bold**. Every section reuses an existing home pattern and live data.

| # | Section | Reuses (home pattern) | Data source | New? |
|---|---------|----------------------|-------------|------|
| 1 | Breadcrumbs | — | — | keep |
| 2 | **Editorial media hero** | `HeroStoryGrid` (media + 2 spotlight cards, `1.55fr/1fr`) | theme + top mosaic tiles / rail hero product | **redesign** |
| 3 | **Quick-jump collection pills** | `DepartmentStrip` pill rail | mosaic `collections` (already in view) | **new** |
| 4 | Mosaic “Choose your room” | restyle tiles → `rounded-3xl` pastel + lift + drift | `subsections` (unchanged) | restyle |
| 5 | **Live product rails** | `TrendingRow` / `NewArrivalsRow` (`ScrollCarousel`) | `experience.rails[].products` (live) | **new** |
| 6 | **Collection spotlight pair** | `CategorySpotlightPair` (two overlay banners) | 2 hero collections | **new** |
| 7 | Signature rail | restyle card → home mood-row feel | ES search (unchanged) | restyle |
| 8 | **“Why Eythal furniture” story band** | `EythalStoryBand` promise cards | static locked copy | **new (opt.)** |

Passing `experience.rails` / `l3Children` down requires threading them from `page.tsx` → `DepartmentHubView` (both already have `experiencePage` in scope).

---

## 4. Guardrails

- **No fake products.** Rails come from `experience.rails[].products`; if empty, the section returns `null` (like `DepartmentSignatureRail` does today). Graceful degradation, never placeholders.
- **Don’t break smokes.** `hubLayoutConfig.ts` warns editorial/playful/serene class strings are asserted by furniture/kids/beds smokes — **do not rename them**. New sections get **new** class names + **new** smoke assertions.
- **Furniture-scoped first.** Gate new sections behind the furniture theme (or a `theme.hubComposition` flag) so the other 10 departments are visually unchanged until we opt them in.
- **Buyer-stack rule.** After any UI/BFF/mock change, run `./scripts/buyer-stack-rebuild-apps.sh` (no manual Docker restart) and confirm `:8092` / `:8091` / `:3000` health.
- **A11y / SSR** — keep `data-department-*` landmarks, labelled sections, amber-CTA contrast, reduced-motion.

---

## 5. Phased delivery

### Phase 0 — Data threading + composition flag
- Thread `experiencePage.rails` and `l3Children` from `[...slug]/page.tsx` into `DepartmentHubView` props.
- Add optional `hubComposition?: 'classic' | 'home-feel'` to the furniture theme (default `home-feel` for furniture only).
- **No visual change yet.** Verify existing smoke + build stay green.

### Phase 1 — Editorial media hero (biggest win)
- New `MediaEditorialHero` variant in `hub-hero-variants/` (register in `hub-hero-variants/index.ts` + `hubLayoutConfig`).
- Layout mirrors `HeroStoryGrid`: `lg:grid-cols-[1.55fr_1fr]` — left = amber-overlay media card with eyebrow/tagline/title/subtitle/trust + primary+secondary CTAs; right = two stacked spotlight cards linking to the top-2 collections.
- Replace the `🛋` emoji panel; use `MediaImage` + existing `collectionTileBgUrl` / hero bg art.
- Keep `data-department-hero`/`-layout` attributes; add new class `department-hub-hero--editorial-media`.
- Smoke: assert the new hero marker; keep the old assertion path for non-furniture.

### Phase 2 — Quick-jump pills + mosaic restyle ✅ (shipped 2026-07-24)
- [x] `DepartmentHubQuickJump.tsx` — home-style wayfinding pill rail above the mosaic, one chip per collection, accent-tinted hover. Renders on **all 11 hubs**; playful/kids keeps its own `KidsQuickJumpChips`. Marker: `data-department-quick-jump="{l1Code}"`.
- [x] Furniture mosaic warmth bump (furniture-scoped): rounder tiles (`1.375rem`), warm amber art-frame wash, amber hover ring. Bespoke layouts untouched; all `department-collection-mosaic--*` markers preserved.
- Verified: rebuild + all categories-experience smokes green; quick-jump present on furniture & lighting; kids chapter tabs intact.

### Phase 3 — Live product rails (density) ✅ (shipped 2026-07-24)
- [x] `DepartmentHubProductRails.tsx` renders `experiencePage.rails[].products` via `ScrollCarousel` (home Trending/New Arrivals feel: fixed-width `ProductCard` items, accent eyebrow + title/subtitle + "See all"). Placed between mosaic and signature rail.
- [x] `rails` threaded `page.tsx → DepartmentHubView`. Empty rails skipped; whole block omitted when nothing is live (`null`). Soft panel band (`bg-slate-50/70` rounded) for home-style rhythm.
- [x] Markers: `data-department-hub-rails="{l1Code}"`, `data-department-hub-rail="{rail.id}"`.
- Verified on furniture: 1 live rail (`mood-primary` "Curated collections") with **24 real catalogue product cards**; hero/mosaic/quick-jump/signature + all smoke markers intact; all categories-experience smokes green.

### Phase 4 — Spotlight pair + story band ✅ (shipped 2026-07-24)
- [x] `DepartmentHubSpotlightPair.tsx` — dual overlay banner (`lg:grid-cols-2`) featuring **mid-list collections** (indices 2–3, so they don't echo the hero side cards); amber gradient overlay + white pill CTA. Marker `data-department-hub-spotlight="{l1Code}"`. Placed after the product rails.
- [x] `DepartmentHubStoryBand.tsx` — closing “Why shop {department} on Eythal” trust band (home `EythalStoryBand` feel): centered lede + 4 promise cards (delivery, quality, 7-day returns, secure checkout) with accent-tinted inline-SVG icons. Generic copy → works for all 11. Marker `data-department-hub-story="{l1Code}"`.
- Signature rail restyle **deferred**: it already ships the home mood-row card look (rounded-2xl, ring, lift-hover) and carries smoke-asserted `department-signature-rail--{layout}` markers — not worth the risk for marginal gain.
- Verified: rebuild + all categories-experience smokes green; spotlight + story band render on furniture with markers intact.

**Hub order now:** breadcrumbs → media hero → quick-jump pills → mosaic → live product rails → spotlight pair → signature rail → trust/story band.

### Phase 5 — Polish, docs, rollout ✅ (shipped 2026-07-24)
- [x] Reduced-motion (`prefers-reduced-motion` disables hero/spotlight image transforms) + focus-visible outlines on quick-jump chips and spotlight tiles (`department-experience-tokens.css`).
- [x] `CATEGORIES-EXPERIENCE-CATALOG.md` — new **CX3+ Home-feel hub composition** addendum (all 11 hubs, markers, order) + this plan's statuses.
- [x] Smokes extended: `smoke-categories-experience.sh` asserts spotlight/story + quick-jump (kids → chapter tabs) on **all 11**; `smoke-furniture-premium-experience.sh` asserts media hero + rails + spotlight + story.
- [x] Full rebuild (`buyer-stack-rebuild-apps.sh`) — all 11 hubs green (`home-feel composition`); furniture premium smoke green.
- **Rollout:** composition is unconditional (data-driven, self-hiding), so all 11 departments already carry it — no per-department flag needed.

---

## 6. Files likely to change

| Concern | Files |
|---------|-------|
| Route data threading | `src/app/categories/[...slug]/page.tsx` |
| Hub composition | `department-experience/DepartmentHubView.tsx` |
| Hero | `hub-hero-variants/` (new `MediaEditorialHero.tsx` + `index.ts`), `hubLayoutConfig.ts`, `DepartmentHero.tsx` |
| New sections | `DepartmentHubQuickJump.tsx`, `DepartmentHubProductRails.tsx`, `DepartmentHubSpotlightPair.tsx`, `DepartmentHubStoryBand.tsx` (new) |
| Mosaic restyle | `SubsectionMosaic.tsx`, `department-experience-tokens.css` |
| Theme flag / copy | `themes/l1/furniture-home-and-office.theme.ts`, `furniture/furniturePremiumLock.ts` |
| Styling | `department-experience-tokens.css` |
| Smokes | `scripts/smoke-furniture-premium-experience.sh`, `scripts/smoke-categories-experience.sh` |

---

## 7. Open decisions (please confirm)

1. **Scope** — furniture-only first (recommended), or roll the “home-feel” composition to all 11 departments now?
2. **Story band** — include the “Why Eythal furniture” trust band (Phase 4), or keep the hub purely shopping-focused?
3. **Hero media** — use existing generated SVG vignettes/backgrounds, or should we source/generate new furniture hero art?
