# Static assets (`/assets/*`)

Served from this folder in **local** profile. In cloud, the same paths live on CDN.

## Layout

- `site/` — global UI chrome (default OG image; legacy `logo.svg` → use `brand/logos/` for new work)
- `brand/logos/` — **Eythal logo kit** (replace files here for header/footer)
- `home/` — homepage merchandising by section
- `sellerproductimages/{sellerId}/` — seller product & category imagery

**Image paths in the UI come from the database via the BFF** — see `docs/ASSETS.md`.
