# Static assets convention (buyer UI)

Use this when you want **backgrounds or art you can change without code edits** after the first wiring pass.

## Pattern

1. **Pick a stable URL** under `public/assets/<feature>/...` (site-relative `/assets/...`).
2. **Wire the component once** to that path via `getAssetUrl()` (see `src/lib/assets.ts` and feature helpers like `momentAssets.ts`).
3. **Layer a gradient overlay** in CSS so text stays readable when art changes.
4. **Document the path** in the folder’s `README.md`.

Moments example: [`public/assets/moments/README.md`](../public/assets/moments/README.md).

## How to ask for this in chat (copy/paste template)

```text
Static asset backgrounds (no code change after wiring):

Feature: [e.g. Find Your Moments / Category index / Home hero]
Page/route: [e.g. /moments, /moments/hosting]

For each surface, give:
- Surface name: [e.g. program hero, L1 card header, chapter mosaic tile]
- Asset path: /assets/[feature]/[...].svg  (fixed filename)
- Component to wire: [file or “new component X”]
- Fallback: [keep gradient if file missing? yes/no]
- Also generate placeholder SVGs: [yes/no]

Follow STATIC-ASSETS-CONVENTION.md and existing getAssetUrl() usage.
```

## Other pages today

| Area | Static root | Notes |
|------|-------------|--------|
| Categories index | `public/assets/categories/` | Gradients + media from BFF when present |
| Moments | `public/assets/moments/` | SVG backgrounds wired in XP asset pass |
| Home | `public/assets/home/` (if used) | Check `features/home` for paths |

To add a **new** page: create `public/assets/<name>/`, add `<name>Assets.ts` with path helpers, use `layeredBackground()` or `<MediaImage>`, document paths in README.

## CDN / production

- Local: files served from Next `public/`.
- Cloud: same `/assets/...` paths; `getCdnBaseUrl()` prefixes CDN when configured.
- Do **not** hardcode `localhost` in SVG references.

## When you still need code changes

- **New surface** (new grid, new route) → wire once.
- **New filename or folder structure** → update path helper + docs.
- **Per-item URLs from CMS** → store path in Mongo/BFF (`hero.imageUrl` pattern); UI already uses `resolveMediaUrl()`.
