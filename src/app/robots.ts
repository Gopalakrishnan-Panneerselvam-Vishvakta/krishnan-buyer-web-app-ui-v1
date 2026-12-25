import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/config/env';
import { isIndexableSite } from '@/lib/seo/indexing';

export default function robots(): MetadataRoute.Robots {
  if (!isIndexableSite()) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    };
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/login', '/account/', '/checkout', '/api/'],
    },
    sitemap: `${getSiteUrl()}/sitemap.xml`,
  };
}
