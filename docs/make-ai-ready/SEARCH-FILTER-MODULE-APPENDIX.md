# Search filter module — contract appendix (Phase 0)

Reference for enums and URL binding. Runtime types: `buyer-web-app-api-local-mock/src/domain/search-filter-module.ts`.

## Control types

| `controlType` | Multi-value URL | Example |
|---------------|-----------------|--------|
| `multi_select` | Yes (comma) | `f.material=Leather,Fabric` |
| `brand_multi` | Yes (comma) | `brand=ComfortCo,Woodcraft` |
| `single_select` | Single | `f.foo=Bar` |
| `price_bands` | Single band key | `price=15000-34999` |
| `category_single` | Single name | `category=Sofas` |
| `category_id` | Single id | `categoryId=furniture--sofas` |

## Param binding styles

| `style` | `queryKey` pattern | Maps to search params |
|---------|-------------------|------------------------|
| `attribute` | `f.{facetId}` | `attributeFilters[facetId]` |
| `query` | `brand`, `category` | same key on page query |
| `price` | `price` | `price` → min/max via band parser |
| `category_id` | `categoryId` | categoryId (not left rail v1) |

## ES search kinds

| `search.kind` | Aggregation | Filter |
|---------------|-------------|--------|
| `terms` | `terms` on `esField` | term query |
| `price_ranges` | `range` on `priceMinor` | range on `priceMinor` |

## Fixture files

| File | Mongo collection (Phase 1) |
|------|----------------------------|
| `profiles.json` | `search_filter_profiles` |
| `definitions.json` | `search_filter_definitions` |
| `intent-rules.json` | `search_intent_rules` |
| `catalog-meta.json` | version stamp |

## QA matrix (from plan)

| ID | Query | Expected `profileId` |
|----|-------|----------------------|
| T1 | `q=sofa` | `furniture-seating-v1` |
| T2 | `q=dining+table` | `furniture-tables-v1` |
| T3 | `q=lamp` | `generic-marketplace-v1` |
| T4 | T1 + `f.material=Leather` | seating + chip |
| T5 | T1 + `brand=ComfortCo` | seating + chip |
