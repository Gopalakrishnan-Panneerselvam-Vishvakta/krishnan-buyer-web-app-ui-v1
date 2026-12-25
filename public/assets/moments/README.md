# Find Your Moments — static SVG / image assets

Swap files under this folder **without code changes** as long as you keep the **same file path and name**. The UI loads these via fixed URLs (see `src/features/moments/experience/momentAssets.ts`).

## Folder layout

```text
public/assets/moments/
├── program/
│   └── hero-bg.svg          ← Top band on /moments (“Find Your Moments” hero)
├── {l1Code}/                ← One folder per life theme (15 codes)
│   ├── card-bg.svg          ← Header background on /moments theme card
│   ├── hero-bg.svg          ← L1 hub page hero (/moments/{l1Code})
│   ├── hero.webp            ← Optional photo in hero panel (via BFF imageUrl later)
│   ├── tile.webp            ← Optional; reserved for future program tile art
│   └── chapters/
│       └── {chapterSlug}-bg.svg   ← Each of 9 mosaic tiles on L1 hub (not “explore”)
```

**L1 codes:** `new-home`, `wfh`, `festive-spiritual`, `kids-play-study`, `gifting`, `refresh-room`, `hosting`, `sleep-better`, `home-gym`, `smarter-appliances`, `kitchen-upgrade`, `small-space`, `new-baby`, `housewarming-gifts`, `balcony-outdoor`

## What the UI does

- Backgrounds use **CSS `background-image`**: a **light gradient overlay** (for readable text) + your **SVG underneath**.
- Paths are resolved with `getAssetUrl()` so **CDN deployments** still work (`/assets/...` or CDN prefix).
- Replacing `hero-bg.svg` or `card-bg.svg` with a new SVG (same path) only requires **refresh/redeploy of static files** — no TypeScript edits.

## Design tips

- Prefer **SVG** for soft gradients and shapes; use **WebP** for photography in `hero.webp` when wired through BFF `hero.imageUrl`.
- Keep important content in the **center-left** — text sits on top of the background.
- ViewBox: program hero ~1440×520; cards ~800×360; chapter tiles ~640×320 (scalable).

## Related code (one-time wiring)

| URL path | Component |
|----------|-----------|
| `program/hero-bg.svg` | `MomentProgramHero` |
| `{l1Code}/card-bg.svg` | `MomentProgramHub` (15 cards on `/moments`) |
| `{l1Code}/hero-bg.svg` | `MomentL1Hero` |
| `{l1Code}/chapters/{slug}-bg.svg` | `MomentChapterMosaic` (9 tiles per L1 hub) |

Canonical path constants: `MOMENTS_ASSETS` in `momentAssets.ts`.

See also: [`buyer-web-app-ui-v1/docs/STATIC-ASSETS-CONVENTION.md`](../../docs/STATIC-ASSETS-CONVENTION.md) for how to request the same pattern on **other pages**.
