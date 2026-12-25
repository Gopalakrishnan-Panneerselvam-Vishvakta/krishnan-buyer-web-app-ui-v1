# Design Principles — The "Feel Good" Approach

This UI follows a **feel-good design philosophy**. Every buyer-facing surface
should feel warm, premium, friendly, and calm — never sterile, cramped, or
corporate. AI assistants and contributors must apply these principles to all
UI work in this repository without being asked.

---

## 1. Emotional tone

- The experience should make shopping feel pleasant and inviting.
- Prefer warm, soft, optimistic visuals over stark utility.
- Premium but approachable: editorial retail, not luxury coldness and not
  discount-store noise.

## 2. Visual language

| Element | Rule |
|---------|------|
| Corners | Generously rounded (`rounded-2xl` / `rounded-3xl` for cards and surfaces) |
| Color | Soft pastel gradients over flat solid blocks; brand blue as anchor, teal/amber accents |
| Surfaces | Layered: subtle gradients, dot-grid textures, ambient blurred color blobs, frosted glass (`backdrop-blur`) |
| Shadows | Soft and shallow (`shadow-sm` at rest, `shadow-md`/`shadow-lg` on hover) — never harsh |
| Borders | Light slate borders at reduced opacity (`border-slate-200/70`), accent-tinted on hover |
| Typography | Bold, tight-tracked headings; relaxed body copy; small uppercase tracked eyebrows for labels |
| Density | Give content air. Prefer whitespace over cramming. |

## 3. Illustration & imagery

- Category/collection media use a **cute flat cartoon style**: rounded
  friendly shapes, thick subtle outlines, soft shadows, pastel palettes,
  no text baked into images, no people.
- Assets live under `public/assets/` and are referenced **from data**
  (Mongo → BFF → UI). Never hardcode business imagery in components.
- Never show a broken or empty image: when media is missing, fall back to
  the deterministic gradient + monogram helpers in
  `src/features/catalogue/category-index/media-fallback.ts`.

## 4. Motion

- Motion should feel gentle and alive, never flashy: 150–250ms ease
  transitions for hover/focus; slow crossfades for rotating content;
  ease-out count-ups for stats.
- Small delights are encouraged (lift on hover `-translate-y-0.5`, slight
  image zoom `scale-[1.03]`, arrow nudges).
- **Every animation must respect `prefers-reduced-motion`** — disable it via
  `motion-reduce:` utilities or the media query in
  `src/features/catalogue/category-experience/category-tokens.css`.

## 5. Dynamic, data-driven composition

- Layouts are templates; content comes from the API. No business category
  names, product names, or campaign copy hardcoded in components.
- Visual variation (mosaic spans, emphasis, gradients) derives from array
  position or data attributes — never from business identity.
- Merchandising (Mongo documents) can re-skin surfaces (e.g. the
  `--index-accent` campaign accent) without a deploy; always provide
  complete template fallbacks so pages render fully with no authored data.

## 6. Feel good ≠ inaccessible

Feel-good includes everyone:

- Minimum 44px (`min-h-11`) tap targets for interactive elements.
- Visible focus rings (`focus-visible:outline` with the accent color).
- Sufficient text contrast on gradient/image backgrounds (use dark overlay
  gradients under white text).
- `aria-live` announcements for dynamic results; semantic landmarks and
  labelled sections.
- Empty, loading, and error states are designed with the same warmth as
  success states (friendly copy, never raw errors).

## 7. Layout consistency

- All pages share the `.page-shell` width and gutters (see
  `src/app/globals.css`). Never add per-page width clamps or negative
  horizontal margins.
- Design tokens for the category experience live in
  `src/features/catalogue/category-experience/category-tokens.css`; add new
  tokens there rather than scattering magic values.

## 8. Reference implementation

The `/categories` index page is the canonical example of this philosophy:
editorial header with rotating collage and animated stats, full department
directory, premium mosaic with cartoon tiles, unified live search, seasonal
Mongo-driven theming, and complete reduced-motion/accessibility handling.
When building new surfaces, match its tone and quality bar.
