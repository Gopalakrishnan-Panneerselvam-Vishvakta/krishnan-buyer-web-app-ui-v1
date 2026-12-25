import type {
  CategoryDiscoveryPageResponse,
  CategoryPageResponse,
} from '@/lib/bff/catalogue/types';

/** Bridge discovery payload to legacy views (JSON-LD, department landing). */
export function discoveryPageToCategoryPage(
  page: CategoryDiscoveryPageResponse,
): CategoryPageResponse {
  return {
    template: page.context.template,
    category: page.context.category,
    breadcrumbs: page.context.breadcrumbs,
    children: page.context.children,
    seo: page.context.seo,
    intro: page.merchandising.intro,
    hero: page.merchandising.hero,
    sections: page.sections,
    products: {
      items: page.organic.items,
      page: page.organic.page,
      pageSize: page.organic.pageSize,
      total: page.organic.total,
      sort: page.organic.sort,
    },
    facets: page.organic.legacyFacets ?? [],
    appliedFacets: page.organic.legacyAppliedFacets ?? [],
    sortOptions: page.organic.sortOptions,
    fallback: page.meta.fallback,
  };
}
