# Development Standards

## Repository

`buyer-web-app-ui-v1` — Buyer Web UI (Next.js)

---

## Technology Baseline

| Tool | Version | Notes |
|------|---------|-------|
| Node.js | v26.5.0 (Current) | Use version in `.nvmrc` when added |
| pnpm | 11.13.0 | **Only** approved package manager |
| Next.js | 16.2.10 | App Router |
| React | 19.2.7 | |
| TypeScript | 7.0.2 | `strict: true`; run `pnpm typecheck` (Next build skips internal TS check — TS 7.0 + Next 16.2 worker gap) |
| Tailwind CSS | 4.3 | Minimal custom CSS |
| ESLint | TBD | Next.js recommended config |
| Vitest | TBD | Unit + component tests |
| Playwright | TBD | E2E |

Do not add npm/yarn lockfiles.

---

## Code Organisation

```text
src/
├── app/              # routes only — thin pages
├── components/       # reusable UI (common, commerce, forms, layout)
├── features/         # domain feature modules
├── lib/bff/          # ALL remote API access
├── lib/configuration/
├── types/
└── tests/
```

### Rules

- **No raw `fetch` in components** — use `src/lib/bff/`
- **Server Components by default** — `"use client"` only when necessary
- **Colocate** feature code under `features/<domain>/`
- **View models** — map BFF DTOs before spreading through UI trees
- **Module catalog** — every page maps to an ID in `docs/MODULE-CATALOG.md` (storefront complete; see optimization section there)

---

## TypeScript

- `strict: true` in `tsconfig.json`
- No `any` without explicit justification comment
- Prefer `interface` for object shapes; `type` for unions
- Path alias: `@/*` → `src/*`

---

## React / Next.js

| Pattern | Standard |
|---------|----------|
| Data fetching (initial) | Server Component → BFF client |
| Interactive UI | Client Component island |
| Forms | Server Actions where appropriate (TBD per flow) |
| Metadata | `generateMetadata` on public routes |
| Images | `next/image` + `getAssetUrl()` |
| Loading | `loading.tsx` + Suspense boundaries |
| Errors | `error.tsx` + customer-safe messages |

---

## SEO

Public routes must follow `docs/SEO.md`. Summary:

| Pattern | Standard |
|---------|----------|
| Indexable pages | Server Components + SSR; primary content in initial HTML |
| Metadata | `generateMetadata` via `src/lib/seo/metadata.ts` |
| Canonical URLs | `NEXT_PUBLIC_SITE_URL` + path in `alternates.canonical` |
| Crawl control | `src/app/robots.ts`, `src/app/sitemap.ts`; `noindex` on private routes |
| Commerce metadata | Title/description from BFF at request time |
| Semantic HTML | One `<h1>` per page; `<main>`, `<nav>`, logical headings |
| Images | `next/image` + meaningful `alt` |
| Structured data | JSON-LD via Server Components when catalogue ships |

Only `cloud-prod` is indexable. Local and non-production profiles disallow crawlers.

---

## Styling

- **Tailwind CSS 4 only** — utility classes and `@theme` tokens
- **No Twitter Bootstrap** — do not add `bootstrap`, `react-bootstrap`, or Bootstrap-derived CSS/JS
- **No alternate UI frameworks** — no MUI, Ant Design, Chakra, Bulma, Foundation, Semantic UI
- **No CSS-in-JS** — no styled-components, Emotion, or Stitches
- Design tokens via Tailwind v4 `@theme`
- WCAG 2.2 AA contrast and focus states required

Full platform stack and prohibitions: `docs/TECH-STACK.md`

---

## Naming Conventions

| Kind | Convention | Example |
|------|------------|---------|
| Route segment | kebab-case | `order-history/` |
| Component file | PascalCase | `ProductCard.tsx` |
| Hook | `use*.ts` | `useCart.ts` |
| BFF client | kebab-case | `lib/bff/cart/client.ts` |
| Test file | `*.test.ts(x)` | `ProductCard.test.tsx` |

---

## Git and PRs

- Small, focused PRs per domain module
- Update docs in the same PR as behaviour changes
- PR description must include: scope, BFF contract impact, security impact, test evidence

---

## Local Development

```bash
pnpm install
./scripts/with-env.sh local pnpm dev
```

Environment profiles: `docs/ENVIRONMENTS.md`

`BUYER_API_BASE_URL` must always point at the **Buyer BFF** (`:8091` locally),
never the local mock or internal gateway. The BFF calls
`buyer-web-app-api-local-mock` on `:8092` for downstream data in local dev.

---

## Quality Commands (target)

```bash
pnpm typecheck
pnpm lint
pnpm build
```

`pnpm typecheck` is required — Next.js build uses `typescript.ignoreBuildErrors` due to a TS 7.0 internal worker compatibility gap in Next 16.2.

---

## Planning

Non-trivial work requires a plan in `docs/plans/` before implementation.
See `.cursor/rules/planning-workflow.mdc`.
