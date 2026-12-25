# Find Your Offers — Enterprise experience build plan

**Program:** Shop-by-deal on Eythal — **6 L1 offer rails × 10 L2 subsections** (66 URLs: 1 program hub + 6 L1 hubs + 60 L2 mood pages).  
**Canonical nav seed:** `buyer-web-app-api-local-mock/scripts/offers-tree-lib.ts` (`OFFERS_TREE`, `source: offers-v1`, paths under **`/deals/…`**).  
**Catalog lock:** [`OFFERS-CATALOG.md`](OFFERS-CATALOG.md) — **OP0 done**.  
**Design north star:** Eythal **home** (`src/features/home/`) + **feel-good** bar in `buyer-web-app-ui-v1/docs/DESIGN-PRINCIPLES.md` + **category experience** tokens (`category-tokens.css`, `ceTokens`).  
**Reference implementation:** Find Your Moments (`FIND-YOUR-MOMENTS-EXPERIENCE-PLAN.md`, `MOMENTS-CATALOG.md`) — same tiered architecture, different taxonomy and query rules.

---

## 1. What you asked for (mapped to delivery)

| Your requirement | Plan answer |
|------------------|-------------|
| Main feel-good page for **6** offer sections with all subsections | **Tier A** — program hub at **`/deals`** (upgrade today’s flat deals page into an offers “front door” listing all 6 L1 rails + 10 tiles each) |
| Home-like design standards | Shared **`OfferExperienceShell`**, gradients, `.page-shell`, `ServiceStrip`, product rails = home `ProductCard` / carousel patterns |
| e.g. **Today’s Deals** lists **10** categories with **own themed** tiles | **Tier B** — `/deals/todays-deals` with **`OfferSubsectionMosaic`** (10 tiles; per-tile mood token from data) |
| Click **Explore today’s deals** → dynamic mood results | **Tier C** — `/deals/todays-deals/explore` — **one SSR template**, products from **mood query** |
| **6** individual L1 pages + same standard; L2 dynamic | **6 bespoke L1 themes** + **1 L2 template × 60 moods** (not 66 custom layouts) |
| Phased: **L1 first**, then **L2 SSR** | Phases **OP2–OP8** (program + L1), then **OP9–OP12** (mood catalog + L2 template + API) |
| Same integration shape, different products per mood | **`offer_mood_catalog`** + resolver → search / deals / category PLP (same pipeline as `moment_mood_catalog`) |

**Note:** Today’s seed has **48 L2 rows** (7–9 per L1). **OP0** normalizes to **10 L2 per L1** (60 total) so every L1 hub matches your “10 subsections” rule and nav flyouts stay even.

---

## 2. Experience architecture (three tiers)

| Tier | Route pattern | Count | Design intent | Product source |
|------|----------------|------:|---------------|----------------|
| **A — Program hub** | `/deals` | 1 | Feel-good front door: hero + **6 offer pillars**, each previewing **10 subsection tiles** | Links + optional “editor’s picks” rail; no hardcoded copy in components |
| **B — L1 themed hub** | `/deals/{l1Code}` | 6 | **Individual feel** per rail (palette, hero art, copy). Layout contract: **hero → 10-tile mosaic → 1 signature rail → optional secondary rail** | L1 default mood + merchandising from `offer_page_content` |
| **C — L2 mood chapter** | `/deals/{l1Code}/{l2Slug}` | 60 | **Single enterprise template**; variation from **mood data** (gradients, eyebrow, rail titles), not bespoke React pages | **`offer_mood_catalog.primaryQuery`** → search / deals index / category codes |

**Principle:** Design **7 unique surfaces** (1 program + 6 L1) + **1 L2 template × 60 moods** — mirror Moments (1 + 15 + 150), smaller scope.

### 2.1 Locked L1 rails (from seed)

| # | `l1Code` | Display name | Hub path |
|---|----------|--------------|----------|
| 1 | `todays-deals` | Today's Deals | `/deals/todays-deals` |
| 2 | `best-sellers` | Best Sellers | `/deals/best-sellers` |
| 3 | `new-on-eythal` | New on Eythal | `/deals/new-on-eythal` |
| 4 | `member-offers` | Member-only offers | `/deals/member-offers` |
| 5 | `clearance` | Clearance & markdowns | `/deals/clearance` |
| 6 | `bundle-save` | Bundle & save | `/deals/bundle-save` |

