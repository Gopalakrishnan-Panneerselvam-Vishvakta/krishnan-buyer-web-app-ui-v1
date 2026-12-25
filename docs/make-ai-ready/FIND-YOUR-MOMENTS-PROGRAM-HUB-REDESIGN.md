# Find Your Moments — Program hub premium redesign plan

**Scope:** Redesign **`/moments`** (program tier only) so it reads as a **top-tier ecommerce destination** — editorial, tactile, and emotionally themed — while keeping the same **165 URLs**, BFF contracts, and manifest. Users should **feel each life moment in the grid before they click**, not only after they open an L1 hub.

**Status:** Plan (post XP0–XP20). **XP21 bento shipped then reverted** (layout regression). Retry only with Tailwind-native grid, not global bento CSS.  
**References:** [`FIND-YOUR-MOMENTS-EXPERIENCE-PLAN.md`](FIND-YOUR-MOMENTS-EXPERIENCE-PLAN.md) · [`DESIGN-PRINCIPLES.md`](buyer-web-app-ui-v1/docs/DESIGN-PRINCIPLES.md) · [`public/assets/moments/README.md`](buyer-web-app-ui-v1/public/assets/moments/README.md)

---

## 1. Vision

| Today | Target |
|--------|--------|
| Generic sky/rose program hero; 15 similar white cards with emoji + chip list | **Editorial program hero** + **15 immersive theme tiles** (each with its own gradient world, art, motion, and “mood sample”) |
| Chapter links as small pills | **Mini chapter mosaic per theme** (3–4 visible tiles + “+6 chapters”) matching L1 hub tile language |
| One layout density for all themes | **Bento grid** with intentional span sizes (featured themes larger) driven by **manifest order**, not business rules |
| Theme = accent color only | Theme = **palette + typography weight + texture + optional product peek** from L1 default mood |

**North-star references (patterns, not copy):** luxury department “shop by story” indexes, premium marketplace curated shops, Eythal **category index** (`/categories`) feel-good layers (gradients, mosaic, motion-safe hover).

**Non-goal:** Rebuild 150 L2 pages or change resolver/mood catalog — program hub consumes **existing tree + themes**; optional **light BFF enrichment** for preview SKUs only.

---

## 2. Gap analysis (current `/moments`)

| Area | Current (`MomentProgramHero` + `MomentProgramHub`) | L1 hub already has (reuse target) |
|------|------------------------------------------------------|-----------------------------------|
| Hero | Static gradient, stats, single CTA | `MomentL1Hero` — themed gradient, CTA, optional `imageUrl` |
| Theme expression | `cardGradient` + emoji + `--moment-accent` on chips | Full `l1/*.theme.ts` + mosaic tiles with kind badges |
| Grid | Uniform 2-column cards | `MomentChapterMosaic` — rounded-2xl, hover lift, kind tone |
| Premium cues | `rounded-sm`, flat rings | Design principles: `rounded-2xl/3xl`, frosted layers, soft shadow depth |
| Product tease | None on program hub | L1 `MomentSignatureRail` + rails — **optional** 1-row peek per theme on program |
| Emotional copy | Tagline from registry only | Add **momentFeeling** line per theme (see §4) |

**Core insight:** L1 hubs already deliver “experience by heart”; the program hub still looks like a **directory**. Redesign **imports L1 visual language upward**, not inventing a third system.

---

## 3. Experience principles (program tier)

1. **Feel first, catalog second** — Each grid cell is a **mini landing**: theme name, feeling sentence, visual atmosphere, one obvious “enter” action.
2. **Same content, richer container** — All 15 L1 + 10 chapters still come from `GET /bff/v1/moments/tree`; no new URLs.
3. **Theme integrity** — Use `getMomentTheme` / `getL1ExperienceTheme` tokens consistently; extend tokens once (§4), don’t hardcode per-card CSS in page.tsx.
4. **Progressive disclosure** — Default: 3 chapter tiles + hub CTA; expand on hover/focus (desktop) or tap “See all chapters” (mobile) to avoid 150 links in one viewport.
5. **Premium motion** — Hover: lift, accent ring, subtle gradient shift; `prefers-reduced-motion`: instant state change only.
6. **Performance** — No 15 parallel BFF page calls on SSR; previews from tree + optional single **program feed** endpoint (§6) or static inventory IDs from theme file.

---

## 4. Theme system extensions

Extend `MomentThemeTokens` in `themes/tokens.ts` (and each `themes/l1/*.theme.ts` where overrides exist):

| Token | Purpose |
|-------|---------|
| `momentFeeling` | One emotional line under tagline (“Tonight feels unhurried”) |
| `heroTexture` | CSS class or data-uri for dot-grid / grain overlay on tile |
| `tileArtUrl` | `/assets/moments/{l1Code}/tile.webp` with gradient fallback |
| `heroArtUrl` | Program grid **large tile** background (optional) |
| `ambientRgb` | `[r,g,b]` for blurred blob behind tile |
| `chipStyle` | `soft` \| `outline` \| `glass` — chapter pill variant per theme |
| `featuredRank` | 1–3 for bento large spans (default from `l1Order` in manifest) |

