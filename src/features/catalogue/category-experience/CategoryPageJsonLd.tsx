import { getEnv } from '@/config/env';
import type { CategoryPageResponse, CategorySection } from '@/lib/bff/catalogue/types';

function faqSection(sections: CategorySection[]) {
  return sections.find((s): s is Extract<CategorySection, { type: 'faq' }> => s.type === 'faq');
}

type CategoryPageJsonLdProps = {
  page: CategoryPageResponse;
};

export function CategoryPageJsonLd({ page }: CategoryPageJsonLdProps) {
  const { siteUrl } = getEnv();
  const canonical = new URL(page.seo.canonicalPath || page.category.path, siteUrl).toString();
  const faq = faqSection(page.sections);

  const breadcrumbList = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Categories',
        item: new URL('/categories', siteUrl).toString(),
      },
      ...page.breadcrumbs.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 2,
        name: item.name,
        item: new URL(item.path, siteUrl).toString(),
      })),
    ],
  };

  const collectionPage = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: page.seo.title || page.category.name,
    description: page.seo.description || page.intro.shortDescription,
    url: canonical,
    ...(page.hero.imageUrl
      ? { image: new URL(page.hero.imageUrl, siteUrl).toString() }
      : {}),
  };

  const graphs: Record<string, unknown>[] = [breadcrumbList, collectionPage];

  if (page.products.items.length > 0) {
    graphs.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: `${page.category.name} products`,
      numberOfItems: page.products.total,
      itemListElement: page.products.items.map((product, index) => ({
        '@type': 'ListItem',
        position: (page.products.page - 1) * page.products.pageSize + index + 1,
        url: new URL(product.href, siteUrl).toString(),
        name: product.title,
      })),
    });
  }

  if (faq && faq.items.length > 0) {
    graphs.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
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
