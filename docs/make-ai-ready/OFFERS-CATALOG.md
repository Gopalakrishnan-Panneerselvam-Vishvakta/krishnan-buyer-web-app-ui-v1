# Eythal Find Your Offers — locked catalog (OP0)

**Status:** **OP0 complete** — 6 L1 × 10 L2, manifest + validator.  
**Experience plan:** [`FIND-YOUR-OFFERS-EXPERIENCE-PLAN.md`](FIND-YOUR-OFFERS-EXPERIENCE-PLAN.md)  
**Last updated:** 2026-07-22  
**Repos:** `buyer-web-app-api-local-mock` (Mongo + gateway), `buyer-web-app-bff-v1`, `buyer-web-app-ui-v1`

Offers are **merchandising navigation** (deals, best sellers, clearance). They are **not** the product taxonomy (`categories`) and **not** life-moment intent (`moments`). L2 pages will load products via **mood queries** (OP9+).

---

## Locked counts

| Item | Value |
|------|------:|
| L1 offer rails | **6** |
| L2 subsections per L1 | **10** |
| L2 total | **60** |
| Program hub URL | **`/deals`** |
| Canonical URLs (hub + tree) | **67** |

---

## Locked L1 rails

| # | `l1Code` | Nav label | Hub URL |
|---|----------|-----------|---------|
| 1 | `todays-deals` | Today's Deals | `/deals/todays-deals` |
| 2 | `best-sellers` | Best Sellers | `/deals/best-sellers` |
| 3 | `new-on-eythal` | New on Eythal | `/deals/new-on-eythal` |
| 4 | `member-offers` | Member-only offers | `/deals/member-offers` |
| 5 | `clearance` | Clearance & markdowns | `/deals/clearance` |
| 6 | `bundle-save` | Bundle & save | `/deals/bundle-save` |

---

## URL model

| Type | Pattern | Count |
|------|---------|------:|
| **Program hub** | `/deals` | 1 |
| **L1 hub** | `/deals/{l1Code}` | 6 |
| **L2 subsection** | `/deals/{l1Code}/{l2Slug}` | 60 |

Nav **Offers** flyout: L1 → **10 L2 links** (same slugs as Mongo).

---

## L2 kinds

| `kind` | Role |
|--------|------|
| `explore` | Primary “see all” subsection (`slug: explore`, always sortOrder 1) |
| `category` | Department- or room-themed slice |
| `mechanic` | Price band, % off, bundle save rules (resolved in OP9 mood catalog) |

---

## Full menu — 60 L2 pages

### Today's Deals (`todays-deals`)

| slug | kind | Label |
|------|------|-------|
| explore | explore | Explore all today's deals |
| furniture | category | Furniture deals |
| kitchen-dining | category | Kitchen & dining deals |
| home-appliances | category | Home appliances deals |
| home-decor | category | Decor & lighting deals |
| beds-mattresses | category | Beds & mattresses deals |
| lighting | category | Lighting deals |
| under-999 | mechanic | Under ₹999 |
| under-2999 | mechanic | Under ₹2,999 |
| under-4999 | mechanic | Under ₹4,999 |

### Best Sellers (`best-sellers`)

| slug | kind | Label |
|------|------|-------|
| explore | explore | Shop all best sellers |
| furniture | category | Top in furniture |
| kitchen-dining | category | Top in kitchen |
| home-appliances | category | Top in appliances |
| kids | category | Top for kids |
| gifts | category | Top gifts |
| beds-mattresses | category | Top in beds & mattresses |
| home-decor | category | Top in home décor |
| under-1999 | mechanic | Best sellers under ₹1,999 |
| under-4999 | mechanic | Best sellers under ₹4,999 |

### New on Eythal (`new-on-eythal`)

| slug | kind | Label |
|------|------|-------|
| explore | explore | See all new |
| furniture | category | New furniture |
| home-decor | category | New decor |
| kitchen-dining | category | New kitchen |
| home-appliances | category | New appliances |
| kids | category | New for kids |
| beds-mattresses | category | New beds & mattresses |
| lighting | category | New lighting |
| this-week | mechanic | Just landed this week |
| under-2999 | mechanic | New under ₹2,999 |

### Member-only offers (`member-offers`)

| slug | kind | Label |
|------|------|-------|
| explore | explore | All member deals |
| furniture | category | Member furniture deals |
| kitchen-dining | category | Member kitchen deals |
| home-appliances | category | Member appliances deals |
| home-decor | category | Member décor deals |
| beds-mattresses | category | Member sleep deals |
| kids | category | Member kids deals |
| extra-percent | mechanic | Extra % off for members |
| early-access | mechanic | Early access drops |
| under-1999 | mechanic | Member picks under ₹1,999 |

