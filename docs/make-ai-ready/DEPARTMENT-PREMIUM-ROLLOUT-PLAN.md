# Department premium rollout — 11 hubs, 11 moods, one playbook

All 11 departments now run the premium experience: hub + 10 L2 chapters each (121 premium pages), dynamic products via **UI → BFF (:8091) → Mock API (:8092) → Mongo (`products`, `category_mood_catalog`, `category_page_content`) → Elasticsearch rails**. No hard-coded products in the UI.

Furniture, Kids, and Beds were the original flagships (see `FURNITURE-PREMIUM-EXPERIENCE-PLAN.md`, `KIDS-PREMIUM-EXPERIENCE-PLAN.md`, `BEDS-PREMIUM-EXPERIENCE-PLAN.md`). The remaining eight departments landed in the eight-department rollout, one phase per department, on shared scaffolding:

- **Hero variant map** — `hub-hero-variants/{Layout}Hero.tsx`, registered in `hub-hero-variants/index.ts`.
- **Config-driven mosaic + rail** — `hubLayoutConfig.ts` keyed by `premiumHubLayout` (grid classes, tile label prefix, rail pill/glyph/shelf).
- **Premium registry** — `departmentPremiumRegistry.ts` maps `l1Code` → lock (design tokens, hub copy, 10 collection locks).
- **Mock repo** — `department-premium-configs.ts` + generic `validate-department-premium-phase{0,3,5}.ts` (`DEPT=<key>`), content locks feed the mood-catalog build and the content-seed patcher array.
- **Art** — `generate-<dept>-premium-art.mjs` → 22 SVGs each, validated by `validate-department-premium-art.mjs` (`DEPT=<key>`); departments are skipped in the generic art generator.
- **Smokes** — `smoke-<dept>-premium-experience.sh` wrappers over `smoke-department-premium-experience.sh`, plus per-dept assertions in `smoke-categories-experience.sh`.

## 11-way differentiation table

| Department (`l1Code`) | Layout | Mood / accent | Hero structure | Mosaic geometry | Tile labels | Signature shelf (ES query) | Art marker |
|---|---|---|---|---|---|---|---|
| Furniture - Home & Office | `editorial` | Warm amber `#b45309`, editorial calm | Full-bleed photo hero, legacy overlay | 3-col editorial grid, featured first tile | Numbered index + kind badge | Light accent shelf (`sofa`) | `furniture-premium-vignette` |
| Kids Exclusive | `playful` | Coral `#e8590c` storybook | Storybook panel hero | 5-col story grid, snap scroll rail | "Chapter 01–10" | "Story favourites" pill shelf (`soft toys`) | `kids-premium-play` |
| Beds & Mattresses | `serene` | Cool indigo/violet dusk `#6d28d9` | Full-bleed dusk banner (`__dusk`) | 2-col panoramic ritual grid | "Ritual 01–10" | Indigo "Rest edit" dark shelf (`mattress`) | `beds-premium-dusk` |
| Home & Living - Furnishings | `linen` | Teal daylight spa `#0f766e` | Fabric-wave bands + floating linen card | Full-width alternating layer bands | "Layer 01–10" | Woven "Spa edit" shelf (`bath`) | `living-premium-linen` |
| Kitchen & Dining | `market` | Herb green `#15803d`, market fresh | Chalkboard menu panel + produce still-life | 4-col compact menu cards, dotted rules | "Course 01–10" | Butcher-paper "Feast edit" shelf (`kitchen`) | `kitchen-premium-market` |
| Lighting | `glow` | WARM charcoal + gold `#b45309` | Dark lamp-glow hero, right-aligned copy | 3-col dark dimmer cards (art brightens on hover) | "Scene 01–10" | Candlelit "Golden hour" dark shelf (`lamp`) | `lighting-premium-glow` |
| Home Décor | `gallery` | Rose terracotta `#be123c` on warm paper | Matted-frame copy + framed-art wall | Framed exhibit tiles, mixed heights | "Exhibit 01–10" | Pedestal "Curated edit" shelf (`decor`) | `decor-premium-gallery` |
| Sports & Fitness | `stadium` | Teal→lime `#0d9488`, high energy | Diagonal split hero, motion stripes, italic type | Horizontal track-lane cards, 1-col stack | "Lane 01–10" | Dark scoreboard "Game night" shelf (`badminton`) | `sports-premium-stadium` |
| Home Appliances | `showroom` | Steel blue `#1d4ed8` on white | Centered copy over product podium + spec chips | 5-col compact spec cards, steel borders | "Unit 01–10" | Blueprint-grid "Smart utility" shelf (`stabilizer`) | `appliances-premium-showroom` |
| Spiritual \| Divine | `sanctum` | Saffron `#c2410c` on ivory | Symmetric arch panel + diya-glow row | 4-col arch-top offering tiles | "Offering 01–10" | Saffron silk "Quiet ritual" shelf (`incense`) | `spiritual-premium-sanctum` |
| Electronics | `pulse` | Navy near-black + cyan `#0284c7` | Circuit-board hero, neon edge glow, mono type | 4-col dark module cards, cyan corner brackets | "Module 01–10" | Gridline "Screen edit" dark shelf (`television`) | `electronics-premium-pulse` |

Palette separation: 5 light hubs (linen teal, market cream, gallery paper, showroom white, sanctum ivory) + editorial amber + kids coral; 3 dark hubs kept apart by temperature (beds cool indigo, lighting warm charcoal, electronics cool navy-cyan); 1 high-energy diagonal (stadium). No two layouts share hero structure or mosaic geometry.

> Note: the plan originally specified ES `q=led tv` for Electronics; the sample catalogue tokenizes that to zero organic hits, so the locked signature query is `television` (50 organic hits).

## Per-department commands

For each key in `living kitchen lighting decor sports appliances spiritual electronics`:

```bash
# Mock repo (buyer-web-app-api-local-mock)
pnpm catx:<dept>:p0:validate   # manifest + live mock/BFF rails + signature ES query
pnpm catx:<dept>:p3:validate   # 11 Mongo docs match lock copy + live BFF sample chapter
pnpm catx:<dept>:p5:validate   # every chapter primary rail >=12 own-L3 products

# UI repo (buyer-web-app-ui-v1)
pnpm catx:<dept>:art:generate  # 22 SVGs in the department's visual language
pnpm catx:<dept>:art:validate  # files + marker + version attribute

# Workspace root
./scripts/smoke-<dept>-premium-experience.sh
```

After content-lock or UI changes: reseed (`pnpm catx:mood:seed && pnpm catx:content:seed`), refresh the BFF cache (`POST /bff/v1/categories/refresh`), then `./scripts/buyer-stack-rebuild-apps.sh`.

## Verification status

- All 8 rollout departments pass phases 0/3/5, art validation, and their premium smokes.
- Furniture, kids, and beds smokes stayed green through the Phase 0 refactor and the full rollout (markup unchanged for those layouts).
- `./scripts/smoke-categories-experience.sh` now asserts hub layout markers, one premium chapter, PLP return bar, and phase 3/4/5 validators for every premium department.

Per-department addendums (SSR markers, art paths, regenerate commands): `CATEGORIES-EXPERIENCE-CATALOG.md`.
