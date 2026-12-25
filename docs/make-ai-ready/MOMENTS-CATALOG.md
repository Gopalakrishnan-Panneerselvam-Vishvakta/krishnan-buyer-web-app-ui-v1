# Eythal Find Your Moments — locked catalog & build plan

**Status:** **P5 complete** — smoke gate (`scripts/smoke-moments.sh`), mock content GET/PUT + `pnpm moments:content:patch` for rail edits. Admin UI deferred.  
**Experience program (feel-good UI):** [`FIND-YOUR-MOMENTS-EXPERIENCE-PLAN.md`](FIND-YOUR-MOMENTS-EXPERIENCE-PLAN.md) — **XP0–XP20 done**. Production sitemap adds `/moments` + 165 URLs in `cloud-prod` (`buyer-web-app-ui-v1/src/app/sitemap.ts`). Design photography handoff: `buyer-web-app-ui-v1/public/assets/moments/README.md`.
**Last updated:** 2026-07-21  
**Repos:** `buyer-web-app-api-local-mock` (Mongo + gateway), `buyer-web-app-bff-v1`, `buyer-web-app-ui-v1`

Moments are **intent navigation** (life moments). They are **not** the product taxonomy (`categories` collection). Each moment page loads **product rails dynamically** from Mongo-backed rules (category PLP, search, or curated IDs).

---

## Locked L1 moments (15)

| # | L1 code | Nav label | Hub URL |
|---|---------|-----------|---------|
| 1 | `new-home` | Moving into a new home | `/moments/new-home` |
| 2 | `wfh` | Work-from-home setup | `/moments/wfh` |
| 3 | `festive-spiritual` | Festive & spiritual corner | `/moments/festive-spiritual` |
| 4 | `kids-play-study` | Kids' play & study | `/moments/kids-play-study` |
| 5 | `gifting` | Gifting someone you love | `/moments/gifting` |
| 6 | `refresh-room` | Refresh a room | `/moments/refresh-room` |
| 7 | `hosting` | Hosting friends & family | `/moments/hosting` |
| 8 | `sleep-better` | Sleep better tonight | `/moments/sleep-better` |
| 9 | `home-gym` | Home gym & active living | `/moments/home-gym` |
| 10 | `smarter-appliances` | Smarter everyday appliances | `/moments/smarter-appliances` |
| 11 | `kitchen-upgrade` | Kitchen upgrade week | `/moments/kitchen-upgrade` |
| 12 | `small-space` | Small space, big calm | `/moments/small-space` |
| 13 | `new-baby` | Welcoming a new baby | `/moments/new-baby` |
| 14 | `housewarming-gifts` | Housewarming gifts to bring | `/moments/housewarming-gifts` |
| 15 | `balcony-outdoor` | Balcony & outdoor moments | `/moments/balcony-outdoor` |

**Product L1 departments** (for mapping rails):  
`furniture-home-and-office`, `kids-exclusive`, `beds-and-mattresses`, `home-and-living-furnishings`, `kitchen-and-dining`, `lighting`, `home-decor`, `sports-and-fitness`, `home-appliances`, `spiritual-divine`.

---

## URL model (165 pages)

| Type | Pattern | Count |
|------|---------|------:|
| **Hub** | `/moments/{l1Code}` | 15 |
| **Chapter** | `/moments/{l1Code}/{l2Slug}` | 150 |

Nav dropdown: L1 → flyout lists **10 L2 chapters** (same codes as Mongo `moments` level 2).

Until moment PLPs ship, L2 `path` may redirect or proxy to `/categories/...` or `/search?q=...`; **canonical URL** remains `/moments/...` for SEO and merchandising.

---

## Mongo data model

Database: **`buyer_catalogue`** (same as categories).

### Collection: `moments` (nav tree — extend existing)

One document per L1 and L2 node (165 docs when fully seeded).

| Field | L1 | L2 | Notes |
|-------|----|----|-------|
| `code` | `new-home` | `new-home--living-room-starters` | Unique |
| `name` | Display | Display | |
| `level` | `1` | `2` | |
| `parentCode` | `null` | L1 code | |
| `sortOrder` | 1–15 | 1–10 | |
| `slug` | `new-home` | `living-room-starters` | URL segment |
| `path` | `/moments/new-home` | `/moments/new-home/living-room-starters` | Canonical |
| `kind` | `explore` | `explore` \| `category` \| `need` | Leaf intent |
| `active` | `true` | `true` | |
| `source` | `moments-v2` | `moments-v2` | Replace `moments-v1` on seed |
| `updatedAt` | ISO date | ISO date | |

**v2 optional fields (same collection or embed):**

| Field | Purpose |
|-------|---------|
| `subtitle` | One line under H1 on chapter page |
| `heroEyebrow` | Hub/chapter hero kicker |
| `primaryCategoryCodes` | `string[]` — L1 category codes for default PLP rail |
| `searchQuery` | Fallback / `need` kind |
| `legacyPath` | Temporary `/categories/...` or `/search?...` during migration |

### Collection: `moment_page_content` (merchandising — new)

One document per **hub or chapter** (165 docs), keyed by moment `code`.

```typescript
type MomentPageContentDoc = {
  momentCode: string;       // L1 or L2 code
  locale: "en-GB";
  status: "draft" | "published";
  seo: { title: string; description: string; canonicalPath: string; indexable: boolean };
  hero: { eyebrow?: string; title: string; subtitle: string; imageUrl?: string; ctaLabel?: string };
  rails: MomentProductRail[];
  updatedAt: string;
};

type MomentProductRail = {
  id: string;
  title: string;
  subtitle?: string;
  source:
    | { type: "category"; categoryCode: string; pageSize?: number }
    | { type: "search"; query: string; pageSize?: number }
    | { type: "product_ids"; ids: string[] }
    | { type: "deals"; dealCardIds?: string[] };
  sortOrder: number;
};
```