L2 slugs today include `explore`, department slices (`furniture`, `kitchen-dining`, …), and **mechanics** (`under-999`, `off-30`, `save-20`, …). After OP0, each L1 has exactly **10** rows: **`explore`** + 9 themed subsections (mix of category + mechanic kinds).

---

## 3. Design standards (align with Eythal home)

| Home / category pattern | Offers use |
|-------------------------|------------|
| Hero bands + soft blobs (`DealsPageView`, home hero) | L1 hero + program hero |
| `ShopCardsGrid` / department tiles | Program: 6 pillar cards; L1: **10 subsection mosaic** |
| `OneRowOneMood` | L1 signature rail + L2 primary product row |
| `ServiceStrip`, trust copy | Program hub + optional L1 footer |
| `ProductCard` + carousels | All rails (same as search/PLP) |
| `.page-shell`, `--brand-blue`, `--brand-accent` | `OfferExperienceShell` + `offer-experience-tokens.css` |
| `prefers-reduced-motion` | Required on all offer motion (copy category tokens pattern) |

**Shared UI kit (build once — OP1):**

```text
buyer-web-app-ui-v1/src/features/offers/experience/
  OfferExperienceShell.tsx       # width, breadcrumbs, SEO
  OfferProgramHubView.tsx        # tier A
  OfferL1HubView.tsx             # tier B — theme prop
  OfferSubsectionMosaic.tsx      # 10 tiles — per-subsection mood tokens
  OfferChapterTemplate.tsx       # tier C — single SSR layout
  OfferMoodRail.tsx              # primary row + mood header
  themes/
    registry.ts                  # l1Code → OfferThemeTokens
    tokens.css                   # --offer-accent, --offer-hero-gradient
    l1/todays-deals.theme.ts     # per-L1 (OP3–OP8)
  mood/
    types.ts                     # OfferMoodProfile (query, tone, design)
    deriveOfferMood.ts           # L2 code → mood (fallback until catalog wired)
```

**Copy tone:** Warm, celebratory (“curated for you”, “worth opening today”) — parallel to Moments, without life-moment language.

---

## 4. Data model (Mongo + fixtures)

Keep **`offers`** collection for nav (already seeded). **Add** experience collections; do **not** merge into `categories`.

### 4.1 `offers` (nav tree) — extend optional fields

| Field | L1 | L2 | Purpose |
|-------|----|----|---------|
| `themeId` | ✓ | inherit | Links to UI theme registry |
| `moodId` | — | ✓ | Stable key for catalog + analytics |
| `kind` | ✓ (`explore`) | ✓ | `explore` \| `category` \| `mechanic` (already in seed) |
| `heroImageKey` | ✓ | optional | `/assets/offers/...` |
| `subsectionTileImageKey` | — | ✓ | Mosaic tile art |

### 4.2 `offer_mood_catalog` (new — one doc per L2 + optional L1 default)

Mirror `moment_mood_catalog`:

| Field | Purpose |
|-------|---------|
| `moodId` | e.g. `todays-deals--explore` |
| `offerCode` | L2 `code` from tree |
| `tone` | `warm` \| `calm` \| `festive` \| `value` \| `premium` \| `urgent` … |
| `primaryQuery` | `{ type: "search", q, dealIds? }` \| `{ type: "deals", campaignSlug? }` \| `{ type: "category", codes[] }` \| `{ type: "mechanic", maxPriceMinor?, minDiscountPercent? }` |
| `secondaryQueries` | Optional extra rails |
| `design` | `accent`, `heroGradient`, `tileIcon`, `eyebrow` |
| `railLabels` | Primary / secondary headings |

**Resolution order (same as Moments XP18):**  
`offer_mood_catalog.primaryQuery` → search/deals API → fallback `offer_page_content` rails → static deal IDs.

### 4.3 `offer_page_content` (new — hero + rails per L1/L2)

| Field | Purpose |
|-------|---------|
| `offerCode` | L1 or L2 code |
| `hero` | eyebrow, title, subtitle, ctaLabel, imageUrl |
| `sections` | Editorial blocks (optional) |
| `rails` | Curated product/deal rails when query alone is thin |

