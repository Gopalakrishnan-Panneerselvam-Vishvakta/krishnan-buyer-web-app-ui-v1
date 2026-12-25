# Shop By Categories — Experience catalog (CX0 lock)

**Status:** CX0–CX18 **done** + **Electronics L1** (11th department) wired through taxonomy → sample SKUs → experience.
**Scope:** 11 L1 departments × 10 L2 collections = **121 experience nodes** (122 URLs incl. `/categories` index). L3 leaf PLPs (~1050) keep the classic PLP.
**Source of truth:** Mongo `categories` (`source: excel-v1`) → committed inventory `data/catalogue/category-inventory-full.json` → manifest `fixtures/categories-experience/categories-experience-v1.manifest.json`.
**Plan:** [`SHOP-BY-CATEGORIES-EXPERIENCE-PLAN.md`](SHOP-BY-CATEGORIES-EXPERIENCE-PLAN.md)

## Commands (mock-api)

```bash
pnpm catx:manifest:export     # rebuild manifest from committed inventory
pnpm catx:manifest:validate   # invariants + drift check vs inventory
pnpm catx:mood:seed / validate
pnpm catx:content:seed / validate
pnpm catx:bff:tree:validate   # BFF L1+L2 paths vs manifest (CX18)
pnpm catx:bff:crawl -- --sample 12 --hubs
pnpm vitest run tests/categories-experience-manifest.test.ts
# workspace root:
./scripts/smoke-categories-experience.sh
```

## Manifest invariants (validated)

- Exactly **11 L1** (`kind: department`) and **110 L2** (`kind: collection`), 10 per L1.
- Codes: L2 code = `{l1Code}--{slug}`; `moodId` = code; `themeId` = L1 code (inherited).
- Paths: canonical `/categories/{l1Slug}` and `/categories/{l1Slug}/{l2Slug}` — no URL changes.
- Every L2 carries non-empty **`l3Codes[]`** (its leaf categories, typically 8–15 each; 1050 total) — the default `primaryQuery` target for CX13 mood rails.

## Theme lock — 11 departments

| # | `l1Code` | Name | Tone | Accent | Feel |
|---|----------|------|------|--------|------|
| 1 | `furniture-home-and-office` | Furniture - Home & Office | `warm` | `#b45309` amber | Open-plan room panorama, feel-good v2 |
| 2 | `kids-exclusive` | Kids Exclusive | `playful` | `#e8590c` coral | Playroom panorama, feel-good v2 |
| 3 | `beds-and-mattresses` | Beds & Mattresses | `rest` | `#6d28d9` lavender | Calm night blues, rest & recharge |
| 4 | `home-and-living-furnishings` | Home & Living - Furnishings | `calm` | `#0f766e` teal | Soft textile pastels, layered comfort |
| 5 | `kitchen-and-dining` | Kitchen & Dining | `fresh` | `#15803d` herb green | Fresh green/citrus, gather & feast |
| 6 | `lighting` | Lighting | `glow` | `#b45309` gold | Warm glow on deep slate, luminous |
| 7 | `home-decor` | Home Décor | `curated` | `#be123c` terracotta | Styled shelf corners, feel-good v2 |
| 8 | `sports-and-fitness` | Sports & Fitness | `active` | `#0d9488` teal/lime | Warm-up track motion, feel-good v2 |
| 9 | `home-appliances` | Home Appliances | `focus` | `#1d4ed8` steel blue | Quiet utility panorama, feel-good v2 |
| 10 | `spiritual-divine` | Spiritual \| Divine | `serene` | `#c2410c` saffron | Morning altar panorama, feel-good v2 |
| 11 | `electronics` | Electronics | `tech` | `#0284c7` sky | Connected desk panorama, feel-good v2 |

## Locked 11 × 10 tree (121 nodes)

### Furniture - Home & Office (`furniture-home-and-office`) — **premium flagship** (feel-good v2 Phases 0–8 complete)

Sofas (`sofas`, 15 L3) · Seating (`seating`, 15 L3) · Tables (`tables`, 15 L3) · TV Units (`tv-units`, 15 L3) · Wardrobes (`wardrobes`, 15 L3) · Cabinets & Storage (`cabinets-and-storage`, 15 L3) · Office Furniture (`office-furniture`, 15 L3) · Outdoor Furniture (`outdoor-furniture`, 15 L3) · Entryway Furniture (`entryway-furniture`, 15 L3) · Furniture Accessories (`furniture-accessories`, 15 L3)

**Premium flag:** `premiumHub: true` + `premiumHubLayout: 'editorial'` on `themes/l1/furniture-home-and-office.theme.ts` — feel-good open-plan rooms aligned with home shell (`#eaeded` canvas, `--brand-accent` CTAs; honey amber `#b45309` inside SVG art and room washes only). Lock: `furniture/furniturePremiumLock.ts` · Plans: `FURNITURE-HUB-FEEL-GOOD-REDESIGN-PLAN.md` (active) · `FURNITURE-PREMIUM-EXPERIENCE-PLAN.md` (prior editorial rollout) · Content lock: `furniture-premium-content-lock.ts`.

**Feel-good redesign (Phases 0–8 — 2026-07):** Approved hub section stack + home token mapping in `furniturePremiumLock.ts`:
- `FURNITURE_HUB_SECTION_STACK` (7 sections: open-plan room hero → room-band spotlight duo → walk-through-rooms strip → comfort-forward rails → room moments editorial pair → signature comfort rail → settle-in confidence band)
- `FURNITURE_HOME_ALIGNMENT` (`feel-good-v2`, page canvas `#eaeded`, brand accent CTA tokens, room accent `#b45309`)
- `FURNITURE_ROOM_BAND_SPOTLIGHT_DUO` (living zone / work zone → `hero-spot-*.svg`, Phase 2)
- `FURNITURE_SETTLE_PROMISES` + `FURNITURE_SETTLE_CONFIDENCE_BAND` (Phase 5 — replaces generic story band)
- `skipHubMosaic: true`, `walkThroughRoomsLinkLabel: 'Walk through the rooms'`, `feelGoodHub: true`
- Validate UI lock: `pnpm catx:furniture:feel-good:p0:validate`

**SSR markers (feel-good v2):** `data-furniture-feel-good-hub="feel-good-v2"`, `data-furniture-feel-good-focus-stack`, `data-furniture-feel-good-mosaic-skip="1"`, `data-furniture-open-plan-room-hero`, `data-furniture-room-band-spotlight-duo`, `data-furniture-walk-through-rooms-strip`, `id="furniture-walk-rooms"`, `data-furniture-feel-good-rails`, `data-furniture-feel-good-spotlight`, `data-furniture-feel-good-signature-rail`, `department-signature-rail--comfort-feel-good`, `data-furniture-feel-good-settle-in-confidence`, `data-department-premium-a11y`, `data-department-chapter-premium`, `data-department-plp-chapter-return`. **No hub mosaic** on feel-good branch.

**Art paths** (`public/assets/categories-experience/furniture-home-and-office/` — ~34 SVGs):

| Asset | Path |
|-------|------|
| L1 hub hero (open-plan room panorama) | `hero-bg.svg` |
| L1 room-band spotlight duo (Phase 2) | `hero-spot-living-zone.svg`, `hero-spot-work-zone.svg` |
| L1 tile fallback | `tile-bg.svg` |
| L2 chapter art | `collections/{slug}-bg.svg` |
| L2 chapter hero (Mongo `hero.imageUrl`) | `collections/{slug}-hero.svg` |
| L2 walk-through-rooms strip icon (feel-good Phase 2) | `collections/{slug}-icon.svg` |