**Runtime:** UI `GET /bff/v1/moments/pages/{l1}[/{l2}]` → mock resolves tree + `moment_page_content` + executes rails (category PLP / search / IDs) → returns `{ page, productsByRail[] }`.

### Seed commands (mock-api)

**Nav taxonomy (`moments`):**

```bash
MONGODB_URI=mongodb://127.0.0.1:27017/buyer_catalogue pnpm moments:seed
```

**Page merchandising (`moment_page_content`, P2):**

```bash
MONGODB_URI=mongodb://127.0.0.1:27017/buyer_catalogue pnpm moments:content:seed
pnpm moments:content:validate
```

P1 loads [`moments-v2.manifest.json`](buyer-web-app-api-local-mock/fixtures/moments/moments-v2.manifest.json) for taxonomy; P2 derives hero + rails from the same manifest.

Validate P0 manifest:

```bash
cd buyer-web-app-api-local-mock && pnpm moments:manifest:validate
```

---

## API surface (planned)

| Layer | Method | Path | Purpose |
|-------|--------|------|---------|
| Mock | GET | `/catalogue/v1/moments/tree` | Nav flyout (exists) |
| Mock | GET | `/catalogue/v1/moments/pages/:l1Code` | Hub page + rails (exists) |
| Mock | GET | `/catalogue/v1/moments/pages/:l1Code/:l2Slug` | Chapter page + rails (exists) |
| BFF | GET | `/bff/v1/moments/tree` | UI nav (exists) |
| BFF | GET | `/bff/v1/moments/pages/:l1Code` | SSR hub (exists) |
| BFF | GET | `/bff/v1/moments/pages/:l1Code/:l2Slug` | SSR chapter (exists) |

---

## UI (planned)

```text
src/app/moments/[l1Code]/page.tsx           # 15 hubs
src/app/moments/[l1Code]/[l2Slug]/page.tsx  # 150 chapters
src/features/moments/MomentPageView.tsx  # hero + dynamic rails
```

SSR: single BFF call per page; products resolved server-side for SEO and LCP.

---

## Full menu — 150 chapter pages

**Columns:** `#` · **L2 slug** · **Chapter title** · **kind** · **Primary category / query** · **Chapter URL**

### 1. Moving into a new home (`new-home`)

| # | L2 slug | Chapter title | kind | Product source | Chapter URL |
|---|---------|---------------|------|----------------|-------------|
| 1 | explore | Explore new-home essentials | explore | search: `new home essentials` | `/moments/new-home/explore` |
| 2 | living-room-starters | Living room starters | category | `furniture-home-and-office` | `/moments/new-home/living-room-starters` |
| 3 | bedroom-basics | Bedroom basics | category | `beds-and-mattresses` | `/moments/new-home/bedroom-basics` |
| 4 | kitchen-dining-first | Kitchen & dining first buys | category | `kitchen-and-dining` | `/moments/new-home/kitchen-dining-first` |
| 5 | storage-moves-with-you | Storage that moves with you | category | `home-and-living-furnishings` | `/moments/new-home/storage-moves-with-you` |
| 6 | light-every-room | Light every room | category | `lighting` | `/moments/new-home/light-every-room` |
| 7 | make-it-yours | Make it yours (décor) | category | `home-decor` | `/moments/new-home/make-it-yours` |
| 8 | kids-rooms-first | Kids' rooms first | category | `kids-exclusive` | `/moments/new-home/kids-rooms-first` |
| 9 | spiritual-corner-setup | Spiritual corner setup | category | `spiritual-divine` | `/moments/new-home/spiritual-corner-setup` |
| 10 | under-4999-starters | Under ₹4,999 starters | need | search: `under 4999 home` | `/moments/new-home/under-4999-starters` |

### 2. Work-from-home setup (`wfh`)

| # | L2 slug | Chapter title | kind | Product source | Chapter URL |
|---|---------|---------------|------|----------------|-------------|
| 1 | explore | Explore WFH setups | explore | search: `work from home` | `/moments/wfh/explore` |
| 2 | desks-study-tables | Desks & study tables | category | search: `study desk` | `/moments/wfh/desks-study-tables` |
| 3 | chairs-long-hours | Chairs for long hours | category | search: `office chair` | `/moments/wfh/chairs-long-hours` |
| 4 | lighting-for-calls | Lighting for calls | category | `lighting` | `/moments/wfh/lighting-for-calls` |
| 5 | cable-friendly-storage | Cable-friendly storage | category | `home-and-living-furnishings` | `/moments/wfh/cable-friendly-storage` |
| 6 | desk-appliances | Small appliances for the desk | category | `home-appliances` | `/moments/wfh/desk-appliances` |
| 7 | quiet-corners | Quiet corners | category | `home-decor` | `/moments/wfh/quiet-corners` |
| 8 | fit-breaks | Fit breaks at home | category | `sports-and-fitness` | `/moments/wfh/fit-breaks` |
| 9 | compact-under-2999 | Compact WFH under ₹2,999 | need | search: `wfh under 2999` | `/moments/wfh/compact-under-2999` |
| 10 | desk-chair-kits | Full desk + chair kits | need | search: `desk chair set` | `/moments/wfh/desk-chair-kits` |

### 3. Festive & spiritual corner (`festive-spiritual`)

