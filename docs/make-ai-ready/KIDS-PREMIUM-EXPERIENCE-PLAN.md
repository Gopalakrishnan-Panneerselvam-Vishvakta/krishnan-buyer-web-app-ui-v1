# Kids Exclusive premium experience — enterprise redesign plan

**Status:** Phases 0–7 complete (2026-07-23). See `CATEGORIES-EXPERIENCE-CATALOG.md` § Kids Exclusive premium addendum.
**Scope:** L1 hub `kids-exclusive` + **10 L2 collection chapters** (kids-furniture … kids-bedding).  
**Out of scope (later):** Full L3 PLP redesign unless noted in Phase 6.  
**Data contract (unchanged):** UI → BFF → mock/API → **Mongo** (`products`, `category_mood_catalog`, `category_page_content`, `categories`) → **Elasticsearch** (search rails + signature query). No hard-coded product arrays in the UI.

**Design north star:** Enterprise-grade structure (trust, clarity, accessible density) with a **feel-good playful mood** — coral + sky palette, rounded “storybook” surfaces, joyful copy. Must **not** read as furniture premium (no amber editorial vignettes; no room-architect tone).

---

## Differentiation vs furniture & beds premium (three-way)

| Dimension | Furniture (`furniture-home-and-office`) | Kids (`kids-exclusive`) | Beds (`beds-and-mattresses`) |
|-----------|-------------------------------------------|-------------------------|------------------------------|
| Mood | Warm home, “rooms that work” | Playful, “little world” wonder | Dusk calm, “rest and recharge” |
| Palette | Amber `#b45309`, cream | Coral `#e8590c`, sky `#0ea5e9`, soft `#ffedd5` | Lavender `#6d28d9`, indigo `#312e81`, moonlight `#ede9fe` |
| Typography | Heavy editorial (800), tight tracking | Friendly bold (700), softer letter-spacing | Calm bold (700), airy leading, moonlit contrast |
| Hero | Split editorial + wood vignettes | **Storybook spread:** soft story page + illustrated panel (`premiumHubLayout: playful`) | **Full-bleed dusk banner:** night-sky SVG + centered copy (`premiumHubLayout: serene`) |
| Mosaic | 3-col + **wide featured** first tile | **Chapter tiles:** rounded story cards + soft chapter tabs | **2-col panoramic ritual cards** (16:6 art, slow fade hover) |
| Signature rail | ES `q=sofa` comfort edit | ES `q=kids` little world edit (existing theme) | ES `q=sleep` “Tonight's rest edit” on indigo shelf |
| SVG marker | `furniture-premium-vignette` | `kids-premium-play` | `beds-premium-dusk` |
| CSS scope | `[data-department-hub='furniture-home-and-office']` | `[data-department-hub='kids-exclusive']` | `[data-department-hub-layout='serene']` + `[data-department-hub='beds-and-mattresses']` |

Shared components stay one codebase; variation via **premium registry** + **L1-scoped CSS** + **art pack**.

---

## URLs in scope (11 experience pages)

| Page | Path |
|------|------|
| L1 hub | `/categories/kids-exclusive` |
| L2 | `/categories/kids-exclusive/{kids-furniture,soft-toys,kids-tableware,kids-storage,kids-room-decor,baby-care,kids-safety,kids-clothing-accessories,learning-and-play,kids-bedding}` |

**Route / resolver:** Same as CX — `[...slug]/page.tsx`, `DepartmentHubView`, `CategoryChapterTemplate`, mock `category-experience-resolver.ts`.

---

## Phase 0 — Decisions & inventory

**Goal:** Lock copy, collections, merchandising, and validation before visual rollout.

- [x] **Design system** — playful coral/sky, storybook tiles, `kids-premium-play` SVG style (Phase 4).
- [x] **10 L2 hero + feeling lines** — `kids/kidsPremiumLock.ts`.
- [x] **Signature rail** — Keep `theme-es-search` with `q=kids` (`KIDS_SIGNATURE_RAIL_LOCK`).
- [x] **Rail inventory** — 10 L2 chapters: primary rail ≥1 products on mock + BFF (validate live stack; target ≥12 in Phase 5).
- [x] **Premium registry** — `departmentPremiumRegistry.ts` (furniture + kids; no forked templates).

**Validate:** `cd buyer-web-app-api-local-mock && pnpm catx:kids:p0:validate` (stack up)

**Exit:** p0 validate green → Phase 3 Mongo + Phase 4 art next.

---

## Phase 1 — Premium L1 hub shell (~1 day)

**Goal:** Hub feels flagship and **distinct from furniture**.

**UI**

- [x] `premiumHub: true` on `themes/l1/kids-exclusive.theme.ts` wired to `kidsPremiumLock`.
- [x] `DepartmentHubView` / registry — mosaic feeling lines, trust line, mosaic headings.
- [x] `department-experience-tokens.css` — **kids-only** hub rules (rounded hero, sky accent stripe, storybook mosaic).

**Data**

- [x] `getCategoryExperiencePage(l1)` for mosaic; signature rail ES `kids`.

**Verify:** SSR `data-department-hub="kids-exclusive"`, `department-hub-hero--premium`, no furniture amber classes.

---

## Phase 2 — Premium L2 chapter template (~1 day)

**Goal:** All 10 chapters use elevated shared template; copy from lock + API.

**UI**

