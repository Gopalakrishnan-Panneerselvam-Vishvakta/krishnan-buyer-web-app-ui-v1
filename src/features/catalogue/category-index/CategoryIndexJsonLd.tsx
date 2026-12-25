import { getEnv } from '@/config/env';
import type { CategoryIndexResponse } from '@/lib/bff/catalogue/types';

type CategoryIndexJsonLdProps = {
  index: CategoryIndexResponse;
};

/** BreadcrumbList + CollectionPage + department ItemList for /categories. */
export function CategoryIndexJsonLd({ index }: CategoryIndexJsonLdProps) {
  const { siteUrl } = getEnv();
  const canonical = new URL(index.seo.canonicalPath || '/categories', siteUrl).toString();

  const breadcrumbList = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: new URL('/', siteUrl).toString(),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Categories',
        item: canonical,
      },
    ],
  };

  const collectionPage = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: index.seo.title || index.intro.heading,
    description: index.seo.description || index.intro.shortDescription,
    url: canonical,
  };

  const graphs: Record<string, unknown>[] = [breadcrumbList, collectionPage];

  if (index.departments.length > 0) {
    graphs.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Departments',
      numberOfItems: index.departments.length,
      itemListElement: index.departments.map((department, position) => ({
        '@type': 'ListItem',
        position: position + 1,
        name: department.name,
        url: new URL(department.path, siteUrl).toString(),
      })),
    });
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': graphs,
        }),
      }}
    />
  );
}