| # | L2 slug | Chapter title | kind | Product source | Chapter URL |
|---|---------|---------------|------|----------------|-------------|
| 1 | explore | Explore festive & spiritual | explore | `spiritual-divine` | `/moments/festive-spiritual/explore` |
| 2 | spiritual-shop | Spiritual & divine shop | category | `spiritual-divine` | `/moments/festive-spiritual/spiritual-shop` |
| 3 | lighting-diyas | Lighting & diyas | category | `lighting` | `/moments/festive-spiritual/lighting-diyas` |
| 4 | seating-for-guests | Seating for guests | category | `furniture-home-and-office` | `/moments/festive-spiritual/seating-for-guests` |
| 5 | decor-accents | Décor accents | category | `home-decor` | `/moments/festive-spiritual/decor-accents` |
| 6 | kitchen-for-gatherings | Kitchen for gatherings | category | `kitchen-and-dining` | `/moments/festive-spiritual/kitchen-for-gatherings` |
| 7 | soft-layers | Soft layers & furnishings | category | `home-and-living-furnishings` | `/moments/festive-spiritual/soft-layers` |
| 8 | festive-gifts | Gifts for the occasion | need | search: `festive gifts` | `/moments/festive-spiritual/festive-gifts` |
| 9 | under-999 | Festive under ₹999 | need | search: `festive under 999` | `/moments/festive-spiritual/under-999` |
| 10 | ready-puja-corners | Ready-made puja corners | need | search: `puja corner` | `/moments/festive-spiritual/ready-puja-corners` |

### 4. Kids' play & study (`kids-play-study`)

| # | L2 slug | Chapter title | kind | Product source | Chapter URL |
|---|---------|---------------|------|----------------|-------------|
| 1 | explore | Explore kids' spaces | explore | `kids-exclusive` | `/moments/kids-play-study/explore` |
| 2 | kids-shop | Kids exclusive shop | category | `kids-exclusive` | `/moments/kids-play-study/kids-shop` |
| 3 | study-desks | Study desks for kids | need | search: `kids study desk` | `/moments/kids-play-study/study-desks` |
| 4 | beds-for-kids | Beds & mattresses for kids | category | `beds-and-mattresses` | `/moments/kids-play-study/beds-for-kids` |
| 5 | toy-storage | Storage & toy organisation | need | search: `kids storage` | `/moments/kids-play-study/toy-storage` |
| 6 | soft-furnishings | Safe soft furnishings | category | `home-and-living-furnishings` | `/moments/kids-play-study/soft-furnishings` |
| 7 | active-play | Active play at home | category | `sports-and-fitness` | `/moments/kids-play-study/active-play` |
| 8 | reading-light | Reading nook light | category | `lighting` | `/moments/kids-play-study/reading-light` |
| 9 | under-1999 | Kids picks under ₹1,999 | need | search: `kids under 1999` | `/moments/kids-play-study/under-1999` |
| 10 | study-bundles | Study-ready bundles | need | search: `kids study bundle` | `/moments/kids-play-study/study-bundles` |

### 5. Gifting someone you love (`gifting`)

| # | L2 slug | Chapter title | kind | Product source | Chapter URL |
|---|---------|---------------|------|----------------|-------------|
| 1 | explore | Explore gift ideas | explore | search: `gifts` | `/moments/gifting/explore` |
| 2 | decor-gifts | Décor gifts | category | `home-decor` | `/moments/gifting/decor-gifts` |
| 3 | lighting-gifts | Lighting gifts | category | `lighting` | `/moments/gifting/lighting-gifts` |
| 4 | kitchen-gifts | Kitchen gifts | category | `kitchen-and-dining` | `/moments/gifting/kitchen-gifts` |
| 5 | cozy-gifts | Cozy furnishing gifts | category | `home-and-living-furnishings` | `/moments/gifting/cozy-gifts` |
| 6 | spiritual-gifts | Spiritual gifts | category | `spiritual-divine` | `/moments/gifting/spiritual-gifts` |
| 7 | furniture-gifts | Gifts for the homebody | category | `furniture-home-and-office` | `/moments/gifting/furniture-gifts` |
| 8 | under-999 | Gifts under ₹999 | need | search: `gifts under 999` | `/moments/gifting/under-999` |
| 9 | under-1999 | Gifts under ₹1,999 | need | search: `gifts under 1999` | `/moments/gifting/under-1999` |
| 10 | under-2999 | Gifts under ₹2,999 | need | search: `gifts under 2999` | `/moments/gifting/under-2999` |

### 6. Refresh a room (`refresh-room`)

| # | L2 slug | Chapter title | kind | Product source | Chapter URL |
|---|---------|---------------|------|----------------|-------------|
| 1 | explore | Explore room refreshes | explore | `home-decor` | `/moments/refresh-room/explore` |
| 2 | living-room | Living room refresh | category | `furniture-home-and-office` | `/moments/refresh-room/living-room` |
| 3 | bedroom | Bedroom refresh | category | `beds-and-mattresses` | `/moments/refresh-room/bedroom` |
| 4 | dining | Dining refresh | category | `kitchen-and-dining` | `/moments/refresh-room/dining` |
| 5 | lighting-updates | Lighting updates | category | `lighting` | `/moments/refresh-room/lighting-updates` |
| 6 | soft-furnishings | Soft furnishings & décor | category | `home-and-living-furnishings` | `/moments/refresh-room/soft-furnishings` |
| 7 | appliance-touch | Appliance refresh touches | category | `home-appliances` | `/moments/refresh-room/appliance-touch` |
| 8 | kids-room | Kids' room refresh | category | `kids-exclusive` | `/moments/refresh-room/kids-room` |
| 9 | weekend-under-2999 | Weekend refresh under ₹2,999 | need | search: `refresh under 2999` | `/moments/refresh-room/weekend-under-2999` |
| 10 | statement-decor | One-statement décor piece | category | `home-decor` | `/moments/refresh-room/statement-decor` |