Regenerate: `cd buyer-web-app-ui-v1 && pnpm catx:furniture:art:generate` · Validate: `pnpm catx:furniture:art:validate` · Markers: `furniture-premium-vignette`, `furniture-feel-good-art-v2`, `furniture-feel-good-tile-v2`, `furniture-feel-good-icon-v2`  
Detail: `FURNITURE-HUB-FEEL-GOOD-REDESIGN-PLAN.md` · Smoke: `./scripts/smoke-furniture-premium-experience.sh` · Validators: `pnpm catx:furniture:p{0,3,5}:validate`

### Kids Exclusive (`kids-exclusive`) — **premium flagship** (feel-good v2 Phases 0–8 complete)

Kids Furniture (`kids-furniture`, 9 L3) · Soft Toys (`soft-toys`, 9 L3) · Kids Tableware (`kids-tableware`, 9 L3) · Kids Storage (`kids-storage`, 9 L3) · Kids Room Decor (`kids-room-decor`, 9 L3) · Baby Care (`baby-care`, 9 L3) · Kids Safety (`kids-safety`, 9 L3) · Kids Clothing Accessories (`kids-clothing-accessories`, 9 L3) · Learning & Play (`learning-and-play`, 9 L3) · Kids Bedding (`kids-bedding`, 9 L3)

**Premium flag:** `premiumHub: true` + `premiumHubLayout: 'playful'` on `themes/l1/kids-exclusive.theme.ts` — feel-good playroom panorama aligned with home shell (`#eaeded` canvas, `--brand-accent` CTAs; coral `#e8590c` + sky `#e0f2fe` inside SVG art and secondary pills only). Lock: `kids/kidsPremiumLock.ts` · Plans: `KIDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md` (active) · `KIDS-PREMIUM-EXPERIENCE-PLAN.md` (prior storybook rollout) · Content lock: `kids-premium-content-lock.ts`.

**Feel-good redesign (Phases 0–8 — 2026-07):** Approved hub section stack + home token mapping in `kidsPremiumLock.ts`:
- `KIDS_HUB_SECTION_STACK` (7 sections: playroom panorama hero → story-spread spotlight duo → bubble-trail chapter strip → wonder-forward rails → little moments editorial pair → signature little-world rail → growing-with-confidence band)
- `KIDS_HOME_ALIGNMENT` (`feel-good-v2`, page canvas `#eaeded`, brand accent CTA tokens, wonder accent `#e8590c`)
- `KIDS_STORY_SPREAD_SPOTLIGHT_DUO` (snuggle corner / creative play → `hero-spot-*.svg`, Phase 2)
- `KIDS_GROWING_PROMISES` + `KIDS_GROWING_CONFIDENCE_BAND` (Phase 5 — replaces generic story band)
- `skipHubMosaic: true`, `storyTrailLinkLabel: 'Follow the story trail'`, `feelGoodHub: true`
- Validate UI lock: `pnpm catx:kids:feel-good:p0:validate`

**SSR markers (feel-good v2):** `data-kids-feel-good-hub="feel-good-v2"`, `data-kids-feel-good-focus-stack`, `data-kids-feel-good-mosaic-skip="1"`, `data-kids-playroom-panorama-hero`, `data-kids-story-spread-spotlight-duo`, `data-kids-bubble-trail-chapter-strip`, `id="kids-story-trail"`, `data-kids-feel-good-rails`, `data-kids-feel-good-spotlight`, `data-kids-feel-good-signature-rail`, `department-signature-rail--playful-feel-good`, `data-kids-feel-good-growing-confidence`, `data-department-premium-a11y`, `data-department-chapter-premium`, `data-department-plp-chapter-return`. **No hub mosaic** on feel-good branch.

**Art paths** (`public/assets/categories-experience/kids-exclusive/` — ~34 SVGs):

| Asset | Path |
|-------|------|
| L1 hub hero (playroom panorama) | `hero-bg.svg` |
| L1 story-spread spotlight duo (Phase 2) | `hero-spot-snuggle-corner.svg`, `hero-spot-creative-play.svg` |
| L1 tile fallback | `tile-bg.svg` |
| L2 chapter art | `collections/{slug}-bg.svg` |
| L2 chapter hero (Mongo `hero.imageUrl`) | `collections/{slug}-hero.svg` |
| L2 bubble-trail chapter icon (feel-good Phase 2) | `collections/{slug}-icon.svg` |

Regenerate: `cd buyer-web-app-ui-v1 && pnpm catx:kids:art:generate` · Validate: `pnpm catx:kids:art:validate` · Markers: `kids-premium-play`, `kids-feel-good-art-v2`, `kids-feel-good-tile-v2`, `kids-feel-good-icon-v2`  
Detail: `KIDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md` · Smoke: `./scripts/smoke-kids-premium-experience.sh` · Validators: `pnpm catx:kids:p{0,3,5}:validate` · `pnpm catx:kids:feel-good:p0:validate`

### Beds & Mattresses (`beds-and-mattresses`) — **premium flagship** (Phases 0–7 complete)
Beds (`beds`, 10 L3) · Mattresses (`mattresses`, 10 L3) · Storage Beds (`storage-beds`, 10 L3) · Sofa Cum Beds (`sofa-cum-beds`, 10 L3) · Bunk & Loft Beds (`bunk-and-loft-beds`, 10 L3) · Bed Frames & Bases (`bed-frames-and-bases`, 10 L3) · Kids & Baby Beds (`kids-and-baby-beds`, 10 L3) · Bed Accessories (`bed-accessories`, 10 L3) · Mattress Accessories (`mattress-accessories`, 10 L3) · Bedroom Storage (`bedroom-storage`, 10 L3)

**Premium flag:** `premiumHub: true` + `premiumHubLayout: 'serene'` on `themes/l1/beds-and-mattresses.theme.ts` — feel-good daybreak rest aligned with home shell (`#eaeded` canvas, `--brand-accent` CTAs). Lock: `beds/bedsPremiumLock.ts` · Plans: `BEDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md` (active) · `BEDS-PREMIUM-EXPERIENCE-PLAN.md` (prior dusk rollout)

**Feel-good redesign (Phase 0 lock — 2026-07):** Approved hub section stack + home token mapping in `bedsPremiumLock.ts`:
- `BEDS_HUB_SECTION_STACK` (7 sections: hero grid → quick strip → mosaic → rails → editorial → signature → rest assured)
- `BEDS_HOME_ALIGNMENT` (`feel-good-v2`, page canvas `#eaeded`, brand accent CTA tokens, sleep accent `#38bdf8`)
- `BEDS_REST_HERO_SIDE_TILES` (mattresses + beds → `hero-side-*.svg`, Phase 1)
- `BEDS_REST_PROMISES` + `BEDS_REST_ASSURED_BAND` (Phase 5 — replaces generic story band)
- `featuredMosaicSlug: mattresses`, `quickStripLabel`, `feelGoodHub: true`
- Validate UI lock: `pnpm catx:beds:feel-good:p0:validate`

**SSR markers (current):** `data-beds-feel-good-hub="feel-good-v2"`, `data-beds-rest-hero-grid`, `department-hub-hero__rest-grid`, `hero-side-mattresses.svg` / `hero-side-beds.svg`, `data-department-hub-layout="serene"`, `department-collection-mosaic--serene` (3-col ritual bento), `department-signature-rail--serene`, `data-department-chapter-premium`, `data-department-plp-chapter-return`, `data-department-premium-a11y`.

**Art paths** (`public/assets/categories-experience/beds-and-mattresses/`):