**Chapter micro-theme on program grid:** Reuse `chapterKindTone` + `chapterKindLabel` from L1 mosaic so **each chapter mini-tile** inside a theme card carries kind color (explore / category / need), not only L1 accent.

**CSS:** Add `moment-program-tokens.css` (parallel to `category-tokens.css`) with:

- `.moment-theme-tile` — base tile, `data-l1-code`, CSS variables `--moment-accent`, `--moment-ambient`
- `.moment-theme-tile--featured` — grid span 2×2 on lg
- `.moment-chapter-mini` — smaller sibling of mosaic tile

---

## 5. Page architecture (new layout)

```text
/moments
├── ProgramHeroPremium          ← full-bleed editorial (not generic sky/rose)
│     ├── eyebrow + H1 + subcopy
│     ├── social proof strip (15 themes · 150 chapters · curated rails)
│     ├── primary CTA → #themes-bento
│     └── optional rotating “moment of the day” (one L1 from manifest index by day)
├── MomentThemesBento           ← 15 themed cells (see §5.1)
├── MomentEditorialBand         ← “How it works” as 3 icon steps (not gray blurb)
├── OptionalProgramRails        ← 1–2 cross-theme product rows (“Trending across moments”)
└── ServiceStrip                ← keep
```

### 5.1 Bento grid spec (15 themes)

| Breakpoint | Layout |
|------------|--------|
| Mobile | 1 column; featured theme first full-width |
| `md` | 2 columns; featured spans 2 cols |
| `lg` | 12-column bento: **3 featured** tiles (4+4+4 or 6+6 alternating), remaining **12** in 3×4 or 4×3 |

**Each `MomentThemeTile` contains:**

1. **Atmosphere layer** — gradient + optional image + ambient blob (`aria-hidden`)
2. **Header** — icon or monogram, L1 name (link), `momentFeeling`, tagline
3. **Chapter preview row** — 3 `MomentChapterMiniTile` (explore + 2 non-explore by sortOrder) + badge “+7 more”
4. **Footer actions** — “Enter {shortName}” (hub) + ghost “Explore chapter” (default explore slug)
5. **Hover/focus** — accent border, `-translate-y-1`, shadow-lg, optional 3-product strip slide-up (**XP24**)

**Sort order:** Follow manifest `l1Order` (same as nav), not alphabetical — matches merchandising intent.

### 5.2 Program hero premium

Replace generic hero with:

- **Themed neutral base** + slow crossfade of **three** L1 gradients (CSS only, no JS required) OR single “Eythal moments” art from `public/assets/moments/program/hero.webp`
- Stats as **pill badges** (not plain dl)
- Secondary link: scroll to bento + link to `/categories`
- Maintain smoke hooks: `data-moment-program-hub`, `#moment-life-themes` → rename section id to `#moment-themes-bento` with alias id for backward-compatible smoke if needed

---

## 6. Data & API (minimal)

| Need | Source | Phase |
|------|--------|-------|
| L1 list + chapters | Existing `getMomentTree()` | XP21 |
| Theme tokens | Extended registry + l1 theme files | XP21 |
| Tile / hero images | `public/assets/moments/{l1Code}/` | XP23 (design) |
| 3 preview products per L1 | **Option A:** static `previewProductIds` in theme file · **Option B:** `GET /bff/v1/moments/program/previews` aggregating L1 default mood query (mock resolver) | XP24 |

Prefer **Option A** first (uses existing `moment_design_inventory` sample IDs per L1 explore mood) to avoid BFF churn.

---

## 7. Component map (implementation)

| Component | Responsibility |
|-----------|----------------|
| `MomentProgramHeroPremium` | Replaces `MomentProgramHero` |
| `MomentThemesBento` | Grid wrapper, featured spans from `featuredRank` |
| `MomentThemeTile` | Single L1 immersive cell |
| `MomentChapterMiniTile` | Reuses mosaic styling, smaller |
| `MomentEditorialBand` | 3-step how-it-works |
| `MomentProgramProductPeek` | Optional horizontal mini cards (XP24) |
| `moment-program-tokens.css` | Shared variables and motion |

**Refactor:** Deprecate body markup in `MomentProgramHub.tsx` by splitting into above; keep `data-moment-program-hub` on outer wrapper.

**Parity:** Extract shared tile primitives with `MomentChapterMosaic` (`MomentChapterTileBase`) to avoid drift.

---

## 8. Delivery phases (XP21–XP25)

### XP21 — Foundation & bento shell

- Extend theme tokens + registry defaults for all 15 L1 codes
- Add `moment-program-tokens.css`; import in `globals.css` or experience entry
- Implement `MomentThemesBento` + `MomentThemeTile` (gradient + copy + hub link only)
- Upgrade hero to `MomentProgramHeroPremium` (visual only)
- Update smoke: bento markers `data-moment-theme-tile="{l1Code}"`, preserve a11y landmarks