### 7. Hosting friends & family (`hosting`)

| # | L2 slug | Chapter title | kind | Product source | Chapter URL |
|---|---------|---------------|------|----------------|-------------|
| 1 | explore | Explore hosting at home | explore | search: `hosting home` | `/moments/hosting/explore` |
| 2 | dining-serve | Dining & serve | category | `kitchen-and-dining` | `/moments/hosting/dining-serve` |
| 3 | extra-seating | Extra seating | category | `furniture-home-and-office` | `/moments/hosting/extra-seating` |
| 4 | ambient-lighting | Ambient lighting | category | `lighting` | `/moments/hosting/ambient-lighting` |
| 5 | table-decor | Table décor | category | `home-decor` | `/moments/hosting/table-decor` |
| 6 | linens-layers | Linens & layers | category | `home-and-living-furnishings` | `/moments/hosting/linens-layers` |
| 7 | kitchen-helpers | Kitchen helpers | category | `home-appliances` | `/moments/hosting/kitchen-helpers` |
| 8 | spiritual-touch | Spiritual touch for guests | category | `spiritual-divine` | `/moments/hosting/spiritual-touch` |
| 9 | host-under-3000 | Host-ready under ₹3,000 | need | search: `hosting under 3000` | `/moments/hosting/host-under-3000` |
| 10 | last-minute-guests | Last-minute guest essentials | need | search: `guest essentials` | `/moments/hosting/last-minute-guests` |

### 8. Sleep better tonight (`sleep-better`)

| # | L2 slug | Chapter title | kind | Product source | Chapter URL |
|---|---------|---------------|------|----------------|-------------|
| 1 | explore | Explore better sleep | explore | `beds-and-mattresses` | `/moments/sleep-better/explore` |
| 2 | mattresses | Mattresses | category | `beds-and-mattresses` | `/moments/sleep-better/mattresses` |
| 3 | beds-frames | Beds & frames | category | `furniture-home-and-office` | `/moments/sleep-better/beds-frames` |
| 4 | bedding-layers | Bedding & layers | category | `home-and-living-furnishings` | `/moments/sleep-better/bedding-layers` |
| 5 | calm-lighting | Blackout-soft lighting | category | `lighting` | `/moments/sleep-better/calm-lighting` |
| 6 | calm-decor | Calm décor | category | `home-decor` | `/moments/sleep-better/calm-decor` |
| 7 | kids-sleep | Kids' sleep | category | `kids-exclusive` | `/moments/sleep-better/kids-sleep` |
| 8 | cooling-comfort | Cooling comfort | category | `home-appliances` | `/moments/sleep-better/cooling-comfort` |
| 9 | sleep-under-5000 | Sleep upgrades under ₹5,000 | need | search: `sleep under 5000` | `/moments/sleep-better/sleep-under-5000` |
| 10 | bed-bundles | Complete bed bundles | need | search: `bed bundle` | `/moments/sleep-better/bed-bundles` |

### 9. Home gym & active living (`home-gym`)

| # | L2 slug | Chapter title | kind | Product source | Chapter URL |
|---|---------|---------------|------|----------------|-------------|
| 1 | explore | Explore active living | explore | `sports-and-fitness` | `/moments/home-gym/explore` |
| 2 | sports-shop | Sports & fitness shop | category | `sports-and-fitness` | `/moments/home-gym/sports-shop` |
| 3 | mats-basics | Mats & basics | need | search: `yoga mat` | `/moments/home-gym/mats-basics` |
| 4 | gear-storage | Storage for gear | category | `home-and-living-furnishings` | `/moments/home-gym/gear-storage` |
| 5 | hydration-appliances | Hydration & small appliances | category | `home-appliances` | `/moments/home-gym/hydration-appliances` |
| 6 | kids-active | Kids active play | category | `kids-exclusive` | `/moments/home-gym/kids-active` |
| 7 | balcony-workouts | Balcony workouts | need | search: `home workout` | `/moments/home-gym/balcony-workouts` |
| 8 | recovery-rest | Recovery & rest | category | `beds-and-mattresses` | `/moments/home-gym/recovery-rest` |
| 9 | starter-under-2999 | Starter kit under ₹2,999 | need | search: `gym under 2999` | `/moments/home-gym/starter-under-2999` |
| 10 | compact-gym | Compact home gym | need | search: `compact home gym` | `/moments/home-gym/compact-gym` |

### 10. Smarter everyday appliances (`smarter-appliances`)

| # | L2 slug | Chapter title | kind | Product source | Chapter URL |
|---|---------|---------------|------|----------------|-------------|
| 1 | explore | Explore smarter home | explore | `home-appliances` | `/moments/smarter-appliances/explore` |
| 2 | appliances-shop | Home appliances shop | category | `home-appliances` | `/moments/smarter-appliances/appliances-shop` |
| 3 | kitchen-helpers | Kitchen helpers | category | `kitchen-and-dining` | `/moments/smarter-appliances/kitchen-helpers` |
| 4 | climate-comfort | Climate comfort | need | search: `fan cooler` | `/moments/smarter-appliances/climate-comfort` |
| 5 | cleaning-easier | Cleaning made easier | need | search: `vacuum clean` | `/moments/smarter-appliances/cleaning-easier` |
| 6 | wfh-comfort | Work-from-home tech comfort | category | `home-appliances` | `/moments/smarter-appliances/wfh-comfort` |
| 7 | energy-smart | Energy-smart picks | need | search: `energy efficient appliance` | `/moments/smarter-appliances/energy-smart` |
| 8 | decor-function | Décor-meets-function | category | `home-decor` | `/moments/smarter-appliances/decor-function` |
| 9 | upgrade-under-3999 | Appliance upgrades under ₹3,999 | need | search: `appliance under 3999` | `/moments/smarter-appliances/upgrade-under-3999` |
| 10 | bundle-save | Bundle & save | need | `/deals` or search | `/moments/smarter-appliances/bundle-save` |

