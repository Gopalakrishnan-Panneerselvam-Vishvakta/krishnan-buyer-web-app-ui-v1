# Category PLP — below-fold merchandising footer (premium redesign)

**Status:** **Phases 0–6 complete.**

**Problem (from discovery PLP screenshots):** After the product grid, every leaf category shows the same stack of fallback blocks—**Buying guide**, **FAQ**, **Related categories**, **About {category}**—with generic resolver copy, mismatched width vs the filter + grid column, and repetitive “card on white” styling. The result reads as template boilerplate, not an enterprise premium catalogue.

**Goal:** One shared **merchandising footer** system that aligns with the discovery shell on **all** routes that use `CategorySectionRenderer`, looks intentional at premium bar, and stays **100% data-driven** (BFF sections + merchandising flags).

**Out of scope (this plan):** Site-wide footer (mTLS strip, footer trust tiles), premium department hub/chapter heroes, `/categories` index.

---

## Where this appears today

| Surface | Entry | Sections source |
|---------|--------|-----------------|
| Discovery PLP (flag on) | `CategoryDiscoveryView` | `page.sections` below `CategoryDiscoveryShell` |
| Classic PLP | `CategoryPageView` (template `plp`) | Same, below `CategoryProductListView` |
| Guided | `GuidedCategoryView` | Editorial blocks + rails (partial overlap) |
| Department landing | `DepartmentLandingView` | Full section stack (grids, promo, etc.) |

Mock fallback order (`buildFallbackSections` in `category-page-resolver.ts`):

1. `buyingGuide` → 2. `faq` → 3. `relatedCategories` (if siblings) → 4. `editorial` (“About …” + `longDescription` boilerplate)

Trust strip was removed; the remaining four types are what users see on screenshots.

---

## Root causes (code)

### 1. Layout / alignment

- `CategoryDiscoveryShell` renders inside `.search-results` (`padding-inline: 1in`, filter column + `.search-results__main`).
- Breadcrumbs (`CategoryPageHeader`) and **all** `CategorySectionRenderer` output sit **outside** that wrapper in a plain `space-y-[var(--ce-section-gap)]` column.
- Effect: PLP grid is inset and column-aligned; footer sections span the **full main content width**, visually “breaking” the page and fighting the filter rail.

Same pattern on classic PLP if list view uses search layout classes inconsistently.

### 2. Visual system

- Sections use ad hoc Tailwind (`rounded-xl`, `ring-1`, gradient buying guide) with **no shared footer chrome**.
- `ce-section-lead` accent rule exists in `category-tokens.css` but **is not used** on category sections (unlike Moments language noted in CSS comments).
- Headings reuse `ceTokens.sectionHeading` but spacing/subtitle treatment varies per file; no typographic rhythm between blocks.

### 3. Content policy

- Fallback `buyingGuide.body`, `defaultFaq`, and `defaultIntro().longDescription` are **identical patterns** on every leaf category (including the “merchandised dynamically from the catalogue” sentence in About).
- **Buying guide CTA** links to the same category path (“Browse products”) while the user is already on the PLP—feels broken.
- FAQ is always fully expanded (long scroll on mobile).
- **Related categories** chips are acceptable functionally but visually disconnected from the grid above.

### 4. Information architecture

- Order places **About** last after FAQ/related—SEO body duplicate of removed header intro.
- No grouping: four equal-weight blocks instead of one “Continue shopping” band + optional SEO accordion.

---

## Design direction (premium e‑commerce)

**Principles**

1. **Column parity:** Footer content aligns with **organic product column** (same left edge as grid, not full viewport minus gutters).
2. **Quiet luxury:** Neutral surface (`slate-50` band or top border), restrained typography, one accent line per module (`ce-section-lead`).
3. **Progressive disclosure:** FAQ collapsible; long About collapsed or truncated with “Read more” when fallback.
4. **Purposeful CTAs:** No self-referential “Browse products” on PLP; related categories become the primary navigation affordance.
5. **Fallback honesty:** When `meta.fallback.usedFallbackSections` / intro flags are set, shorten or hide boilerplate—not fake editorial.

**Reference patterns in repo**

