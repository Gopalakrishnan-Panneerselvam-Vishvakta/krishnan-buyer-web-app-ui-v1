# Beds & Mattresses premium experience — enterprise redesign (Phases 0–7 complete)

**Scope:** L1 hub `beds-and-mattresses` + **10 L2 collection chapters** (beds … bedroom-storage).
**Out of scope (later):** Full L3 PLP redesign unless noted in Phase 6.
**Data contract (unchanged):** UI → BFF → mock/API → **Mongo** (`products`, `category_mood_catalog`, `category_page_content`, `categories`) → **Elasticsearch** (search rails + signature query). No hard-coded product arrays in the UI.

**Design north star:** **"Sleep sanctuary" serene dusk** — enterprise-grade structure with a feel-good, wind-down mood. The hub should make you want to sleep well. Must **not** read as furniture premium (amber editorial) or kids premium (coral storybook). Only dark-mood premium hub in the family.

---

## Differentiation across the three premium departments

| Dimension | Furniture (`furniture-home-and-office`) | Kids (`kids-exclusive`) | Beds (`beds-and-mattresses`) |
|-----------|-------------------------------------------|-------------------------|------------------------------|
| Mood | Warm home, “rooms that work” | Playful, “little world” wonder | Dusk calm, “rest and recharge” |
| Palette | Amber `#b45309`, cream | Coral `#e8590c`, sky `#0ea5e9` | Lavender `#6d28d9`, indigo `#312e81`, moonlight `#ede9fe` |
| Hero | Split editorial + wood vignettes | Storybook spread (`playful`) | **Full-bleed dusk banner** — night-sky SVG, indigo veil, centered calm copy, soft glow CTA (`premiumHubLayout: 'serene'`) |
| Mosaic | 3-col + wide featured tile | 5-col chapter story cards | **2-col panoramic “rest ritual” cards** (16:6 art, roomy spacing, slow fade hover, “Ritual NN” labels) |
| Signature rail | ES `q=sofa` comfort edit | ES `q=kids` story favourites | ES `q=sleep` — **“Tonight's rest edit”** on an indigo-tinted dark shelf |
| SVG marker | `furniture-premium-vignette` | `kids-premium-play` | `beds-premium-dusk` |
| CSS scope | `[data-department-hub='furniture-home-and-office']` | `[data-department-hub='kids-exclusive']` | `[data-department-hub-layout='serene']` + `[data-department-chapter-premium='beds-and-mattresses']` |

Shared components stay one codebase; variation via **premium registry** + **`premiumHubLayout: 'serene'`** + scoped CSS + art pack. Furniture and kids pages stay visually unchanged.

---

## Phase 0 — Lock & inventory (done)

- `buyer-web-app-ui-v1/src/features/catalogue/department-experience/beds/bedsPremiumLock.ts`: `BEDS_PREMIUM_DESIGN` (dusk palette, "Your best sleep starts here", trust line, mosaic heading "Choose your ritual", empty copy "This shelf is tucked in for the night"), `BEDS_SIGNATURE_RAIL_LOCK` (ES `q=sleep`), `BEDS_PREMIUM_COLLECTIONS` (10 × heroTitle/feelingLine/mosaicTeaser/moodId).
- Registered in `departmentPremiumRegistry.ts` (`BedsPremiumCollectionLock` added to union).
- Validator: `pnpm catx:beds:p0:validate` (10 chapters, mock+BFF rail inventory, signature search).

## Phase 1 — Serene L1 hub (done)

- `premiumHubLayout` union extended with `'serene'` (`l1ThemeTypes.ts`, `DepartmentExperienceShell`); `beds-and-mattresses.theme.ts` sets `premiumHub: true`, `premiumHubLayout: 'serene'`, hub copy, CTA "Start winding down".
- `DepartmentHero.tsx` serene branch: full-bleed dusk banner (`department-hub-hero--serene`, `__dusk` night-sky img + indigo veil, centered copy, moonlit glow CTA).
- `SubsectionMosaic.tsx`: `department-collection-mosaic--serene` + `__ritual-grid` (2-col panoramic cards, `Ritual NN` labels). `DepartmentSignatureRail.tsx`: `--serene` indigo shelf, 🌙 badge + "Rest edit" pill.
- CSS under `[data-department-hub-layout='serene']` in `department-experience-tokens.css` (dusk gradients, glow shadows, slow transitions, reduced-motion guards). Kids chapter tabs stay kids-only.

## Phase 2 — Premium L2 chapters (done)

- Shared `CategoryChapterTemplate` premium path activates automatically via `premiumHub: true` + registry pack: `data-department-chapter-premium="beds-and-mattresses"`, dual CTAs, representative L3 shop link, related mosaic, tucked-in empty states.
- Beds-scoped chapter CSS: calm indigo hero band, lavender pill CTAs, 16:7 related art on dusk gradient.

## Phase 3 — Mongo content & mood refresh (done)

- `buyer-web-app-api-local-mock/scripts/beds-premium-content-lock.ts` synced with UI lock (hub copy incl. marker "eight good hours", 10 × rail labels + related search queries).
- Patched `category-mood-catalog-build.ts` (rail labels + secondary search) and `seed-category-page-content.ts` (`patchBedsPageContent`); reseeded 121 docs; BFF cache refreshed.
- Validator: `pnpm catx:beds:p3:validate` (11 docs, tone `rest`, BFF sample `mattresses`).

## Phase 4 — Dusk SVG art pack (done)

- `buyer-web-app-ui-v1/scripts/generate-beds-premium-art.mjs` → 22 SVGs under `public/assets/categories-experience/beds-and-mattresses/` (hub hero/tile + 10 × hero/bg): night-sky gradients, crescent moon, star fields, silhouetted beds/mattresses per collection. Marker `beds-premium-dusk`, `data-beds-premium-art="v1"`.
- Beds skipped in `generate-department-experience-art.mjs`; scripts `catx:beds:art:generate|validate`.

## Phase 5 — Merchandising hardening (done)

- Chapter rails use L3 descendants only (shared resolver — no L1 bleed). Validator `pnpm catx:beds:p5:validate`: 10 chapters ≥12 primary-rail products (actual 50–200), signature ES `q=sleep` organic total (777).
- Lock: hub signature rail stays `theme-es-search` `q=sleep` (not L1 mood primary).

## Phase 6 — L3 / PLP polish (done)

- Representative L3 CTAs via manifest leaves (shared template, `data-department-chapter-l3-cta`).
- `?plp=1` return bar with beds accent: `[data-department-plp-chapter-return='beds-and-mattresses']` — indigo left bar + lavender wash; scoped focus color on PLP wrapper.

## Phase 7 — Smoke, a11y, docs (done)

- `./scripts/smoke-beds-premium-experience.sh` (p0/p3/p5/art + hub serene markers + 3 sample chapters + PLP return + kids-tab leak guard); beds assertions added to `./scripts/smoke-categories-experience.sh`.
- A11y under `[data-department-premium-a11y='beds-and-mattresses']`, incl. **moonlight focus outlines** on the dark dusk hero and indigo rest shelf.
- Docs: this plan + Beds premium addendum in `CATEGORIES-EXPERIENCE-CATALOG.md`; kids plan differentiation table extended to three-way.
- Deploy: `./scripts/buyer-stack-rebuild-apps.sh` (furniture + kids smokes stay green).