### 11. Kitchen upgrade week (`kitchen-upgrade`)

| # | L2 slug | Chapter title | kind | Product source | Chapter URL |
|---|---------|---------------|------|----------------|-------------|
| 1 | explore | Explore kitchen upgrade | explore | `kitchen-and-dining` | `/moments/kitchen-upgrade/explore` |
| 2 | kitchen-shop | Kitchen & dining shop | category | `kitchen-and-dining` | `/moments/kitchen-upgrade/kitchen-shop` |
| 3 | cookware-tools | Cookware & tools | need | search: `cookware` | `/moments/kitchen-upgrade/cookware-tools` |
| 4 | storage-organise | Storage & organisation | category | `home-and-living-furnishings` | `/moments/kitchen-upgrade/storage-organise` |
| 5 | serveware | Dining serveware | need | search: `serveware` | `/moments/kitchen-upgrade/serveware` |
| 6 | small-appliances | Small appliances | category | `home-appliances` | `/moments/kitchen-upgrade/small-appliances` |
| 7 | kitchen-lighting | Kitchen lighting | category | `lighting` | `/moments/kitchen-upgrade/kitchen-lighting` |
| 8 | spiritual-kitchen | Spiritual kitchen touches | category | `spiritual-divine` | `/moments/kitchen-upgrade/spiritual-kitchen` |
| 9 | upgrade-under-2499 | Upgrade under ₹2,499 | need | search: `kitchen under 2499` | `/moments/kitchen-upgrade/upgrade-under-2499` |
| 10 | full-refresh | Full kitchen refresh list | need | search: `kitchen essentials` | `/moments/kitchen-upgrade/full-refresh` |

### 12. Small space, big calm (`small-space`)

| # | L2 slug | Chapter title | kind | Product source | Chapter URL |
|---|---------|---------------|------|----------------|-------------|
| 1 | explore | Explore small-space living | explore | search: `small space` | `/moments/small-space/explore` |
| 2 | compact-furniture | Compact furniture | category | `furniture-home-and-office` | `/moments/small-space/compact-furniture` |
| 3 | vertical-storage | Vertical storage | category | `home-and-living-furnishings` | `/moments/small-space/vertical-storage` |
| 4 | multi-use-pieces | Multi-use pieces | need | search: `multifunctional furniture` | `/moments/small-space/multi-use-pieces` |
| 5 | light-no-clutter | Light without clutter | category | `lighting` | `/moments/small-space/light-no-clutter` |
| 6 | minimal-decor | Minimal décor | category | `home-decor` | `/moments/small-space/minimal-decor` |
| 7 | tight-kitchen | Kitchen in tight spaces | category | `kitchen-and-dining` | `/moments/small-space/tight-kitchen` |
| 8 | fold-away-fitness | Fold-away fitness | category | `sports-and-fitness` | `/moments/small-space/fold-away-fitness` |
| 9 | under-2999 | Small-space under ₹2,999 | need | search: `small space under 2999` | `/moments/small-space/under-2999` |
| 10 | one-room-kit | One-room apartment kit | need | search: `studio apartment essentials` | `/moments/small-space/one-room-kit` |

### 13. Welcoming a new baby (`new-baby`)

| # | L2 slug | Chapter title | kind | Product source | Chapter URL |
|---|---------|---------------|------|----------------|-------------|
| 1 | explore | Explore nursery & baby | explore | `kids-exclusive` | `/moments/new-baby/explore` |
| 2 | kids-exclusive | Kids exclusive | category | `kids-exclusive` | `/moments/new-baby/kids-exclusive` |
| 3 | cots-sleep | Cots & sleep | category | `beds-and-mattresses` | `/moments/new-baby/cots-sleep` |
| 4 | soft-furnishings | Soft furnishings | category | `home-and-living-furnishings` | `/moments/new-baby/soft-furnishings` |
| 5 | storage-organisation | Storage & organisation | need | search: `nursery storage` | `/moments/new-baby/storage-organisation` |
| 6 | calm-lighting | Calm lighting | category | `lighting` | `/moments/new-baby/calm-lighting` |
| 7 | gentle-decor | Gentle décor | category | `home-decor` | `/moments/new-baby/gentle-decor` |
| 8 | monitor-comfort | Monitor & comfort appliances | category | `home-appliances` | `/moments/new-baby/monitor-comfort` |
| 9 | nursery-under-5000 | Nursery under ₹5,000 | need | search: `nursery under 5000` | `/moments/new-baby/nursery-under-5000` |
| 10 | new-parent-bundle | New-parent essentials bundle | need | search: `new baby essentials` | `/moments/new-baby/new-parent-bundle` |

### 14. Housewarming gifts to bring (`housewarming-gifts`)