| Asset | Path |
|-------|------|
| L1 hub hero (daybreak banner) | `hero-bg.svg` |
| L1 hero side promos (Phase 1) | `hero-side-mattresses.svg`, `hero-side-beds.svg` |
| L1 tile fallback | `tile-bg.svg` |
| L2 mosaic + chapter art | `collections/{slug}-bg.svg` |
| L2 chapter hero (Mongo `hero.imageUrl`) | `collections/{slug}-hero.svg` |
| L2 quick rest strip icon (feel-good Phase 2) | `collections/{slug}-icon.svg` |

Regenerate: `cd buyer-web-app-ui-v1 && pnpm catx:beds:art:generate` · Validate: `pnpm catx:beds:art:validate` · Marker: `beds-premium-dusk`  
Detail: `BEDS-PREMIUM-EXPERIENCE-PLAN.md` · Feel-good: `BEDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md` · Smoke: `./scripts/smoke-beds-premium-experience.sh`

### Home & Living - Furnishings (`home-and-living-furnishings`) — **premium flagship** (eight-department rollout)
Bedding (`bedding`, 9 L3) · Bath Linen (`bath-linen`, 9 L3) · Curtains & Window (`curtains-and-window`, 9 L3) · Cushions & Covers (`cushions-and-covers`, 9 L3) · Rugs & Carpets (`rugs-and-carpets`, 9 L3) · Bathroom Accessories (`bathroom-accessories`, 9 L3) · Storage & Organization (`storage-and-organization`, 9 L3) · Hardware & Fittings (`hardware-and-fittings`, 9 L3) · Table Linen (`table-linen`, 9 L3) · Laundry & Utility (`laundry-and-utility`, 9 L3)

**Premium flag:** `premiumHub: true` + `premiumHubLayout: 'linen'` on `themes/l1/home-and-living-furnishings.theme.ts` — airy daylight spa: fabric-band hero with floating linen card, full-width alternating "Layer 01–10" bands, woven "spa edit" shelf. Lock: `living/livingPremiumLock.ts` · Content lock: `living-premium-content-lock.ts`.  
**SSR markers:** `data-department-hub-layout="linen"`, `department-hub-hero--linen` (`__linen` block), `department-collection-mosaic__linen-bands`, `department-postcard__linen-label`, `department-signature-rail--linen`, `data-department-chapter-premium`, `data-department-plp-chapter-return`, `data-department-premium-a11y`.  
Regenerate: `cd buyer-web-app-ui-v1 && pnpm catx:living:art:generate` · Validate: `pnpm catx:living:art:validate` · Marker: `living-premium-linen`  
Validators: `pnpm catx:living:p{0,3,5}:validate` · Smoke: `./scripts/smoke-living-premium-experience.sh`

**Feel-good v2 (in progress):** `LIVING-HUB-FEEL-GOOD-REDESIGN-PLAN.md` · Lock: `living/livingPremiumLock.ts` · `feelGoodHub: true`, `feelGoodHubVersion: feel-good-v2`, `chooseLayersLinkLabel`, `skipHubMosaic: true`  
**Target hub stack (6 sections):** spa hero grid → quick layer strip → everyday picks rails → layer editorial pair → signature spa rail → layer confidence band  
**Home alignment:** `#eaeded` canvas · `--brand-accent` CTAs · white card shells · `--department-accent` `#0f766e` as secondary spa wash only  
Validate: `pnpm catx:living:feel-good:p0:validate`

### Kitchen & Dining (`kitchen-and-dining`) — **premium flagship** (eight-department rollout)
Cookware (`cookware`, 9 L3) · Dinnerware (`dinnerware`, 9 L3) · Teaware & Drinkware (`teaware-and-drinkware`, 9 L3) · Baking (`baking`, 9 L3) · Containers & Carriers (`containers-and-carriers`, 9 L3) · Bar Glasses (`bar-glasses`, 9 L3) · Kitchen Cleaning (`kitchen-cleaning`, 9 L3) · Kitchen Tools (`kitchen-tools`, 9 L3) · Serveware (`serveware`, 9 L3) · Kitchen Linen (`kitchen-linen`, 9 L3)

**Premium flag:** `premiumHub: true` + `premiumHubLayout: 'market'` on `themes/l1/kitchen-and-dining.theme.ts` — fresh market menu: chalkboard split hero with produce still-life, 4-col "Course 01–10" menu cards with dotted rules, butcher-paper "feast edit" shelf. Lock: `kitchen/kitchenPremiumLock.ts` · Content lock: `kitchen-premium-content-lock.ts`.  
**SSR markers:** `data-department-hub-layout="market"`, `department-hub-hero--market` (`__market` block, dark chalk panel gets its own focus rule), `department-collection-mosaic__menu-grid`, `department-postcard__course-label`, `department-signature-rail--market`, `data-department-chapter-premium`, `data-department-plp-chapter-return`, `data-department-premium-a11y`.  
Regenerate: `cd buyer-web-app-ui-v1 && pnpm catx:kitchen:art:generate` · Validate: `pnpm catx:kitchen:art:validate` · Marker: `kitchen-premium-market`  
Validators: `pnpm catx:kitchen:p{0,3,5}:validate` · Smoke: `./scripts/smoke-kitchen-premium-experience.sh`

### Lighting (`lighting`) — **premium flagship** (eight-department rollout)
Chandeliers (`chandeliers`, 8 L3) · Pendant Lights (`pendant-lights`, 8 L3) · Ceiling Lights (`ceiling-lights`, 8 L3) · Wall Lights (`wall-lights`, 8 L3) · Table Lamps (`table-lamps`, 8 L3) · Floor Lamps (`floor-lamps`, 8 L3) · Bulbs & Tubes (`bulbs-and-tubes`, 8 L3) · Strip & Cabinet Lighting (`strip-and-cabinet-lighting`, 8 L3) · Outdoor & Solar Lighting (`outdoor-and-solar-lighting`, 8 L3) · Decorative Lighting (`decorative-lighting`, 8 L3)

