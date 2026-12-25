# Kids Exclusive — “Turn the page” mosaic premium redesign plan

**Target URL:** `http://localhost:3000/categories/kids-exclusive`  
**Section:** `SubsectionMosaic` → playful / storybook layout (`hubLayout: 'playful'`)  
**Status:** 📋 Plan only — implementation follows approval  
**Builds on:** `KIDS-PREMIUM-EXPERIENCE-PLAN.md` (Phases 0–7 complete), new premium hero (2026-07-24)

**Goal:** Redesign the 10-chapter mosaic (“Turn the page”) to an **enterprise-grade premium** feel that still reads **warm, safe, and joyful for babies and kids** — borrowing homepage visual grammar (white cards on grey, lift-hover, pastel frames, editorial rhythm) without copying furniture amber editorial.

---

## 1. Diagnosis — why today feels flat

What renders now (`SubsectionMosaic` + `[data-department-hub-layout='playful']`):

```
section.department-collection-mosaic--storybook   (transparent on grey ✓)
├── .department-themes-lead--storybook            “Turn the page” + subtitle
└── ul.department-collection-mosaic__story-grid   5×2 at xl (10 equal tiles)
    └── .department-postcard--storybook × 10
        ├── art-frame — same peach→sky gradient for every tile
        ├── img — correct per-slug `-bg.svg` but small + uniform frame
        └── body — “Chapter 01”, name, feeling line, sky arrow
```