| # | L2 slug | Chapter title | kind | Product source | Chapter URL |
|---|---------|---------------|------|----------------|-------------|
| 1 | explore | Explore housewarming gifts | explore | search: `housewarming gift` | `/moments/housewarming-gifts/explore` |
| 2 | decor-impress | Décor to impress | category | `home-decor` | `/moments/housewarming-gifts/decor-impress` |
| 3 | kitchen-gifts | Kitchen gifts | category | `kitchen-and-dining` | `/moments/housewarming-gifts/kitchen-gifts` |
| 4 | spiritual-blessings | Spiritual blessings | category | `spiritual-divine` | `/moments/housewarming-gifts/spiritual-blessings` |
| 5 | lighting-gifts | Lighting gifts | category | `lighting` | `/moments/housewarming-gifts/lighting-gifts` |
| 6 | soft-layers | Soft home layers | category | `home-and-living-furnishings` | `/moments/housewarming-gifts/soft-layers` |
| 7 | appliance-luxuries | Small appliance luxuries | category | `home-appliances` | `/moments/housewarming-gifts/appliance-luxuries` |
| 8 | corner-plants | Plants & corner accents | category | `home-decor` | `/moments/housewarming-gifts/corner-plants` |
| 9 | under-1499 | Gifts under ₹1,499 | need | search: `housewarming under 1499` | `/moments/housewarming-gifts/under-1499` |
| 10 | premium-hampers | Premium housewarming hampers | need | search: `housewarming hamper` | `/moments/housewarming-gifts/premium-hampers` |

### 15. Balcony & outdoor moments (`balcony-outdoor`)

| # | L2 slug | Chapter title | kind | Product source | Chapter URL |
|---|---------|---------------|------|----------------|-------------|
| 1 | explore | Explore outdoor moments | explore | search: `balcony outdoor` | `/moments/balcony-outdoor/explore` |
| 2 | sports-outdoor | Sports & outdoor fitness | category | `sports-and-fitness` | `/moments/balcony-outdoor/sports-outdoor` |
| 3 | compact-seating | Compact seating | category | `furniture-home-and-office` | `/moments/balcony-outdoor/compact-seating` |
| 4 | weather-furnishings | Weather-ready furnishings | category | `home-and-living-furnishings` | `/moments/balcony-outdoor/weather-furnishings` |
| 5 | outdoor-lighting | Outdoor-safe lighting | category | `lighting` | `/moments/balcony-outdoor/outdoor-lighting` |
| 6 | planters-decor | Planters & décor | category | `home-decor` | `/moments/balcony-outdoor/planters-decor` |
| 7 | grill-serve | Kitchen for grill & serve | category | `kitchen-and-dining` | `/moments/balcony-outdoor/grill-serve` |
| 8 | kids-outdoor | Kids outdoor play | category | `kids-exclusive` | `/moments/balcony-outdoor/kids-outdoor` |
| 9 | balcony-under-3499 | Balcony setup under ₹3,499 | need | search: `balcony under 3499` | `/moments/balcony-outdoor/balcony-under-3499` |
| 10 | evening-lounge | Evening lounge on the balcony | need | search: `balcony seating` | `/moments/balcony-outdoor/evening-lounge` |

---

## Master index — all 165 moment URLs

Use this as the sitemap / QA checklist when pages go live.

| Page ID | URL |
|---------|-----|
| H01 | `/moments/new-home` |
| H02 | `/moments/wfh` |
| H03 | `/moments/festive-spiritual` |
| H04 | `/moments/kids-play-study` |
| H05 | `/moments/gifting` |
| H06 | `/moments/refresh-room` |
| H07 | `/moments/hosting` |
| H08 | `/moments/sleep-better` |
| H09 | `/moments/home-gym` |
| H10 | `/moments/smarter-appliances` |
| H11 | `/moments/kitchen-upgrade` |
| H12 | `/moments/small-space` |
| H13 | `/moments/new-baby` |
| H14 | `/moments/housewarming-gifts` |
| H15 | `/moments/balcony-outdoor` |

### Chapter pages C001–C150 (complete list)