**Exit:** `/moments` shows 15 visually distinct bento tiles; Lighthouse CLS unchanged; smoke green.

### XP22 — Chapter feel inside each tile

- `MomentChapterMiniTile` ×3 per theme + “+N chapters”
- Reuse kind badges / tones from L1 mosaic
- Mobile: collapse to 2 mini tiles + “View all 10 chapters”
- Featured bento spans for top 3 manifest L1s

**Exit:** Every grid cell exposes chapter **kind + name** with theme-colored surfaces; keyboard navigable.

### XP23 — Photography & art direction

- Design delivers assets per `public/assets/moments/README.md`
- Wire `tileArtUrl` / optional video loop (muted, reduced-motion off)
- Fallback: existing gradient + monogram generator (category-index pattern)

**Exit:** ≥5 L1 tiles use real art; rest gradient fallback; design sign-off on program + 5 tiles.

### XP24 — Product peek (premium ecommerce cue)

- Theme-level `previewProductIds` or BFF program previews endpoint
- On tile hover/focus (desktop) or “Peek products” expander (mobile): 3 `ProductCard` thumbnails
- Respect `prefers-reduced-motion`; no autoplay carousels

**Exit:** At least 10/15 tiles show real product thumbnails from Mongo; smoke spot-check one tile has ≥1 product href.

### XP25 — Polish, perf, QA

- Optional `MomentProgramRails` (cross-moment trending — home `OneRowOneMood` pattern)
- Micro-interactions audit; contrast check on all gradients
- Expand smoke: all 15 tiles present, 3 featured spans in HTML at lg breakpoint (SSR class markers)
- Docs: update `FIND-YOUR-MOMENTS-EXPERIENCE-PLAN.md` §1 tier A + this doc status

**Exit:** Design + PM sign-off checklist complete; manual Lighthouse ≥80 on `/moments` in `cloud-prod`.

---

## 9. Acceptance criteria (summary)

| # | Criterion |
|---|-----------|
| 1 | User can distinguish all **15 themes at a glance** without reading body copy only |
| 2 | Each theme tile offers **≥1 chapter entry** that visually matches L1 mosaic language |
| 3 | Page matches **DESIGN-PRINCIPLES** (rounded-2xl+, motion-safe, 44px targets) |
| 4 | No new routes; SSR still uses **single** `getMomentTree()` for structure (previews optional) |
| 5 | `./scripts/smoke-moments.sh` extended and green |
| 6 | Stale Docker UI mitigated: rebuild UI `--no-cache` after token/grid changes |

---

## 10. Smoke & analytics hooks

| Hook | Use |
|------|-----|
| `data-moment-program-hub="find-your-moments"` | Keep |
| `data-moment-themes-bento` | Section wrapper |
| `data-moment-theme-tile="{l1Code}"` | Per L1 |
| `data-moment-theme-featured="{l1Code}"` | Featured bento cells |
| `data-moment-chapter-mini="{l1Code}/{slug}"` | Chapter previews |
| `#moment-themes-bento` | Primary in-page anchor (keep `#moment-life-themes` as duplicate id during transition) |

---

## 11. Roles & timeline (suggested)

| Role | XP21–22 | XP23 | XP24–25 |
|------|---------|------|---------|
| **Product** | Lock bento order, featured 3, copy for `momentFeeling` | Approve art brief | Sign-off |
| **Design** | Tile specs, token audit | 15× tile + program hero art | Hover/peek states |
| **Eng** | Components + CSS | Asset wiring | Previews + smoke |
| **Merch** | — | — | Optional preview SKU picks |

**Estimate:** 2–3 eng sprints (XP21–22 core UX; XP23–25 parallel with design).

---

## 12. Out of scope

- Changing L1/L2 page templates (already themed)
- New Mongo collections (unless XP24 Option B approved)
- Personalization / ML ranking on program hub
- Replacing emoji glyphs before art lands (emoji remain fallback until XP23)

---

## 13. Quick start for implementers

1. Read `MomentProgramHub.tsx`, `MomentChapterMosaic.tsx`, `MomentL1Hero.tsx`.
2. Add token fields in `themes/tokens.ts` + populate in `registry.ts` / `l1/*.theme.ts`.
3. Build `MomentThemeTile` in isolation in Storybook or `/moments` dev branch.
4. Swap `page.tsx` imports hero + bento; run `./scripts/buyer-stack-rebuild-apps.sh`.
5. Extend `scripts/smoke-moments.sh` for `data-moment-theme-tile` count = 15.

When XP21 ships, update the header of [`FIND-YOUR-MOMENTS-EXPERIENCE-PLAN.md`](FIND-YOUR-MOMENTS-EXPERIENCE-PLAN.md) with **XP21 in progress / done** and link this document.