### 4.4 Assets

- **`public/assets/offers/`** — L1 heroes, L2 mosaic SVG/WebP (generator script mirroring `generate-category-sponsor-art.mjs` / moments art pipeline).
- Tile art **must** reflect subsection meaning (e.g. clearance = value/urgent; member = premium lock motif).

---

## 5. API & BFF (to build)

Today: **`GET /bff/v1/offers/tree`** (nav only). **No** offer page composer yet.

| Layer | Method | Path | Purpose |
|-------|--------|------|---------|
| Mock | GET | `/catalogue/v1/offers/tree` | Nav (may exist or mirror categories tree shape) |
| Mock | GET | `/catalogue/v1/offers/pages/:l1Code` | L1 hub SSR payload |
| Mock | GET | `/catalogue/v1/offers/pages/:l1Code/:l2Slug` | L2 mood chapter SSR payload |
| Mock | GET | `/catalogue/v1/offers/program` | Optional single payload for `/deals` hub |
| BFF | GET | `/bff/v1/offers/pages/:l1Code` | Pass-through + Redis (short TTL) |
| BFF | GET | `/bff/v1/offers/pages/:l1Code/:l2Slug` | Pass-through + mood profile |
| BFF | GET | `/bff/v1/offers/program` | Program hub |
| BFF | POST | `/bff/v1/offers/refresh` | Evict offer caches (after seed) |

**Page response shape** (align with `MomentPageResponse`):

- `context` — code, name, level, kind, paths, breadcrumbs  
- `hero` — merchandising  
- `subsections` or `chapters` — 10 tiles for L1  
- `rails[]` — `{ id, title, items[] }` resolved from mood  
- `moodProfile` — tone + design for L2 template  

**UI clients:** extend `src/lib/bff/catalogue/client.ts` with `getOfferProgram()`, `getOfferPage(l1, l2?)`.

---

## 6. App Router (SSR)

| Route file | Tier | Fetches |
|------------|------|---------|
| `src/app/deals/page.tsx` | A | `getOfferProgram()` or compose tree + previews |
| `src/app/deals/[l1Code]/page.tsx` | B | `getOfferPage(l1Code)` → `OfferL1HubView` |
| `src/app/deals/[l1Code]/[l2Slug]/page.tsx` | C | `getOfferPage(l1Code, l2Slug)` → `OfferChapterTemplate` |

**Important:** Seed paths are already `/deals/{l1}` — **do not** introduce a conflicting `/offers` URL; nav `offerTree` hrefs stay as seeded.

Migrate legacy **`DealsPageView`** campaign UI into either:

- Program hub “all campaigns” subsection, or  
- L2 `kind: mechanic` / dedicated `explore` mood pointing at existing `getDeals()` promotions client.

---

## 7. Phase sequence (implementation order)

Reply with **`OPn`** to execute that phase in a follow-up session.

| Phase | Name | Deliverable | Depends on |
|-------|------|-------------|------------|
| **OP0** | Scope lock & taxonomy | `OFFERS-CATALOG.md`; normalize **`OFFERS_TREE`** to **10 L2 × 6 L1**; extend `offers` seed; validator + manifest JSON — **done** |
| **OP1** | Experience kit | `features/offers/experience/*` shell, tokens, registry skeleton, Storybook-less smoke in UI — **done** |
| **OP2** | Program hub **`/deals`** | `OfferProgramHubView` — 6 pillars × 10 subsection previews; home-like hero; wire route — **done** |
| **OP3** | L1 **`todays-deals`** | Theme file + hero art + mosaic styling + signature rail — **done** |
| **OP4** | L1 **`best-sellers`** | Same contract as OP3 — **done** |
| **OP5** | L1 **`new-on-eythal`** | Same — **done** |
| **OP6** | L1 **`member-offers`** | Same — **done** |
| **OP7** | L1 **`clearance`** | Same — **done** |
| **OP8** | L1 **`bundle-save`** | Same — **done** |
| **OP9** | Mood catalog | `offer_mood_catalog` seed (66 moods), `pnpm offers:mood:validate`, query map doc — **done** |
| **OP10** | Mock resolver + page API | `offer-page-resolver.ts`, routes, rails from mood queries — **done** |
| **OP11** | BFF + UI SSR wiring | BFF controllers, `getOfferPage*`, **`/deals/[l1]`** and **`/deals/[l1]/[l2]`** routes | OP10, OP3–OP8 |
| **OP12** | L2 template | `OfferChapterTemplate` — dynamic SSR only; all 60 slugs use one layout — **done** |
| **OP13** | Content & assets | `offer_page_content` seed, `/assets/offers` generator, optional admin read API — **done** |
| **OP14** | QA & pipeline | `scripts/smoke-offers-experience.sh`, BFF crawl, `POST /offers/refresh`, rebuild hook — **done** |