| ID | URL |
|----|-----|
| C001 | `/moments/new-home/explore` |
| C002 | `/moments/new-home/living-room-starters` |
| C003 | `/moments/new-home/bedroom-basics` |
| C004 | `/moments/new-home/kitchen-dining-first` |
| C005 | `/moments/new-home/storage-moves-with-you` |
| C006 | `/moments/new-home/light-every-room` |
| C007 | `/moments/new-home/make-it-yours` |
| C008 | `/moments/new-home/kids-rooms-first` |
| C009 | `/moments/new-home/spiritual-corner-setup` |
| C010 | `/moments/new-home/under-4999-starters` |
| C011 | `/moments/wfh/explore` |
| C012 | `/moments/wfh/desks-study-tables` |
| C013 | `/moments/wfh/chairs-long-hours` |
| C014 | `/moments/wfh/lighting-for-calls` |
| C015 | `/moments/wfh/cable-friendly-storage` |
| C016 | `/moments/wfh/desk-appliances` |
| C017 | `/moments/wfh/quiet-corners` |
| C018 | `/moments/wfh/fit-breaks` |
| C019 | `/moments/wfh/compact-under-2999` |
| C020 | `/moments/wfh/desk-chair-kits` |
| C021 | `/moments/festive-spiritual/explore` |
| C022 | `/moments/festive-spiritual/spiritual-shop` |
| C023 | `/moments/festive-spiritual/lighting-diyas` |
| C024 | `/moments/festive-spiritual/seating-for-guests` |
| C025 | `/moments/festive-spiritual/decor-accents` |
| C026 | `/moments/festive-spiritual/kitchen-for-gatherings` |
| C027 | `/moments/festive-spiritual/soft-layers` |
| C028 | `/moments/festive-spiritual/festive-gifts` |
| C029 | `/moments/festive-spiritual/under-999` |
| C030 | `/moments/festive-spiritual/ready-puja-corners` |
| C031 | `/moments/kids-play-study/explore` |
| C032 | `/moments/kids-play-study/kids-shop` |
| C033 | `/moments/kids-play-study/study-desks` |
| C034 | `/moments/kids-play-study/beds-for-kids` |
| C035 | `/moments/kids-play-study/toy-storage` |
| C036 | `/moments/kids-play-study/soft-furnishings` |
| C037 | `/moments/kids-play-study/active-play` |
| C038 | `/moments/kids-play-study/reading-light` |
| C039 | `/moments/kids-play-study/under-1999` |
| C040 | `/moments/kids-play-study/study-bundles` |
| C041 | `/moments/gifting/explore` |
| C042 | `/moments/gifting/decor-gifts` |
| C043 | `/moments/gifting/lighting-gifts` |
| C044 | `/moments/gifting/kitchen-gifts` |
| C045 | `/moments/gifting/cozy-gifts` |
| C046 | `/moments/gifting/spiritual-gifts` |
| C047 | `/moments/gifting/furniture-gifts` |
| C048 | `/moments/gifting/under-999` |
| C049 | `/moments/gifting/under-1999` |
| C050 | `/moments/gifting/under-2999` |
| C051 | `/moments/refresh-room/explore` |
| C052 | `/moments/refresh-room/living-room` |
| C053 | `/moments/refresh-room/bedroom` |
| C054 | `/moments/refresh-room/dining` |
| C055 | `/moments/refresh-room/lighting-updates` |
| C056 | `/moments/refresh-room/soft-furnishings` |
| C057 | `/moments/refresh-room/appliance-touch` |
| C058 | `/moments/refresh-room/kids-room` |
| C059 | `/moments/refresh-room/weekend-under-2999` |
| C060 | `/moments/refresh-room/statement-decor` |
| C061 | `/moments/hosting/explore` |
| C062 | `/moments/hosting/dining-serve` |
| C063 | `/moments/hosting/extra-seating` |
| C064 | `/moments/hosting/ambient-lighting` |
| C065 | `/moments/hosting/table-decor` |
| C066 | `/moments/hosting/linens-layers` |
| C067 | `/moments/hosting/kitchen-helpers` |
| C068 | `/moments/hosting/spiritual-touch` |
| C069 | `/moments/hosting/host-under-3000` |
| C070 | `/moments/hosting/last-minute-guests` |
| C071 | `/moments/sleep-better/explore` |
| C072 | `/moments/sleep-better/mattresses` |
| C073 | `/moments/sleep-better/beds-frames` |
| C074 | `/moments/sleep-better/bedding-layers` |
| C075 | `/moments/sleep-better/calm-lighting` |
| C076 | `/moments/sleep-better/calm-decor` |
| C077 | `/moments/sleep-better/kids-sleep` |
| C078 | `/moments/sleep-better/cooling-comfort` |
| C079 | `/moments/sleep-better/sleep-under-5000` |
| C080 | `/moments/sleep-better/bed-bundles` |
| C081 | `/moments/home-gym/explore` |
| C082 | `/moments/home-gym/sports-shop` |
| C083 | `/moments/home-gym/mats-basics` |
| C084 | `/moments/home-gym/gear-storage` |
| C085 | `/moments/home-gym/hydration-appliances` |
| C086 | `/moments/home-gym/kids-active` |
| C087 | `/moments/home-gym/balcony-workouts` |
| C088 | `/moments/home-gym/recovery-rest` |
| C089 | `/moments/home-gym/starter-under-2999` |
| C090 | `/moments/home-gym/compact-gym` |
| C091 | `/moments/smarter-appliances/explore` |
| C092 | `/moments/smarter-appliances/appliances-shop` |
| C093 | `/moments/smarter-appliances/kitchen-helpers` |
| C094 | `/moments/smarter-appliances/climate-comfort` |
| C095 | `/moments/smarter-appliances/cleaning-easier` |
| C096 | `/moments/smarter-appliances/wfh-comfort` |
| C097 | `/moments/smarter-appliances/energy-smart` |
| C098 | `/moments/smarter-appliances/decor-function` |
| C099 | `/moments/smarter-appliances/upgrade-under-3999` |
| C100 | `/moments/smarter-appliances/bundle-save` |
| C101 | `/moments/kitchen-upgrade/explore` |
| C102 | `/moments/kitchen-upgrade/kitchen-shop` |
| C103 | `/moments/kitchen-upgrade/cookware-tools` |
| C104 | `/moments/kitchen-upgrade/storage-organise` |
| C105 | `/moments/kitchen-upgrade/serveware` |
| C106 | `/moments/kitchen-upgrade/small-appliances` |
| C107 | `/moments/kitchen-upgrade/kitchen-lighting` |
| C108 | `/moments/kitchen-upgrade/spiritual-kitchen` |
| C109 | `/moments/kitchen-upgrade/upgrade-under-2499` |
| C110 | `/moments/kitchen-upgrade/full-refresh` |
| C111 | `/moments/small-space/explore` |
| C112 | `/moments/small-space/compact-furniture` |
| C113 | `/moments/small-space/vertical-storage` |
| C114 | `/moments/small-space/multi-use-pieces` |
| C115 | `/moments/small-space/light-no-clutter` |
| C116 | `/moments/small-space/minimal-decor` |
| C117 | `/moments/small-space/tight-kitchen` |
| C118 | `/moments/small-space/fold-away-fitness` |
| C119 | `/moments/small-space/under-2999` |
| C120 | `/moments/small-space/one-room-kit` |
| C121 | `/moments/new-baby/explore` |
| C122 | `/moments/new-baby/kids-exclusive` |
| C123 | `/moments/new-baby/cots-sleep` |
| C124 | `/moments/new-baby/soft-furnishings` |
| C125 | `/moments/new-baby/storage-organisation` |
| C126 | `/moments/new-baby/calm-lighting` |
| C127 | `/moments/new-baby/gentle-decor` |
| C128 | `/moments/new-baby/monitor-comfort` |
| C129 | `/moments/new-baby/nursery-under-5000` |
| C130 | `/moments/new-baby/new-parent-bundle` |
| C131 | `/moments/housewarming-gifts/explore` |
| C132 | `/moments/housewarming-gifts/decor-impress` |
| C133 | `/moments/housewarming-gifts/kitchen-gifts` |
| C134 | `/moments/housewarming-gifts/spiritual-blessings` |
| C135 | `/moments/housewarming-gifts/lighting-gifts` |
| C136 | `/moments/housewarming-gifts/soft-layers` |
| C137 | `/moments/housewarming-gifts/appliance-luxuries` |
| C138 | `/moments/housewarming-gifts/corner-plants` |
| C139 | `/moments/housewarming-gifts/under-1499` |
| C140 | `/moments/housewarming-gifts/premium-hampers` |
| C141 | `/moments/balcony-outdoor/explore` |
| C142 | `/moments/balcony-outdoor/sports-outdoor` |
| C143 | `/moments/balcony-outdoor/compact-seating` |
| C144 | `/moments/balcony-outdoor/weather-furnishings` |
| C145 | `/moments/balcony-outdoor/outdoor-lighting` |
| C146 | `/moments/balcony-outdoor/planters-decor` |
| C147 | `/moments/balcony-outdoor/grill-serve` |
| C148 | `/moments/balcony-outdoor/kids-outdoor` |
| C149 | `/moments/balcony-outdoor/balcony-under-3499` |
| C150 | `/moments/balcony-outdoor/evening-lounge` |