**Premium flag:** `premiumHub: true` + `premiumHubLayout: 'glow'` on `themes/l1/lighting.theme.ts` — golden hour: WARM charcoal dark hub (vs beds' cool indigo) with lamp-glow hero, 3-col "Scene 01–10" dimmer cards whose art brightens on hover, candlelit "golden hour" shelf. Lock: `lighting/lightingPremiumLock.ts` · Content lock: `lighting-premium-content-lock.ts`.  
**SSR markers:** `data-department-hub-layout="glow"`, `department-hub-hero--glow` (`__glow` block), `department-collection-mosaic__glow-grid`, `department-postcard__scene-label`, `department-signature-rail--glow`, dark-focus a11y rule `.department-hub-hero--glow a:focus-visible`, `data-department-chapter-premium`, `data-department-plp-chapter-return`, `data-department-premium-a11y`.  
Regenerate: `cd buyer-web-app-ui-v1 && pnpm catx:lighting:art:generate` · Validate: `pnpm catx:lighting:art:validate` · Marker: `lighting-premium-glow`  
Validators: `pnpm catx:lighting:p{0,3,5}:validate` · Smoke: `./scripts/smoke-lighting-premium-experience.sh`

### Home Décor (`home-decor`) — **premium flagship** (feel-good v2 Phases 0–8 complete)
Wall Decor (`wall-decor`, 8 L3) · Clocks & Mirrors (`clocks-and-mirrors`, 8 L3) · Candles & Fragrance (`candles-and-fragrance`, 8 L3) · Artificial Plants & Flowers (`artificial-plants-and-flowers`, 8 L3) · Vases & Planters (`vases-and-planters`, 8 L3) · Tabletop Decor (`tabletop-decor`, 8 L3) · Festive Decor (`festive-decor`, 8 L3) · Soft Decor Accents (`soft-decor-accents`, 8 L3) · Decorative Storage (`decorative-storage`, 8 L3) · Garden Decor (`garden-decor`, 8 L3)

**Premium flag:** `premiumHub: true` + `premiumHubLayout: 'gallery'` on `themes/l1/home-decor.theme.ts` — feel-good styled shelf aligned with home shell (`#eaeded` canvas, `--brand-accent` CTAs). Lock: `decor/decorPremiumLock.ts` · Plans: `DECOR-HUB-FEEL-GOOD-REDESIGN-PLAN.md` (active) · `DEPARTMENT-PREMIUM-ROLLOUT-PLAN.md` (prior gallery rollout) · Content lock: `decor-premium-content-lock.ts`.

**Feel-good redesign (Phases 0–8 — 2026-07):** Approved hub section stack + home token mapping in `decorPremiumLock.ts`:
- `DECOR_HUB_SECTION_STACK` (7 sections: style shelf hero → frame spotlight duo → browse-corners strip → fresh styling rails → curated editorial pair → signature curated rail → style confidence band)
- `DECOR_HOME_ALIGNMENT` (`feel-good-v2`, page canvas `#eaeded`, brand accent CTA tokens, curated accent `#be123c`)
- `DECOR_FRAME_SPOTLIGHT_DUO` (dress the wall / style the surface → `hero-spot-*.svg`, Phase 2)
- `DECOR_STYLE_PROMISES` + `DECOR_STYLE_CONFIDENCE_BAND` (Phase 5 — replaces generic story band)
- `skipHubMosaic: true`, `browseCornersLinkLabel: 'Browse your corners'`, `feelGoodHub: true`
- Validate UI lock: `pnpm catx:decor:feel-good:p0:validate`

**SSR markers (feel-good v2):** `data-decor-feel-good-hub="feel-good-v2"`, `data-decor-feel-good-focus-stack`, `data-decor-feel-good-mosaic-skip="1"`, `data-decor-style-shelf-hero`, `data-decor-frame-spotlight-duo`, `data-decor-browse-corners-strip`, `id="home-decor-browse-corners"`, `data-decor-feel-good-rails`, `data-decor-feel-good-spotlight`, `data-decor-feel-good-signature-rail`, `department-signature-rail--gallery-feel-good`, `data-decor-feel-good-style-confidence`, `data-department-premium-a11y`, `data-department-chapter-premium`, `data-department-plp-chapter-return`. **No hub mosaic** on feel-good branch.

**Art paths** (`public/assets/categories-experience/home-decor/` — ~34 SVGs):

| Asset | Path |
|-------|------|
| L1 hub hero (style shelf panorama) | `hero-bg.svg` |
| L1 frame spotlight duo (Phase 2) | `hero-spot-dress-the-wall.svg`, `hero-spot-style-the-surface.svg` |
| L1 tile fallback | `tile-bg.svg` |
| L2 chapter art | `collections/{slug}-bg.svg` |
| L2 chapter hero (Mongo `hero.imageUrl`) | `collections/{slug}-hero.svg` |
| L2 browse-corners strip icon (feel-good Phase 2) | `collections/{slug}-icon.svg` |

Regenerate: `cd buyer-web-app-ui-v1 && pnpm catx:decor:art:generate` · Validate: `pnpm catx:decor:art:validate` · Markers: `decor-premium-gallery`, `decor-feel-good-art-v2`, `decor-feel-good-tile-v2`  
Detail: `DECOR-HUB-FEEL-GOOD-REDESIGN-PLAN.md` · Smoke: `./scripts/smoke-decor-premium-experience.sh`

### Sports & Fitness (`sports-and-fitness`) — **premium flagship** (feel-good v2 Phases 0–8 complete)
Outdoor & Adventure (`outdoor-and-adventure`, 9 L3) · Fitness & Yoga (`fitness-and-yoga`, 9 L3) · Team Sports (`team-sports`, 9 L3) · Racket Sports (`racket-sports`, 9 L3) · Indoor Games (`indoor-games`, 9 L3) · Water Sports (`water-sports`, 9 L3) · Cycling (`cycling`, 9 L3) · Sports Shoes (`sports-shoes`, 9 L3) · Sports Apparel (`sports-apparel`, 9 L3) · Sports Accessories (`sports-accessories`, 9 L3)

**Premium flag:** `premiumHub: true` + `premiumHubLayout: 'stadium'` on `themes/l1/sports-and-fitness.theme.ts` — feel-good warm-up track aligned with home shell (`#eaeded` canvas, `--brand-accent` CTAs). Lock: `sports/sportsPremiumLock.ts` · Plans: `SPORTS-HUB-FEEL-GOOD-REDESIGN-PLAN.md` (active) · `DEPARTMENT-PREMIUM-ROLLOUT-PLAN.md` (prior stadium rollout) · Content lock: `sports-premium-content-lock.ts`.

**Feel-good redesign (Phases 0–8 — 2026-07):** Approved hub section stack + home token mapping in `sportsPremiumLock.ts`:
- `SPORTS_HUB_SECTION_STACK` (7 sections: warm-up track hero → play spotlight duo → pick-your-gear strip → fresh field rails → match-day editorial pair → signature game day rail → move confidence band)
- `SPORTS_HOME_ALIGNMENT` (`feel-good-v2`, page canvas `#eaeded`, brand accent CTA tokens, active accent `#0d9488`)
- `SPORTS_PLAY_SPOTLIGHT_DUO` (train at home / rally ready → `hero-spot-*.svg`, Phase 2)
- `SPORTS_MOVE_PROMISES` + `SPORTS_MOVE_CONFIDENCE_BAND` (Phase 5 — replaces generic story band)
- `skipHubMosaic: true`, `pickYourGearLinkLabel: 'Pick your gear'`, `feelGoodHub: true`
- Validate UI lock: `pnpm catx:sports:feel-good:p0:validate`

**SSR markers (feel-good v2):** `data-sports-feel-good-hub="feel-good-v2"`, `data-sports-feel-good-focus-stack`, `data-sports-feel-good-mosaic-skip="1"`, `data-sports-warm-up-track-hero`, `data-sports-play-spotlight-duo`, `data-sports-pick-your-gear-strip`, `id="sports-pick-your-gear"`, `data-sports-feel-good-rails`, `data-sports-feel-good-spotlight`, `data-sports-feel-good-signature-rail`, `department-signature-rail--stadium-feel-good`, `data-sports-feel-good-move-confidence`, `data-department-premium-a11y`, `data-department-chapter-premium`, `data-department-plp-chapter-return`. **No hub mosaic** on feel-good branch.

**Art paths** (`public/assets/categories-experience/sports-and-fitness/` — ~34 SVGs):

| Asset | Path |
|-------|------|
| L1 hub hero (warm-up track panorama) | `hero-bg.svg` |
| L1 play spotlight duo (Phase 2) | `hero-spot-train-at-home.svg`, `hero-spot-rally-ready.svg` |
| L1 tile fallback | `tile-bg.svg` |
| L2 chapter art | `collections/{slug}-bg.svg` |
| L2 chapter hero (Mongo `hero.imageUrl`) | `collections/{slug}-hero.svg` |
| L2 pick-your-gear strip icon (feel-good Phase 2) | `collections/{slug}-icon.svg` |

Regenerate: `cd buyer-web-app-ui-v1 && pnpm catx:sports:art:generate` · Validate: `pnpm catx:sports:art:validate` · Markers: `sports-premium-stadium`, `sports-feel-good-art-v2`, `sports-feel-good-tile-v2`, `sports-feel-good-icon-v2`  
Detail: `SPORTS-HUB-FEEL-GOOD-REDESIGN-PLAN.md` · Smoke: `./scripts/smoke-sports-premium-experience.sh`

### Home Appliances (`home-appliances`) — **premium flagship** (feel-good v2 Phases 0–8 complete)
Large Appliances (`large-appliances`, 10 L3) · Kitchen Appliances (`kitchen-appliances`, 10 L3) · Small Appliances (`small-appliances`, 10 L3) · Home Care (`home-care`, 10 L3) · Cooling & Air Treatment (`cooling-and-air-treatment`, 10 L3) · Laundry & Garment Care (`laundry-and-garment-care`, 10 L3) · Water Solutions (`water-solutions`, 10 L3) · Dishwashers (`dishwashers`, 10 L3) · Personal Care Appliances (`personal-care-appliances`, 10 L3) · Appliance Accessories (`appliance-accessories`, 10 L3)

**Premium flag:** `premiumHub: true` + `premiumHubLayout: 'showroom'` on `themes/l1/home-appliances.theme.ts` — feel-good quiet utility aligned with home shell (`#eaeded` canvas, `--brand-accent` CTAs; steel blue `#1d4ed8` inside SVG art and spec pills only). Lock: `appliances/appliancesPremiumLock.ts` · Plans: `APPLIANCES-HUB-FEEL-GOOD-REDESIGN-PLAN.md` (active) · `DEPARTMENT-PREMIUM-ROLLOUT-PLAN.md` (prior showroom rollout) · Content lock: `appliances-premium-content-lock.ts`.

**Feel-good redesign (Phases 0–8 — 2026-07):** Approved hub section stack + home token mapping in `appliancesPremiumLock.ts`:
- `APPLIANCES_HUB_SECTION_STACK` (7 sections: quiet utility hero → power spotlight duo → browse-the-floor strip → quiet picks rails → utility editorial pair → signature smart utility rail → run confidence band)
- `APPLIANCES_HOME_ALIGNMENT` (`feel-good-v2`, page canvas `#eaeded`, brand accent CTA tokens, steel blue art accent `#1d4ed8`)
- `APPLIANCES_POWER_SPOTLIGHT_DUO` (cool the room / morning counter → `hero-spot-*.svg`, Phase 2)
- `APPLIANCES_RUN_PROMISES` + `APPLIANCES_RUN_CONFIDENCE_BAND` (Phase 5 — replaces generic story band)
- `skipHubMosaic: true`, `browseTheFloorLinkLabel: 'Browse the floor'`, `feelGoodHub: true`
- Validate UI lock: `pnpm catx:appliances:feel-good:p0:validate`

**SSR markers (feel-good v2):** `data-appliances-feel-good-hub="feel-good-v2"`, `data-appliances-feel-good-focus-stack`, `data-appliances-feel-good-mosaic-skip="1"`, `data-appliances-quiet-utility-hero`, `data-appliances-power-spotlight-duo`, `data-appliances-browse-the-floor-strip`, `id="appliances-browse-floor"`, `data-appliances-feel-good-rails`, `data-appliances-feel-good-spotlight`, `data-appliances-feel-good-signature-rail`, `department-signature-rail--showroom-feel-good`, `data-appliances-feel-good-run-confidence`, `data-department-premium-a11y`, `data-department-chapter-premium`, `data-department-plp-chapter-return`. **No hub mosaic** on feel-good branch.

**Art paths** (`public/assets/categories-experience/home-appliances/` — ~34 SVGs):

| Asset | Path |
|-------|------|
| L1 hub hero (quiet utility panorama) | `hero-bg.svg` |
| L1 power spotlight duo (Phase 2) | `hero-spot-cool-the-room.svg`, `hero-spot-morning-counter.svg` |
| L1 tile fallback | `tile-bg.svg` |
| L2 chapter art | `collections/{slug}-bg.svg` |
| L2 chapter hero (Mongo `hero.imageUrl`) | `collections/{slug}-hero.svg` |
| L2 browse-the-floor strip icon (feel-good Phase 2) | `collections/{slug}-icon.svg` |

Regenerate: `cd buyer-web-app-ui-v1 && pnpm catx:appliances:art:generate` · Validate: `pnpm catx:appliances:art:validate` · Markers: `appliances-premium-showroom`, `appliances-feel-good-art-v2`, `appliances-feel-good-tile-v2`, `appliances-feel-good-icon-v2`  
Detail: `APPLIANCES-HUB-FEEL-GOOD-REDESIGN-PLAN.md` · Smoke: `./scripts/smoke-appliances-premium-experience.sh` · Validators: `pnpm catx:appliances:p{0,3,5}:validate`

### Spiritual | Divine (`spiritual-divine`) — **premium flagship** (feel-good v2 Phases 0–8 complete)
Pooja Articles (`pooja-articles`, 8 L3) · Idols & Figurines (`idols-and-figurines`, 8 L3) · Mandirs & Temple Decor (`mandirs-and-temple-decor`, 8 L3) · Incense & Fragrance (`incense-and-fragrance`, 8 L3) · Prayer Accessories (`prayer-accessories`, 8 L3) · Religious Books & Media (`religious-books-and-media`, 8 L3) · Vastu & Feng Shui (`vastu-and-feng-shui`, 8 L3) · Festive & Ritual Essentials (`festive-and-ritual-essentials`, 8 L3) · Spiritual Jewellery (`spiritual-jewellery`, 8 L3) · Meditation & Wellness (`meditation-and-wellness`, 8 L3)

**Premium flag:** `premiumHub: true` + `premiumHubLayout: 'sanctum'` on `themes/l1/spiritual-divine.theme.ts` — feel-good morning altar aligned with home shell (`#eaeded` canvas, `--brand-accent` CTAs; saffron `#c2410c` inside SVG art and devotion pills only). Lock: `spiritual/spiritualPremiumLock.ts` · Plans: `SPIRITUAL-HUB-FEEL-GOOD-REDESIGN-PLAN.md` (active) · `DEPARTMENT-PREMIUM-ROLLOUT-PLAN.md` (prior sanctum rollout) · Content lock: `spiritual-premium-content-lock.ts`.

**Feel-good redesign (Phases 0–8 — 2026-07):** Approved hub section stack + home token mapping in `spiritualPremiumLock.ts`:
- `SPIRITUAL_HUB_SECTION_STACK` (7 sections: morning altar hero → devotion spotlight duo → explore-offerings strip → blessings from shelf rails → sacred moments editorial pair → signature quiet ritual rail → devote with confidence band)
- `SPIRITUAL_HOME_ALIGNMENT` (`feel-good-v2`, page canvas `#eaeded`, brand accent CTA tokens, devotion accent `#c2410c`)
- `SPIRITUAL_DEVOTION_SPOTLIGHT_DUO` (light the corner / evening incense → `hero-spot-*.svg`, Phase 2)
- `SPIRITUAL_DEVOTE_PROMISES` + `SPIRITUAL_DEVOTE_CONFIDENCE_BAND` (Phase 5 — replaces generic story band)
- `skipHubMosaic: true`, `exploreOfferingsLinkLabel: 'Explore the offerings'`, `feelGoodHub: true`
- Validate UI lock: `pnpm catx:spiritual:feel-good:p0:validate`

**SSR markers (feel-good v2):** `data-spiritual-feel-good-hub="feel-good-v2"`, `data-spiritual-feel-good-focus-stack`, `data-spiritual-feel-good-mosaic-skip="1"`, `data-spiritual-morning-altar-hero`, `data-spiritual-devotion-spotlight-duo`, `data-spiritual-explore-offerings-strip`, `id="spiritual-offerings"`, `data-spiritual-feel-good-rails`, `data-spiritual-feel-good-spotlight`, `data-spiritual-feel-good-signature-rail`, `department-signature-rail--sanctum-feel-good`, `data-spiritual-feel-good-devote-confidence`, `data-department-premium-a11y`, `data-department-chapter-premium`, `data-department-plp-chapter-return`. **No hub mosaic** on feel-good branch.

**Art paths** (`public/assets/categories-experience/spiritual-divine/` — ~34 SVGs):

| Asset | Path |
|-------|------|
| L1 hub hero (morning altar panorama) | `hero-bg.svg` |
| L1 devotion spotlight duo (Phase 2) | `hero-spot-light-the-corner.svg`, `hero-spot-evening-incense.svg` |
| L1 tile fallback | `tile-bg.svg` |
| L2 chapter art | `collections/{slug}-bg.svg` |
| L2 chapter hero (Mongo `hero.imageUrl`) | `collections/{slug}-hero.svg` |
| L2 explore-offerings strip icon (feel-good Phase 2) | `collections/{slug}-icon.svg` |

Regenerate: `cd buyer-web-app-ui-v1 && pnpm catx:spiritual:art:generate` · Validate: `pnpm catx:spiritual:art:validate` · Markers: `spiritual-premium-sanctum`, `spiritual-feel-good-art-v2`, `spiritual-feel-good-tile-v2`, `spiritual-feel-good-icon-v2`  
Detail: `SPIRITUAL-HUB-FEEL-GOOD-REDESIGN-PLAN.md` · Smoke: `./scripts/smoke-spiritual-premium-experience.sh` · Validators: `pnpm catx:spiritual:p{0,3,5}:validate`

### Electronics (`electronics`) — **premium flagship** (feel-good v2 Phases 0–8 complete)
Televisions (`televisions`, 10 L3) · Home Theatre (`home-theatre`, 10 L3) · Monitors (`monitors`, 10 L3) · Mobile Phones (`mobile-phones`, 10 L3) · Tablets (`tablets`, 10 L3) · Headphones & Earphones (`headphones-and-earphones`, 10 L3) · Speakers (`speakers`, 10 L3) · Cameras (`cameras`, 10 L3) · Wearables (`wearables`, 10 L3) · Computer Accessories (`computer-accessories`, 10 L3)

**Premium flag:** `premiumHub: true` + `premiumHubLayout: 'pulse'` on `themes/l1/electronics.theme.ts` — feel-good connected desk aligned with home shell (`#eaeded` canvas, `--brand-accent` CTAs; sky cyan `#0284c7` inside SVG art and signal pills only). Lock: `electronics/electronicsPremiumLock.ts` · Plans: `ELECTRONICS-HUB-FEEL-GOOD-REDESIGN-PLAN.md` (active) · `DEPARTMENT-PREMIUM-ROLLOUT-PLAN.md` (prior pulse rollout) · Content lock: `electronics-premium-content-lock.ts`.

**Feel-good redesign (Phases 0–8 — 2026-07):** Approved hub section stack + home token mapping in `electronicsPremiumLock.ts`:
- `ELECTRONICS_HUB_SECTION_STACK` (7 sections: connected desk hero → signal spotlight duo → browse-signal strip → fresh-from-signal rails → screen moments editorial pair → signature screen edit rail → power-up confidence band)
- `ELECTRONICS_HOME_ALIGNMENT` (`feel-good-v2`, page canvas `#eaeded`, brand accent CTA tokens, signal accent `#0284c7`)
- `ELECTRONICS_SIGNAL_SPOTLIGHT_DUO` (movie night / pocket everyday → `hero-spot-*.svg`, Phase 2)
- `ELECTRONICS_POWER_UP_PROMISES` + `ELECTRONICS_POWER_UP_CONFIDENCE_BAND` (Phase 5 — replaces generic story band)
- `skipHubMosaic: true`, `browseSignalLinkLabel: 'Browse the lineup'`, `feelGoodHub: true`
- Validate UI lock: `pnpm catx:electronics:feel-good:p0:validate`

**SSR markers (feel-good v2):** `data-electronics-feel-good-hub="feel-good-v2"`, `data-electronics-feel-good-focus-stack`, `data-electronics-feel-good-mosaic-skip="1"`, `data-electronics-connected-desk-hero`, `data-electronics-signal-spotlight-duo`, `data-electronics-browse-signal-strip`, `id="electronics-signal-lineup"`, `data-electronics-feel-good-rails`, `data-electronics-feel-good-spotlight`, `data-electronics-feel-good-signature-rail`, `department-signature-rail--pulse-feel-good`, `data-electronics-feel-good-power-up-confidence`, `data-department-premium-a11y`, `data-department-chapter-premium`, `data-department-plp-chapter-return`. **No hub mosaic** on feel-good branch.

**Art paths** (`public/assets/categories-experience/electronics/` — ~34 SVGs):

| Asset | Path |
|-------|------|
| L1 hub hero (connected desk panorama) | `hero-bg.svg` |
| L1 signal spotlight duo (Phase 2) | `hero-spot-movie-night.svg`, `hero-spot-pocket-everyday.svg` |
| L1 tile fallback | `tile-bg.svg` |
| L2 chapter art | `collections/{slug}-bg.svg` |
| L2 chapter hero (Mongo `hero.imageUrl`) | `collections/{slug}-hero.svg` |
| L2 browse-signal strip icon (feel-good Phase 2) | `collections/{slug}-icon.svg` |

Regenerate: `cd buyer-web-app-ui-v1 && pnpm catx:electronics:art:generate` · Validate: `pnpm catx:electronics:art:validate` · Markers: `electronics-premium-pulse`, `electronics-feel-good-art-v2`, `electronics-feel-good-tile-v2`, `electronics-feel-good-icon-v2`  
Detail: `ELECTRONICS-HUB-FEEL-GOOD-REDESIGN-PLAN.md` · Smoke: `./scripts/smoke-electronics-premium-experience.sh` · Validators: `pnpm catx:electronics:p{0,3,5}:validate`

> Fans stay under Home Appliances → Cooling & Air Treatment (`table-fans`, `ceiling-fans`, etc.) — not under Electronics.

---

## CX1 — Experience kit (done)

UI kit at `buyer-web-app-ui-v1/src/features/catalogue/department-experience/`:

- **Hub tier:** `DepartmentExperienceShell`, `DepartmentHubView`, `DepartmentHero`, `SubsectionMosaic`, `DepartmentSignatureRail`, `DepartmentBreadcrumbs`.
- **Chapter tier (skeleton, wired in CX16):** `CategoryChapterTemplate`, `CategoryChapterHero`, `CategoryMoodRail`, `CategoryProductRail`, `CategoryRelatedSubsections`, `chapterTypes.ts` (`CategoryExperiencePageView` — same envelope as `OfferPageResponse`).
- **Theming:** `themes/registry.ts` (10 baseline department tokens, palette lock above), `themes/l1ThemeTypes.ts` (`DepartmentL1ExperienceTheme` + signature mood — one file per hub in CX3–CX12), `l1Hubs.ts` registry.
- **Mood:** `mood/deriveCategoryMood.ts` (`moodProfileToMood`, `applyMoodDesignToTheme`, `categoryMoodToneCaption`, fallback tone map) + `mood/types.ts` (10 tones).
- **Data:** `manifestFromCatalog.ts` reads the committed CX0 manifest copy (`categories-experience-v1.manifest.json`) for tiles/static params until CX15.
- **Assets:** `departmentAssets.ts` → `public/assets/categories-experience/{l1}/…`; generator `pnpm catx:art:generate` (220 SVGs: hub hero/tile + per-collection bg/hero).
- **CSS:** `department-experience-tokens.css` imported in `globals.css` (`department-postcard`, chapter hero, mood rail, reduced-motion).
- **Tests:** `pnpm test:department-experience` (7 assertions: theme registry, manifest 10×10, mood mapping).

## CX2 — /categories index alignment (done)

- `category-index/departmentTheming.ts` bridges the index to the CX0 theme lock: per-department `--index-accent`, tagline, and experience tile-art fallback (`/assets/categories-experience/{l1}/tile-bg.svg`).
- Wired into `DepartmentCard` (mosaic: accent + tagline line + `data-department-index-tile={code}` marker), `DepartmentDirectory`, and `MobileDepartmentChips` — hover/focus states now use each department's locked accent instead of one global color.
- Authored merchandising media still wins; themed art is the fallback layer. Entry links stay API-driven (`department.path` → `/categories/{l1}`).
- Tests: `pnpm test:category-index` (33 pass, incl. 4 new CX2 assertions).

## CX3 — Furniture - Home & Office hub (done)

- Theme: `themes/l1/furniture-home-and-office.theme.ts` (warm amber `#b45309`, "comfort edit" signature mood querying `sofa`), registered in `l1Hubs.ts`.
- **Premium experience (2026-07):** L1 hub + 10 L2 chapters use `premiumHub` styling, `furniturePremiumLock.ts` copy, premium SVG art pack, Mongo mood/content refresh, L3 shop CTAs + PLP return bar. Resolver: no L1 hub product bleed on empty L2 rails.
- **Shared route swap** (reused by CX4–CX12 with zero route edits): `/categories/[...slug]` now renders `DepartmentHubView` for any 1-segment path whose code has a registered experience theme; metadata comes from the theme, and unregistered departments keep the classic `DepartmentLandingView`. L2 mood chapters via `CategoryChapterTemplate`; `?plp=1` on L2 keeps classic PLP with premium return chrome for furniture.
- SSR markers: `data-department-hub`, `data-department-hero`, `data-department-collection-mosaic` (10 tiles), `data-department-signature-rail`, plus premium `data-department-chapter-premium`, `data-department-plp-chapter-return` (PLP escape).

### CX3+ — Home-feel hub composition (all 11 hubs, 2026-07-24)

Enriches every L1 hub with the home page's rhythm/density — see `FURNITURE-HUB-HOMEPAGE-FEEL-REDESIGN-PLAN.md`. All data is live (no fake arrays); sections self-hide when empty.

- **Media hero** — furniture's `editorial` layout replaced its `🛋` emoji panel with a media feature card + two collection spotlight side cards (`EditorialHero.tsx`, real `hero.imageUrl`/hub art). The other 10 layouts already ship bespoke media heroes.
- **Quick-jump pills** — `DepartmentHubQuickJump.tsx` above the mosaic (all hubs; kids keeps `KidsQuickJumpChips`).
- **Live product rails** — `DepartmentHubProductRails.tsx` renders `experiencePage.rails[].products` in `ScrollCarousel` between mosaic and signature rail.
- **Spotlight pair** — `DepartmentHubSpotlightPair.tsx` (mid-list collections, overlay banners) after the rails.
- **Trust/story band** — `DepartmentHubStoryBand.tsx` ("Why shop {dept} on Eythal", 4 promise cards) closes the hub.
- **Hub order:** breadcrumbs → media hero → quick-jump → mosaic → live rails → spotlight pair → signature rail → trust band.
- New SSR markers: `data-department-quick-jump`, `data-department-hub-rails` + `data-department-hub-rail`, `data-department-hub-spotlight`, `data-department-hub-story`. Asserted in `smoke-categories-experience.sh` (all 11) + `smoke-furniture-premium-experience.sh`.

## CX4 — Kids Exclusive hub (feel-good v2 Phases 0–8 complete)

- Theme: `themes/l1/kids-exclusive.theme.ts` (playful coral `#e8590c`, "The little world edit" signature mood querying `kids`), registered in `l1Hubs.ts`.
- **Feel-good redesign (2026-07):** L1 hub uses `feelGoodHub: true` + `feelGoodHubVersion: feel-good-v2` in `kidsPremiumLock.ts` — playroom panorama hero, story-spread duo, bubble-trail strip (speech-bubble icons), wonder-forward rails, editorial pair, signature carousel, growing-with-confidence band. **No hub mosaic** on feel-good branch. Plan: `KIDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md`. UI validate: `pnpm catx:kids:feel-good:p0:validate` · Art: `pnpm catx:kids:feel-good:art:validate`.
- **Premium experience:** L1 hub + 10 L2 chapters use `premiumHub` + `premiumHubLayout: 'playful'`, `departmentPremiumRegistry.ts`, `kids-feel-good-art-v2` SVG pack (~34 files), Mongo mood/content via `kids-premium-content-lock.ts`, L3 shop CTAs + PLP return bar.
- Uses the CX3 shared route swap — no route changes.
- Validate: `pnpm catx:kids:p0:validate` … `p5:validate` · `pnpm catx:kids:feel-good:p0:validate` · `pnpm catx:kids:art:validate` · `./scripts/smoke-kids-premium-experience.sh`

## CX5 — Beds & Mattresses hub (feel-good redesign in progress)

- Theme: `themes/l1/beds-and-mattresses.theme.ts` (sky rest accent `#38bdf8`, "Tonight's rest edit" signature mood querying `sleep`), registered in `l1Hubs.ts`.
- **Feel-good redesign (2026-07):** Phase 0 lock in `bedsPremiumLock.ts` — home-aligned tokens (`BEDS_HOME_ALIGNMENT`), section stack, hero side tiles, rest assured promises. Plan: `BEDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md`. UI validate: `pnpm catx:beds:feel-good:p0:validate`.
- **Premium experience (2026-07 baseline):** L1 hub + 10 L2 chapters use `premiumHub` + `premiumHubLayout: 'serene'`, `departmentPremiumRegistry.ts`, `beds-premium-dusk` SVG art, Mongo mood/content via `beds-premium-content-lock.ts`, L3 shop CTAs + PLP return bar.
- Uses the CX3 shared route swap — no route changes.
- Validate: `pnpm catx:beds:p0:validate` … `p5:validate` · `pnpm catx:beds:feel-good:p0:validate` · `./scripts/smoke-beds-premium-experience.sh`

### Home ↔ beds token mapping (Phase 0 addendum)

| Home (`globals.css`) | Beds hub usage |
|------------------------|----------------|
| `--background` / `--surface-muted` `#eaeded` | Hub shell canvas (Phase 1) |
| `--brand-accent` / `--brand-accent-dark` | Primary CTAs — wind-down actions |
| `--brand-link` `#007185` | Inline “See all” links on rails |
| White card shell `ring-black/5` | Quick strip, mosaic lead, rails, signature (Phase 1–4) |
| Section eyebrow `--brand-accent` | All hub section headers |
| `--department-accent` `#38bdf8` | Sleep wash inside cards only — art frames, icon rings |

Reference home patterns: `HomeSections.tsx`, `ScrollCarousel`, `DESIGN-PRINCIPLES.md`.

## CX6 — Home & Living - Furnishings hub (done)

- Theme: `themes/l1/home-and-living-furnishings.theme.ts` (calm teal `#0f766e`, "everyday spa edit" signature mood querying `bath` — 102 catalogue hits: towels, bath trays, spa accents), registered in `l1Hubs.ts`.
- Uses the CX3 shared route swap — no route changes.

## CX7 — Kitchen & Dining hub (done)

- Theme: `themes/l1/kitchen-and-dining.theme.ts` (herb green `#15803d`, "gather & feast edit" signature mood querying `kitchen` — 104 catalogue hits: dinner sets, cookware, mugs), registered in `l1Hubs.ts`.
- Uses the CX3 shared route swap — no route changes.

## CX8 — Lighting hub (done)

- Theme: `themes/l1/lighting.theme.ts` (warm gold `#b45309`, "golden hour edit" signature mood querying `lamp` — 103 catalogue hits: pendants, desk lamps, accent lamps), registered in `l1Hubs.ts`.
- Uses the CX3 shared route swap — no route changes.

## CX9 — Home Décor hub (done)

- Theme: `themes/l1/home-decor.theme.ts` (terracotta `#be123c`, "curated corner edit" signature mood querying `decor` — 29 catalogue hits: planters, mirrors, candles, accents), registered in `l1Hubs.ts`.
- Uses the CX3 shared route swap — no route changes.
- **Feel-good v2 (2026-07):** L1 hub redesigned per `DECOR-HUB-FEEL-GOOD-REDESIGN-PLAN.md` — style shelf panorama hero, frame spotlight duo, picture-frame browse-corners strip (no mosaic), fresh styling rails, curated editorial pair, Curated edit signature carousel, Style with confidence band. Validate: `pnpm catx:decor:feel-good:p0:validate` · `./scripts/smoke-decor-premium-experience.sh`.

## CX10 — Sports & Fitness hub (done)

- Theme: `themes/l1/sports-and-fitness.theme.ts` (energetic teal `#0d9488`, "Game day edit" signature mood querying `badminton` — 100 catalogue hits: badminton racket sets; `yoga`/`fitness` only have 2), registered in `l1Hubs.ts`.
- Uses the CX3 shared route swap — no route changes.
- **Feel-good v2 (2026-07):** L1 hub redesigned per `SPORTS-HUB-FEEL-GOOD-REDESIGN-PLAN.md` — warm-up track panorama hero, play spotlight duo, lane-capsule pick-your-gear strip (no mosaic), fresh field rails, match-day editorial pair, Game day edit signature carousel, Move with confidence band. Validate: `pnpm catx:sports:feel-good:p0:validate` · `./scripts/smoke-sports-premium-experience.sh`.

## CX11 — Home Appliances hub (done)

- Theme: `themes/l1/home-appliances.theme.ts` (steel blue `#1d4ed8`, "Smart utility edit" signature mood querying `stabilizer` — 100 catalogue hits: AC voltage stabilizers; classic appliance names are sparse in the sample catalogue), registered in `l1Hubs.ts`.
- Uses the CX3 shared route swap — no route changes.
- **Feel-good v2 (2026-07):** L1 hub redesigned per `APPLIANCES-HUB-FEEL-GOOD-REDESIGN-PLAN.md` — quiet utility panorama hero, power spotlight duo, spec-chip browse-the-floor strip (no mosaic), quiet picks rails, utility editorial pair, Smart utility edit signature carousel, Run with confidence band. Validate: `pnpm catx:appliances:feel-good:p0:validate` · `./scripts/smoke-appliances-premium-experience.sh`.

## CX12 — Spiritual | Divine hub (done)

- Theme: `themes/l1/spiritual-divine.theme.ts` (saffron `#c2410c`, "quiet ritual edit" signature mood querying `incense` — 100 catalogue hits: agarbatti incense sticks), registered in `l1Hubs.ts`.
- Uses the CX3 shared route swap — no route changes.
- **Feel-good v2 (2026-07):** L1 hub redesigned per `SPIRITUAL-HUB-FEEL-GOOD-REDESIGN-PLAN.md` — morning altar panorama hero, devotion spotlight duo, toran-seal explore-offerings strip (no mosaic), blessings from shelf rails, sacred moments editorial pair, Quiet ritual edit signature carousel, Devote with confidence band. Validate: `pnpm catx:spiritual:feel-good:p0:validate` · `./scripts/smoke-spiritual-premium-experience.sh`.
- **Wave 2 complete:** all 10 L1 department experience hubs are now registered.

## CX13 — Mood catalog (done)

- Domain: `src/domain/category-mood-catalog.ts` + `MongoCategoryMoodCatalogRepository`.
- Builder: `scripts/category-mood-catalog-build.ts` — **110** published docs (`10 L1 + 100 L2`), `primaryQuery: { type: "category", codes: node.l3Codes }`, tones from theme lock (incl. `curated`), design tokens aligned with UI registry.
- Seed / validate: `pnpm catx:mood:seed` · `pnpm catx:mood:validate` · Vitest `tests/categories-mood-catalog.test.ts`.
- Query map: `buyer-web-app-api-local-mock/docs/CATEGORY-MOOD-QUERY-MAP.md`.
- Resolver / routes deferred to **CX14**.

## CX14 — Mock resolver + page API (done)

- Domain: `src/domain/category-experience-page.ts`
- Resolver: `src/services/category-experience-resolver.ts` + `category-experience-mood-rails.ts`
- Routes: `GET /catalogue/v1/categories/experience/:l1Code` and `.../:l1Code/:l2Slug` (404 `CATEGORY_EXPERIENCE_NOT_FOUND`)
- Wired: `MongoCategoryMoodCatalogRepository` in `app.ts` → `getCategoryExperiencePage`
- SEO/hero from `category_page_content` (CX17); mood rails preferred with content fallback
- Tests: `tests/category-experience.contract.test.ts`, `tests/category-experience-mood-rails.test.ts`

## CX15 — BFF + UI wiring (done)

- BFF: `GET /bff/v1/categories/experience/pages/:l1Code[/:l2Slug]` → mock `/catalogue/v1/categories/experience/...` (DTOs, gateway, mapper, controller, security permitAll).
- UI: `getCategoryExperiencePage` + `collectionsFromExperiencePage`; L1 hubs load mosaic/SEO from API with manifest fallback. Signature rail stays theme search (OP11-faithful).
- L2 chapter route swap deferred to **CX16**.

## CX16 — L2 chapter template live (done)

- Route: 2-segment `/categories/{l1}/{l2}` under a registered experience department → `CategoryChapterTemplate` via `getCategoryExperiencePage(l1, l2)`.
- Markers: `data-department-experience-main="chapter"`, `data-department-chapter-hero`, `data-department-l3-chips`, `data-department-chapter-product-rail`, `data-department-plp-link`, `data-department-related-collections`.
- Classic PLP escape: `?plp=1` still renders `CategoryPageView` (filters). L3 routes unchanged.

## CX17 — Content & assets (done)

- Collection: `category_page_content`, source `category-page-content-v1` (110 published docs)
- Seed/validate: `pnpm catx:content:seed` / `pnpm catx:content:validate`
- Routes: `GET/PUT /catalogue/v1/categories/experience/content/:code`
- Resolver: SEO/hero from content; mood rails first; if all empty → content rails (`railsOrigin: page_content`)
- Hero art: L1 `.../{l1}/hero-bg.svg`, L2 `.../{l1}/collections/{slug}-hero.svg`

## CX18 — QA & pipeline (done)

- Smoke: `scripts/smoke-categories-experience.sh` (manifest/mood/content validate + seed, BFF refresh, tree shape, mock/BFF/UI samples, crawl)
- BFF: `pnpm catx:bff:tree:validate`, `pnpm catx:bff:crawl`
- Rebuild: `buyer-stack-rebuild-apps.sh` posts `/bff/v1/categories/refresh` and runs categories smoke

## Electronics L1 (done)

- Taxonomy: Excel dept 11 + Mongo seed → 11 / 110 / 1050; inventory + CATX constants bumped; manifests synced (mock + UI).
- Sample catalogue: 165 L3 buckets × 50 = **8250** `catalogue-sample-v1` products (incl. LED TVs, soundbars, gaming monitors, smartphones).
- UI: `themes/l1/electronics.theme.ts`, registry/`l1Hubs`, tone `tech`, feel-good v2 art (~34 SVGs) under `public/assets/categories-experience/electronics/`.
- Mood/content: 121 docs seeded; smoke expects 11×10.

## Phase pointers
- **CX0–CX18** + Electronics L1 — Shop By Categories experience program complete.
