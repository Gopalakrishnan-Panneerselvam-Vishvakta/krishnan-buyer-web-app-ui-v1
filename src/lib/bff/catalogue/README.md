# BFF client — catalogue

Typed server-side client for catalogue endpoints on the Buyer BFF.

## Endpoints used by the UI

| Client helper | BFF route | Notes |
|---------------|-----------|--------|
| `getNavigationCategories()` | `GET /bff/v1/navigation/categories` | L1 list (optional) |
| `getCategoryTree()` | `GET /bff/v1/categories/tree` | Shop By Categories drill-down |
| `getOfferTree()` | `GET /bff/v1/offers/tree` | Offers pill L1→L2 |
| `getMomentTree()` | `GET /bff/v1/moments/tree` | Find Your Moments pill L1→L2 |
| `getHomeFeed()` | `GET /bff/v1/home` | Featured L1 resolved from Mongo |
| `getCategoryPlp()` | `GET /bff/v1/categories/plp` | Category PLP |

Category media merchandising lives in **`buyer-admin-v1`**
([http://localhost:3001/categories](http://localhost:3001/categories)), not this storefront.

## Source of truth

| Nav | Mongo collection | Refresh |
|-----|------------------|---------|
| Categories | `categories` | `POST /bff/v1/categories/refresh` |
| Offers | `offers` | `POST /bff/v1/offers/refresh` |
| Find Your Moments | `moments` | `POST /bff/v1/moments/refresh` |

Excel is a one-time categories seed only.

Docs:

- [`buyer-web-app-api-local-mock/data/README.md`](../../../../../buyer-web-app-api-local-mock/data/README.md)
- [`buyer-web-app-api-local-mock/data/README-offers.md`](../../../../../buyer-web-app-api-local-mock/data/README-offers.md)
- [`buyer-web-app-api-local-mock/data/README-moments.md`](../../../../../buyer-web-app-api-local-mock/data/README-moments.md)
- [`buyer-web-app-bff-v1/README.md`](../../../../../buyer-web-app-bff-v1/README.md)