**Flat file for scripts:** [`buyer-web-app-api-local-mock/fixtures/moments/moments-v2.manifest.json`](buyer-web-app-api-local-mock/fixtures/moments/moments-v2.manifest.json) (**P0** — 165 nodes + URLs).

---

## Implementation phases

| Phase | Status | Deliverable |
|-------|--------|-------------|
| **P0** | **Done** | Catalog + `moments-v2.manifest.json` + `pnpm moments:manifest:validate` |
| **P1** | Done | `moments-v2` seed: 15 L1 + 150 L2 in Mongo; nav uses new tree; L2 `legacyPath` until PLPs |
| **P2** | Done | `moment_page_content` seed: default hero + 2–3 rails per chapter |
| **P3** | Done | Mock page API + BFF `GET .../moments/pages/...` |
| **P4** | Done | UI `/moments/[l1]/[[l2]]` SSR + design templates |
| **P5** | **Done** | `scripts/smoke-moments.sh`; mock `GET/PUT .../moments/content/:code`; `pnpm moments:content:patch` |

### P0 checklist

- [x] 15 L1 moments locked (product sign-off)
- [x] 10 L2 chapters each (150 total) defined in this doc
- [x] 165 canonical URLs (H01–H15, C001–C150)
- [x] Mongo field model documented (`moments` + `moment_page_content`)
- [x] `fixtures/moments/moments-v2.manifest.json` committed
- [x] `scripts/validate-moments-manifest.ts` passes

---

## Related files

| File | Role |
|------|------|
| `fixtures/moments/moments-v2.manifest.json` | **P0** source of truth (165 nodes, legacyPath) |
| `scripts/validate-moments-manifest.ts` | `pnpm moments:manifest:validate` |
| `scripts/seed-moments.ts` | **P1** — manifest → `moments` |
| `scripts/seed-moment-page-content.ts` | **P2** — manifest → `moment_page_content` |
| `scripts/validate-moment-page-content.ts` | `pnpm moments:content:validate` |
| `scripts/patch-moment-page-content.ts` | `pnpm moments:content:patch` — JSON patch → Mongo |
| `scripts/smoke-moments.sh` | **P5** — tree, pages, SSR, content read |
| `fixtures/moments/patches/rails.example.json` | Example rail-only patch file |
| `src/domain/moment-page.ts` | Page + rail types |
| `src/db/mongo-moment-page-content-repository.ts` | Content read + patch (P3/P5) |
| `src/db/mongo-moment-repository.ts` | Tree read |
| `src/features/moments/MomentPageView.tsx` | Hub + chapter SSR layout |
| `src/app/moments/[l1Code]/page.tsx` | 15 hub routes |
| `src/app/moments/[l1Code]/[l2Slug]/page.tsx` | 150 chapter routes |
| `buyer-web-app-ui-v1/.../getMomentPage()` | SSR data fetch |
| `buyer-web-app-ui-v1/.../getMomentTree()` | Header **Find Your Moments** dropdown |

---

## Design handoff

- **Hub template:** Hero + “Start here” (explore chapter) + grid of 9 other chapters + one curated rail.  
- **Chapter template:** Breadcrumb Find Your Moments → L1 → L2; hero; 2–4 product rails from Mongo; cross-link to related chapters.  
- **Feel-good:** Match category experience (`docs/DESIGN-PRINCIPLES.md`) — warm copy, illustration slot per L1.

Next step: **P5 complete** — run `./scripts/smoke-moments.sh` after stack up/rebuild; edit rails via patch script or mock PUT.