- Search PLP: `.search-results` layout + product grid density (`globals.css` ~7692+).
- Page gutters: `.page-shell` / `--page-gutter*` (`.cursor/rules/page-gutters.mdc`)—footer must not double-pad.
- Premium departments: chapter/hub typography and rails (reuse spacing scale, not duplicate hero).

---

## Proposed architecture

### New UI shell: `CategoryMerchFooter`

Single wrapper used by discovery + classic PLP:

```tsx
<CategoryMerchFooter alignWith="discovery-main">
  <CategorySectionRenderer sections={plpFooterSections} variant="plp-footer" />
</CategoryMerchFooter>
```

**Responsibilities**

- Apply `.search-results` horizontal inset **or** a dedicated class `.category-merch-footer` that mirrors `.search-results__main` offset when a filter column is present (CSS grid area / `margin-inline-start` matching filter width `14.5rem + gap`).
- Top **hairline + spacing** separating commerce (grid) from editorial (footer).
- Optional `max-width` on prose blocks for readability (~`42rem` for FAQ/About).

**Section filtering helper** (`selectPlpFooterSections`)

| Template | Include in footer |
|----------|-------------------|
| Discovery / leaf PLP | `relatedCategories`, `faq`, `editorial` (conditional), **exclude** `buyingGuide` on PLP or replace with slim “Shopping tips” strip |
| Department / guided | Keep existing richer sections above fold; footer subset only on PLP escape |

Centralize in one module so `CategoryDiscoveryView` and `CategoryPageView` do not diverge.

### CSS tokens (`category-tokens.css`)

Add:

- `--ce-footer-gap`, `--ce-footer-prose-max`, `--ce-footer-surface`
- `.category-merch-footer` layout rules (desktop filter offset)
- `.ce-section-lead` on all footer `<h2>` headers
- `.ce-plp-footer-band` for grouped related + optional tips row

---

## Phase plan

### Phase 0 — Layout fix (blocking) ✅

**Deliverables**

- `CategoryMerchFooter.tsx` + CSS alignment with discovery shell.
- Move `CategorySectionRenderer` (PLP footer sections) inside footer wrapper in:
  - `CategoryDiscoveryView.tsx`
  - `CategoryPageView.tsx` (plp branch)
- Align breadcrumbs: wrap header row in same horizontal inset as `.search-results` (or move breadcrumbs inside shell intro row) so trail lines up with grid.

**Acceptance**

- On `/categories/kids-exclusive/kids-furniture/children-chairs`, left edge of Related/FAQ/About matches product cards, not filter column.
- No horizontal double-padding vs `page-shell`.

**Verify:** Visual check at `lg` and `xl`; compare filter open/closed.

---

### Phase 1 — Unified section chrome ✅

**Deliverables**

- `CategorySectionRenderer` prop `variant: 'default' | 'plp-footer'`.
- Shared `CategorySectionHeader` (title, subtitle, `ce-section-lead`).
- Footer variant: reduced vertical gap, shared surface (no per-section random gradients).

**Files**

- `sections/*.tsx` — refactor headers to shared component.
- Remove one-off buying guide gradient in favor of footer band styling.

---

### Phase 2 — Section-by-section UX ✅

| Section | Change |
|---------|--------|
| **Related categories** | Horizontal scroll rail on mobile; desktop wrap with larger chips; optional 48px thumb; subtitle de-emphasized. Primary “Continue exploring” module—**first** in footer order on PLP. |
| **FAQ** | `<details>` accordion pattern (one open at a time optional); compact density; schema.org FAQPage unchanged in JSON-LD source. |
| **Buying guide** | **PLP:** hide default fallback entirely **or** 1-line tips + link to help centre—not same-path CTA. **Guided/department:** keep richer block above fold. |
| **Editorial / About** | Show only if authored **or** trimmed fallback (max 2 sentences). Collapse behind “About this category” expander when `usedFallbackIntro`. Remove internal “storefront code changes” sentence from mock default. |

---

### Phase 3 — Resolver & contract (mock + BFF) ✅

**Deliverables**

