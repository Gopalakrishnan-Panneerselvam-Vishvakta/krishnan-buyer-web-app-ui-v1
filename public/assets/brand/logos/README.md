# Eythal brand logos

Static files here are served from **`/assets/brand/logos/`** (local) or **CDN** in production.

## Current files (interim)

| File | Use |
|------|-----|
| `Eythal_Logo_HD_Transparent.png` | Header, footer, dark backgrounds |
| `Eythal_Logo_HD.jpg` | Light page sections |

Replace these when final brand assets arrive — then update paths in `src/config/brand.ts` if filenames change.

## UI

`<BrandLogo variant="light" />` → transparent PNG  
`<BrandLogo variant="dark" />` → JPG

Paths are defined in `src/config/brand.ts` → `BRAND_LOGO_PATHS`.
