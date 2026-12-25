import { getEnv } from '@/config/env';
import type { ProductPageResponse } from '@/lib/bff/catalogue/types';

type ProductJsonLdProps = {
  page: ProductPageResponse;
};

function parsePriceValue(priceLabel: string): string | null {
  const digits = priceLabel.replace(/[^0-9]/g, '');
  return digits.length > 0 ? digits : null;
}

/** Product + BreadcrumbList structured data for the PDP. */
export function ProductJsonLd({ page }: ProductJsonLdProps) {
  const base = getEnv().siteUrl.replace(/\/$/, '');
  const productUrl = `${base}/products/${page.product.slug}`;
  const price = parsePriceValue(page.product.priceLabel);

  const breadcrumbList = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Categories', item: `${base}/categories` },
      ...page.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 2,
        name: crumb.name,
        item: `${base}${crumb.path}`,
      })),
      {
        '@type': 'ListItem',
        position: page.breadcrumbs.length + 2,
        name: page.product.title,
        item: productUrl,
      },
    ],
  };

  const product = {
    '@type': 'Product',
    name: page.product.title,
    description: page.product.description,
    brand: { '@type': 'Brand', name: page.product.brand },
    url: productUrl,
    ...(page.product.media.length > 0
      ? { image: page.product.media.map((item) => `${base}${item.url}`) }
      : {}),
    ...(price
      ? {
          offers: {
            '@type': 'Offer',
            price,
            priceCurrency: 'INR',
            availability: 'https://schema.org/InStock',
            url: productUrl,
          },
        }
      : {}),
    ...(page.rating
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: page.rating.average,
            reviewCount: page.rating.count,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : {}),
    ...(page.reviews.length > 0
      ? {
          review: page.reviews.map((review) => ({
            '@type': 'Review',
            author: { '@type': 'Person', name: review.author },
            reviewRating: {
              '@type': 'Rating',
              ratingValue: review.rating,
              bestRating: 5,
              worstRating: 1,
            },
            name: review.title,
            reviewBody: review.body,
          })),
        }
      : {}),
  };

  const payload = {
    '@context': 'https://schema.org',
    '@graph': [breadcrumbList, product],
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