### 7.1 Recommended execution waves

```text
Wave 1 — Foundation (data + kit)
  OP0 → OP1

Wave 2 — All L1 “feel” pages (your priority)
  OP2 → OP3 → OP4 → OP5 → OP6 → OP7 → OP8
  (Each L1 can ship independently once OP1 exists; OP2 program hub can lag one L1 pilot.)

Wave 3 — Dynamic L2 + integration
  OP9 → OP10 → OP11 → OP12

Wave 4 — Polish & ops
  OP13 → OP14
```

### 7.2 Parallelism

| Can run in parallel | Notes |
|---------------------|--------|
| OP3–OP8 | Six different theme files + art; no shared React forks |
| OP9 + OP13 | Mood queries vs hero copy/assets |
| OP10 + OP2 | Backend resolver vs program hub UI after OP1 |

**Gate before L2 goes live:** OP9 + OP10 + OP12 must be green so **`explore`** and mechanic pages return real products.

---

## 8. L2 mood → products (integration contract)

One resolver module in mock-api (mirror `moment` + search stack):

```text
resolveOfferMoodProducts(moodProfile, paging)
  → search:  GET /search/v1/query?q=&dealIds=&maxPriceMinor=…
  → deals:   existing promotions/deals service (campaign slug)
  → category: listProductsByCategoryCodes (Mongo PLP)
  → mechanic: compose search filters from mechanic slug rules
```

**Examples (illustrative — finalized in OP9):**

| L2 example | `primaryQuery` intent |
|------------|------------------------|
| `todays-deals/explore` | Active deal SKUs + sort by discount |
| `todays-deals/furniture` | Category codes for furniture L1 + deal filter |
| `todays-deals/under-999` | `maxPriceMinor: 99900` + active deals |
| `clearance/off-50` | `minDiscountPercent: 50` |
| `member-offers/explore` | Member-eligible deal set (flag on deal docs) |

All L2 pages share **`OfferChapterTemplate`**: hero from mood + **`OfferMoodRail`** (primary) + optional secondary rails + related subsections strip.

---

## 9. Acceptance criteria (per tier)

| Tier | Checks |
|------|--------|
| A | `/deals` SSR 200; shows **6** L1 pillars; each links to L1 hub; feel-good hero matches DESIGN-PRINCIPLES |
| B | Each `/deals/{l1}` shows **10** mosaic tiles; unique theme vs other L1; `explore` CTA works |
| C | Any `/deals/{l1}/{l2}` 200; **one** template; `products`/rails length > 0 when catalog seeded; mood changes accent/gradient |
| Integration | Same BFF shape for all L2; changing `primaryQuery` in Mongo changes products without UI deploy |
| Ops | `pnpm offers:seed`, `offers:mood:seed`, `POST /bff/v1/offers/refresh`, smoke script green |

---

## 10. Relationship to other programs

| Program | Role |
|---------|------|
| **Categories** | Product taxonomy PLP (`/categories/...`) — unchanged |
| **Moments** | Life-intent navigation (`/moments/...`) — parallel pattern, separate tree |
| **Offers / Deals** | Merchandising & price-led navigation (`/deals/...`) — **this plan** |
| **Promotions API** | Campaign/deal entities — **queried by** offer moods, not duplicated in UI |

---

## 11. Next step

Start with **`OP1`** (shared kit), then **`OP3`** (pilot L1 **Today's Deals**) before building all six L1 hubs (**OP3–OP8**) and the program hub (**OP2**).

When ready, reply **`OP11`** (BFF + L2 SSR routes) or **`OP12`** (chapter template wiring).
