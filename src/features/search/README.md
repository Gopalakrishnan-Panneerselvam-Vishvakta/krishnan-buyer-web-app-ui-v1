# Search (M03)

Product keyword search powered by Elasticsearch.

- UI route: `/search?q=...` — left column **`SearchFilterModule`** (SSR + client) driven by `SearchPageResponse.filters` from `GET /bff/v1/search/page`
- BFF: `GET /bff/v1/search/page`, `GET /bff/v1/search/filters/catalog/:profileId`
- Gateway: `GET /search/v1/page`, `GET /search/v1/query` (Elasticsearch)
- URL params: `brand`, `category`, `categoryId`, `price`, `f.*` — toggles use server `paramKey` only (`search-filter-param.ts`)
- Index rebuild: `POST /search/v1/reindex` or `pnpm search:reindex` in the mock API