| Gap | Homepage reference | Kids mosaic today |
|-----|-------------------|-------------------|
| **Per-tile personality** | `ShopByRoom` — unique pastel wash + accent per room | Same gradient frame on all 10 tiles |
| **Premium depth** | `DealCardsRow` — ring + inset highlight + lift shadow | Flat white card, light shadow only |
| **Art treatment** | Product/room tiles — centered icon, breathing room, soft frame | 5:4 art band feels cramped; icons float similarly |
| **Enterprise hierarchy** | Section eyebrow + squiggle + numbered editorial rows | Chapter label is good; typography weight uneven |
| **Motion (restrained)** | `.room-drift`, hover `-translate-y-1.5` | Hover lift exists but no art zoom / glow |
| **Grey canvas** | Sections on `--surface-muted` (#eaeded) | Fixed ✓ (hub shell transparent) |

**Key unlock:** All **10 distinct collection SVGs already exist** (`collections/{slug}-bg.svg`). The gap is **presentation CSS + optional art refresh**, not missing assets.

---

## 2. Design north star — “Storybook Luxe”

A single cohesive concept that merges three proven patterns:

| Layer | Borrow from | Kids adaptation |
|-------|-------------|-----------------|
| **Canvas** | Homepage `ShopCardsGrid` / grey shell | Tiles as individual white cards on `#eaeded`; no mosaic wrapper box |
| **Tile frame** | Furniture Editorial Luxe | Soft coral/sky hairline ring, inset highlight, 6px hover lift, warm glow (not gold) |
| **Art well** | Homepage `ShopByRoom` | Per-chapter **pastel wash** + centered SVG (`object-contain`), gentle art zoom on hover |
| **Label language** | Existing storybook + hero chips | “Chapter 01” + emoji glyph badge matching hero quick-jump |
| **Copy** | `kidsPremiumLock.ts` feeling lines | Keep locked one-liners — they already feel parent-friendly |
| **Motion** | Homepage `.room-drift` (optional) | 2–3 decorative dots in art well only; honour `prefers-reduced-motion` |

**Tone checklist (parents + kids):**

- Rounded corners (1.375–1.5rem) — soft, not sharp corporate
- Coral `#e8590c` + sky `#0ea5e9` accents — never furniture amber
- High contrast body text (`#1e293b` / `#475569`) — readable at a glance
- No dark/navy shelves (that’s electronics `pulse`); keep light and airy
- Emoji glyphs only in small badges — not oversized cartoon clutter

---

## 3. Target tile anatomy (one card)

```
┌─────────────────────────────────────┐
│  [🧸]                    Chapter 02 │  ← glyph badge (tl) + micro-label (tr)
│                                     │
│         ╭─────────────────╮         │
│         │  unique -bg.svg │         │  ← per-slug SVG, object-contain, max-h
│         ╰─────────────────╯         │  ← pastel wash unique per slug
│                                     │
├─────────────────────────────────────┤
│  Soft Toys                          │  ← bold name
│  Huggable friends for nap time…     │  ← feeling line (locked copy)
│                              ( → )  │  ← coral/sky outline arrow, fills on hover
└─────────────────────────────────────┘
```

**CSS scope:** `[data-department-hub-layout='playful'] .department-collection-mosaic--storybook .department-postcard--storybook`  
**New modifier (optional):** `.department-postcard--storybook-luxe` for smoke-safe differentiation

---

## 4. Grid layout — keep 5×2, add optional bento accent

**Default (recommended):** keep existing grid — predictable for 10 chapters:

```
xl: grid-cols-5  →  2 rows × 5 columns
lg: grid-cols-3
sm: grid-cols-2
```

**Optional enhancement (Phase 2b):** spotlight two “anchor chapters” without breaking count:

| Tile | Slug | Span | Rationale |
|------|------|------|-----------|
| 1 | `soft-toys` | `sm:col-span-2` on row 1 | Emotional entry — most browsed kids category |
| 9 | `learning-and-play` | `sm:col-span-2` on row 2 | Educational trust signal for parents |

Remaining 8 tiles stay single-column. **Only enable if visual QA shows balance** — otherwise stay uniform 5×2.

---

## 5. Ten SVG images — slug mapping & art direction

All paths: `public/assets/categories-experience/kids-exclusive/collections/{slug}-bg.svg`  
Resolved in UI via `collectionTileBgUrl('kids-exclusive', slug)`.

| # | Slug | Display name | Emoji (hero chip) | SVG subject (current / target) | Pastel wash (proposed) |
|---|------|--------------|-------------------|-------------------------------|------------------------|
| 01 | `kids-furniture` | Kids Furniture | 🪑 | Desk + stool vignette | `#fff7ed` → `#fef3c7` (warm peach) |
| 02 | `soft-toys` | Soft Toys | 🧸 | Plush lion / huggable friend | `#fdf2f8` → `#fce7f3` (blush) |
| 03 | `kids-tableware` | Kids Tableware | 🍽️ | Bowl + cup set | `#ecfdf5` → `#d1fae5` (mint) |
| 04 | `kids-storage` | Kids Storage | 📦 | Toy bin / shelf unit | `#f0f9ff` → `#e0f2fe` (sky) |
| 05 | `kids-room-decor` | Kids Room Decor | 🌈 | Cloud + star mobile | `#faf5ff` → `#ede9fe` (lavender) |
| 06 | `baby-care` | Baby Care | 🍼 | Bottle + gentle essentials | `#fff1f2` → `#ffe4e6` (rose milk) |
| 07 | `kids-safety` | Kids Safety | 🛡️ | Shield + check | `#ecfeff` → `#cffafe` (calm cyan) |
| 08 | `kids-clothing-accessories` | Accessories | 🎒 | Backpack + add-ons | `#fffbeb` → `#fef9c3` (sunshine) |
| 09 | `learning-and-play` | Learning & Play | 🧩 | Blocks / puzzle pieces | `#eff6ff` → `#dbeafe` (learning blue) |
| 10 | `kids-bedding` | Kids Bedding | 🛏️ | Pillow + blanket nest | `#f8fafc` → `#e2e8f0` (cloud grey) |

**Art status today:** 22/22 SVG files present and validated (`pnpm catx:kids:art:validate`).  
**Phase 4 refresh (optional):** if QA finds icons too similar, regenerate `-bg.svg` only with stronger silhouettes per row above — keep `kids-premium-play` marker and `data-kids-premium-art="v1"`.

---

## 6. Homepage patterns to reuse (concrete)

| Homepage component | File | What we steal |
|--------------------|------|---------------|
| Room tiles | `HomeExtraWidgets.tsx` → `ShopByRoom` | Per-tile pastel background, subtle motion, centered illustration |
| Deal cards | `HomeExtraWidgets.tsx` → `DealCardsRow` | `ring-1 ring-black/5`, alternating tone frames, hover lift |
| Mood row | `OneRowOneMood.tsx` | Numbered editorial rhythm, pill masthead above grid |
| Section chrome | `globals.css` + `ceTokens` | `--surface-muted` canvas, eyebrow uppercase tracking |
| Carousel (mobile only) | `ScrollCarousel.tsx` | Optional: horizontal snap row below heading on `< sm` if 5×2 feels tight |

**Do not fork** home components into the department tree — port **CSS patterns** into `department-experience-tokens.css` under `[data-department-hub-layout='playful']`.

---

## 7. Implementation phases

### Phase 0 — Lock (½ day)

- [ ] Approve **Storybook Luxe** concept + uniform 5×2 grid (or bento option)
- [ ] Approve per-slug pastel wash table (§5)
- [ ] Confirm feeling lines stay from `kidsPremiumLock.ts` (no copy churn)
- [ ] Decide: art refresh yes/no after Phase 1 visual QA

**Exit:** sign-off on this doc → Phase 1 starts

---

### Phase 1 — CSS “Storybook Luxe” tile skin (~1 day)

**Files:** `department-experience-tokens.css` only (no JSX change required initially)

- [ ] Add `.department-postcard--storybook-luxe` styles (or extend `--storybook`):
  - Per-slug washes via `[data-collection-slug='soft-toys']` on `<li>` (requires small JSX hook in Phase 1b)
  - Hairline border `color-mix(coral 18%, sky 12%, #e2e8f0)`
  - Inset top highlight + dual shadow (peach + sky, lighter than furniture gold)
  - Art frame: taller ratio (`4/3` → `1/1` or `5/4` kept), `object-contain` padding `1rem`
  - Hover: `translateY(-5px)`, art `scale(1.04)`, arrow fill coral
- [ ] Glyph badge top-left (CSS `::before` with data attr **or** JSX span in Phase 1b)
- [ ] Section lead: widen orange→sky underline; tighten subtitle spacing to match hero
- [ ] `prefers-reduced-motion`: disable art zoom / lift

**Validate:** visual QA on `:3000/categories/kids-exclusive`; compare side-by-side with furniture Editorial Luxe + homepage Shop By Room

---

### Phase 1b — JSX data hooks (~½ day)

**Files:** `SubsectionMosaic.tsx` (playful branch only)

- [ ] Add `data-collection-slug={collection.slug}` on `<li>` for per-tile CSS
- [ ] Add optional `department-postcard__glyph` span using shared glyph map from `KidsQuickJumpChips.tsx` (extract to `kidsChapterGlyphs.ts` to avoid duplication)
- [ ] Apply luxe modifier class when `hubLayout === 'playful'`

**Guardrail:** do not rename existing smokes classes (`department-postcard--storybook`, `department-collection-mosaic--storybook`)

---

### Phase 2 — Grid polish (~½ day)

- [ ] Tune gap: `gap-3` mobile / `gap-4` desktop (match furniture luxe density)
- [ ] Optional bento spans for soft-toys + learning-and-play (feature-flag in `hubLayoutConfig.ts` or kids lock)
- [ ] Mobile: evaluate 2-col vs horizontal snap — implement only if 2-col feels cramped in QA

---

### Phase 3 — SVG art refresh (optional, ~1 day)

**Only if Phase 1 QA shows icons feel repetitive**

- [ ] Update art generator templates per §5 subject column
- [ ] Regenerate `collections/*-bg.svg` (10 files)
- [ ] Run `pnpm catx:kids:art:validate` + `./scripts/smoke-kids-premium-experience.sh` Phase 4

---

### Phase 4 — Smoke + catalog (~½ day)

- [ ] Extend `smoke-kids-premium-experience.sh`:
  - `department-postcard--storybook-luxe` (or assert `data-collection-slug` on all 10 tiles)
  - Each slug’s `-bg.svg` href present in SSR HTML
- [ ] Addendum in `CATEGORIES-EXPERIENCE-CATALOG.md` § Kids mosaic luxe
- [ ] Run `./scripts/buyer-stack-rebuild-apps.sh`

---

## 8. Guardrails

- **No fake products** — mosaic stays collection navigation only
- **No furniture amber** — coral/sky palette only on kids hub
- **Keep smokes byte-compatible** — do not remove `department-postcard--storybook` / `--playful` class strings
- **Grey canvas** — mosaic section wrapper stays transparent (no white island)
- **Accessibility** — focus-visible ring (coral/sky), contrast on feeling lines ≥ 4.5:1, reduced motion
- **Buyer stack** — rebuild after UI/CSS changes per workspace rule

---

## 9. Success criteria (acceptance)

1. All **10 tiles** show a **distinct** centered SVG on a **unique pastel wash**
2. Section reads **premium enterprise** (depth, typography, hover) but **feel-good for parents/kids** (soft, rounded, warm)
3. Visual parity with homepage quality: white cards on grey, lift-hover, clear hierarchy
4. Hero chapter chips + mosaic tiles share the **same emoji glyph** per slug
5. Smokes green; no regression on other 10 department hubs

---

## 10. Quick reference — files touched (implementation)

| File | Change |
|------|--------|
| `department-experience-tokens.css` | Storybook Luxe tile + lead styles |
| `SubsectionMosaic.tsx` | `data-collection-slug`, glyph badge, luxe class |
| `kidsChapterGlyphs.ts` (new) | Shared slug → emoji map |
| `hubLayoutConfig.ts` | Optional bento span config |
| `public/.../collections/*-bg.svg` | Optional Phase 3 art refresh |
| `scripts/smoke-kids-premium-experience.sh` | New markers |
| `CATEGORIES-EXPERIENCE-CATALOG.md` | Doc addendum |

---

**Next step:** Review this plan → on approval, implement **Phase 1 + 1b** first (CSS + JSX hooks, no art regen), then QA before optional Phase 3 SVG refresh.