### Clearance & markdowns (`clearance`)

| slug | kind | Label |
|------|------|-------|
| explore | explore | Shop all clearance |
| furniture | category | Furniture clearance |
| kitchen-dining | category | Kitchen clearance |
| home-decor | category | Decor clearance |
| living-room | category | Living room clearance |
| bedroom | category | Bedroom clearance |
| home-appliances | category | Appliances clearance |
| off-30 | mechanic | 30% off and more |
| off-50 | mechanic | 50% off and more |
| last-pieces | mechanic | Last pieces |

### Bundle & save (`bundle-save`)

| slug | kind | Label |
|------|------|-------|
| explore | explore | All bundles |
| living-room | category | Living room sets |
| bedroom | category | Bedroom sets |
| dining | category | Dining sets |
| wfh | category | Work-from-home kits |
| kids-room | category | Kids room bundles |
| home-appliances | category | Appliance bundles |
| outdoor-living | category | Balcony & outdoor sets |
| save-10 | mechanic | Save 10%+ on bundles |
| save-20 | mechanic | Save 20%+ on bundles |

**Codes:** L2 Mongo `code` = `{l1Code}--{slug}` (e.g. `todays-deals--under-999`).  
**Mood id (OP9):** same as `code`. **Theme id:** L1 `code` on all nodes under that rail.

---

## Mongo data model

Database: **`buyer_catalogue`**, collection: **`offers`**, source: **`offers-v1`**.

| Field | L1 | L2 | Notes |
|-------|----|----|-------|
| `code` | `todays-deals` | `todays-deals--explore` | Unique |
| `name` | Display | Display | |
| `level` | `1` | `2` | |
| `parentCode` | `null` | L1 code | |
| `slug` | = L1 code | URL segment | OP0 |
| `sortOrder` | 1–6 | 1–10 | |
| `path` | `/deals/...` | `/deals/.../slug` | Canonical |
| `kind` | `explore` | `explore` \| `category` \| `mechanic` | |
| `themeId` | L1 code | inherit L1 | UI theme registry (OP1) |
| `moodId` | `{l1}--explore` | = `code` | Mood catalog key (OP9) |
| `active` | `true` | `true` | |
| `source` | `offers-v1` | `offers-v1` | |
| `updatedAt` | date | date | |

---

## Fixtures & scripts

| Asset | Path |
|-------|------|
| Tree source | `buyer-web-app-api-local-mock/scripts/offers-tree-lib.ts` |
| Manifest | `buyer-web-app-api-local-mock/fixtures/offers/offers-v1.manifest.json` |

```bash
cd buyer-web-app-api-local-mock
pnpm offers:manifest:export
pnpm offers:tree:validate
MONGODB_URI=mongodb://127.0.0.1:27017/buyer_catalogue pnpm offers:seed
pnpm exec vitest run tests/offers-tree.test.ts
```

---

## API (today)

| Layer | Path | Status |
|-------|------|--------|
| Mock | `GET /catalogue/v1/offers/tree` | **Live** (nav tree) |
| BFF | `GET /bff/v1/offers/tree` | **Live** |
| Page composer | `GET .../offers/pages/:l1/:l2?` | **Live** (mock OP10, BFF OP11) |

After seed, refresh BFF cache: `POST /bff/v1/offers/refresh`.

---

## Program complete (OP0–OP14)

Find Your Offers is wired end-to-end: nav tree → mood catalog → page content → mock/BFF page APIs → UI SSR at `/deals/**`.

### QA commands

```bash
./scripts/smoke-offers-experience.sh
cd buyer-web-app-api-local-mock && BFF_BASE_URL=http://127.0.0.1:8091 pnpm offers:bff:crawl -- --sample 12
curl -X POST http://127.0.0.1:8091/bff/v1/offers/refresh
```

```bash
cd buyer-web-app-api-local-mock
MONGODB_URI=mongodb://127.0.0.1:27017/buyer_catalogue pnpm offers:seed
MONGODB_URI=mongodb://127.0.0.1:27017/buyer_catalogue pnpm offers:mood:seed
MONGODB_URI=mongodb://127.0.0.1:27017/buyer_catalogue pnpm offers:content:seed
pnpm offers:content:validate   # build gate, no Mongo
```

### Content API (mock)

| Method | Path |
|--------|------|
| GET | `/catalogue/v1/offers/content/:offerCode` |
| PUT | `/catalogue/v1/offers/content/:offerCode` |