- `plpFooterSectionOrder` in resolver: related → faq → editorial (skip empty).
- `buildFallbackSections`: split **`plpFooterSections`** vs **`landingSections`** by `template`.
- Shorter `defaultIntro().longDescription` for SEO JSON-LD only; optional `intro.seoBody` vs `intro.displayBody` if needed later.
- Flag: `meta.fallback.usedFallbackSections` drives UI truncation (already on discovery meta via page fallback).

**Tests**

- `category-page-content.test.ts` / discovery contract: assert PLP payload omits buying guide or marks it `visibility: 'landing-only'`.
- No UI string changes required for authored merchandising.

---

### Phase 4 — Accessibility & performance ✅

- Accordion: keyboard, `aria-expanded`, focus ring consistent with search filters.
- Reduce DOM height on initial paint (collapsed FAQ/About).
- Maintain section `id`s for anchor links from admin preview.

**Shipped:** FAQ footer accordion starts collapsed; `aria-controls` + arrow/Home/End keyboard nav; shared `.category-interactive-focus`; section root `id={section.id}` with `scroll-margin-top` for `#faq`-style anchors; fallback About stays in closed `<details>`.

---

### Phase 5 — Admin & preview ✅

- `CategoryPageEditor`: label which sections appear on **PLP footer** vs landing.
- Preview tab reflects footer variant when path is leaf PLP.

**Shipped:** `category-section-placement.ts` badges + visibility override; template pill (Leaf PLP / Guided / Department); leaf preview iframe + link use `#merch-footer`; buyer footer wrapper `id="merch-footer"`.

---

### Phase 6 — Rollout & verification ✅

1. `./scripts/buyer-stack-rebuild-apps.sh`
2. Extend `scripts/smoke-category-discovery.sh`: footer wrapper class present; no buying-guide CTA duplicate href on same path.
3. Spot-check: Kids L3 PLP, Furniture L3 PLP, classic `?plp=1` from premium chapter.
4. Update `CATEGORY-PLP-DISCOVERY-PLAN.md` “Below fold” row to reference this plan.

**Shipped:** `catalogue-merch-footer:phase6:validate` (BFF `plpFooterSections` contract); smoke asserts `.category-merch-footer`, `#merch-footer`, `.category-section-stack--plp-footer`, and same-path buying-guide CTA guard on discovery PLP + furniture `?plp=1` escape.

---

## Implementation order (recommended)

```mermaid
flowchart LR
  P0[Phase 0 Layout] --> P1[Phase 1 Chrome]
  P1 --> P2[Phase 2 Section UX]
  P2 --> P3[Phase 3 Resolver content]
  P3 --> P4[Phase 4 A11y]
  P4 --> P6[Phase 6 Ship]
  P5[Phase 5 Admin] --> P6
```

**Minimum shippable improvement:** Phase 0 + Phase 2 (related order + FAQ accordion + hide boilerplate About) — largest perceptual gain with smallest API change.

---

## Risks

| Risk | Mitigation |
|------|------------|
| Filter column width changes | Centralize offset in CSS variable tied to `.search-results__filters` width |
| SEO loss from hiding About | Keep full text in JSON-LD; visible truncated copy |
| Guided/department regression | `variant` + section filter by template |
| Double gutters | Footer wrapper inherits search inset only, not `page-shell` padding |

---

## Open decisions (need product call)

1. **Remove buying guide on all leaf PLPs** vs slim tips row?
2. **Hide entire About block** when fallback vs truncate?
3. Should **Related categories** move **above** pagination (within shell) for stronger discovery?

---

## File touch list (execution)

| Area | Files |
|------|--------|
| Layout | `CategoryDiscoveryView.tsx`, `CategoryPageView.tsx`, `CategoryMerchFooter.tsx`, `category-tokens.css`, `globals.css` (optional shared vars) |
| Sections | `CategorySectionRenderer.tsx`, `sections/EditorialSection.tsx`, `FaqTrustSections.tsx`, `RelatedCategoriesSection.tsx`, new `CategorySectionHeader.tsx` |
| Data | `category-page-resolver.ts`, `category-discovery-page-resolver.ts` (if sections composed there), tests |
| Docs | This file, `CATEGORY-PLP-DISCOVERY-PLAN.md` addendum |

**Estimated effort:** Phase 0–2 ~1–2 days UI; Phase 3 ~0.5 day mock/tests; Phase 5 optional +0.5 day admin.