- [x] Premium chapter markers (`data-department-chapter-premium="kids-exclusive"`).
- [x] Dual CTAs, L3 representative shop link, related mosaic parity, empty states from lock.

**Data**

- [x] `getCategoryExperiencePage(l1, l2)` — rails from resolver (Mongo → ES).

**Verify:** Sample chapters `soft-toys`, `learning-and-play`, `baby-care` + smoke markers.

---

## Phase 3 — Mongo content & mood refresh (~1 day)

**Goal:** Premium words; rails stay dynamic.

- [x] `kids-premium-content-lock.ts` (sync UI lock).
- [x] Patches in `category-mood-catalog-build.ts`, `seed-category-page-content.ts`.
- [x] Reseed mood + page content; BFF cache refresh in smoke.
- [x] `pnpm catx:kids:p3:validate`

**Validate:** `pnpm catx:kids:p3:validate`

---

## Phase 4 — Premium SVG art pack (~1 day)

**Goal:** Play illustrations aligned to collections (not furniture vignettes).

- [x] `scripts/generate-kids-premium-art.mjs` → 22 files under `public/assets/categories-experience/kids-exclusive/`.
- [x] Skip `kids-exclusive` in `generate-department-experience-art.mjs` (like furniture).
- [x] `pnpm catx:kids:art:generate` / `catx:kids:art:validate`.

---

## Phase 5 — Merchandising hardening (~½ day)

**Goal:** No L1 product bleed on chapter rails; signature rail documented.

- [x] Confirm resolver uses page L3 descendants only for primary rails (shared `resolveCategoryRailProducts` — furniture Phase 5).
- [x] `validate-kids-premium-phase5.ts` — 10 chapters + hub signature search `q=kids`.

**Validate:** `pnpm catx:kids:p5:validate`

---

## Phase 6 — L3 / PLP polish (optional)

- [x] Representative L3 CTA paths (manifest leaves via `representativeL3Leaf` + shared chapter template).
- [x] `?plp=1` chapter return bar + scoped PLP accent (`data-department-plp-*='kids-exclusive'`).
- [x] Smoke: `./scripts/smoke-categories-experience.sh` (soft-toys L3 CTA + PLP return).

---

## Phase 7 — Hardening & docs (~½ day)

- [x] Update `CATEGORIES-EXPERIENCE-CATALOG.md` § Kids Exclusive premium addendum.
- [x] `./scripts/smoke-kids-premium-experience.sh`
- [x] Stack verified via `./scripts/buyer-stack-rebuild-apps.sh` (routine deploy after UI/mock changes).
- [x] Quick a11y pass: focus rings under `[data-department-premium-a11y='kids-exclusive']` (hub, chapter, mosaic, L3, PLP return).

---

## Validation & smoke

| Check | Command |
|-------|---------|
| Phase 0 | `pnpm catx:kids:p0:validate` |
| Phase 3 Mongo copy | `pnpm catx:kids:p3:validate` |
| Phase 4 art | `cd buyer-web-app-ui-v1 && pnpm catx:kids:art:validate` |
| Phase 5 merchandising | `pnpm catx:kids:p5:validate` |
| Full kids premium | `./scripts/smoke-kids-premium-experience.sh` (Phase 7) |
| Categories CX18 | `./scripts/smoke-categories-experience.sh` |
| Stack deploy | `./scripts/buyer-stack-rebuild-apps.sh` |

---

## Execution order (recommended)

```
Phase 0 → Phase 4 (art ∥ Phase 1 UI) → Phase 1 → Phase 2 → Phase 3 → Phase 5 → Phase 7 → Phase 6 optional
```

**Reference implementation:** `FURNITURE-PREMIUM-EXPERIENCE-PLAN.md` (patterns only — not visuals).

---

## Appendix — Key files

| Area | Path |
|------|------|
| UI lock | `buyer-web-app-ui-v1/.../kids/kidsPremiumLock.ts` |
| Registry | `buyer-web-app-ui-v1/.../departmentPremiumRegistry.ts` |
| Theme | `themes/l1/kids-exclusive.theme.ts` |
| Tokens | `department-experience-tokens.css` (kids-scoped blocks) |
| Mongo lock | `buyer-web-app-api-local-mock/scripts/kids-premium-content-lock.ts` (Phase 3) |
| Art | `scripts/generate-kids-premium-art.mjs` (Phase 4) |
| Smoke | `./scripts/smoke-kids-premium-experience.sh` (Phase 7) |

## Appendix A — L2 slugs (manifest)

`kids-furniture`, `soft-toys`, `kids-tableware`, `kids-storage`, `kids-room-decor`, `baby-care`, `kids-safety`, `kids-clothing-accessories`, `learning-and-play`, `kids-bedding`

## Appendix B — Validation commands (post rollout)

| Check | Command |
|-------|---------|
| Full kids premium | `./scripts/smoke-kids-premium-experience.sh` |
| Categories CX18 + kids | `./scripts/smoke-categories-experience.sh` |
| Phase 0 | `cd buyer-web-app-api-local-mock && pnpm catx:kids:p0:validate` |
| Phase 3 | `pnpm catx:kids:p3:validate` |
| Phase 5 | `pnpm catx:kids:p5:validate` |
| Phase 4 art | `cd buyer-web-app-ui-v1 && pnpm catx:kids:art:validate` |
