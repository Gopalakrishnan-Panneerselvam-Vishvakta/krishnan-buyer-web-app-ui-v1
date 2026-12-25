import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/config/env';
import { FIND_YOUR_MOMENTS_HUB_PATH } from '@/features/moments/labels';
import { FIND_YOUR_OFFERS_HUB_PATH } from '@/features/offers/labels';
import { listExperienceL1HubCodes } from '@/features/offers/experience/l1Hubs';
import { getMomentTree } from '@/lib/bff/catalogue/client';
import { isIndexableSite } from '@/lib/seo/indexing';

function momentEntry(path: string, siteUrl: string, priority: number): MetadataRoute.Sitemap[number] {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return {
    url: `${siteUrl}${normalized}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority,
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!isIndexableSite()) {
    return [];
  }

  const siteUrl = getSiteUrl();
  const entries: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    momentEntry(FIND_YOUR_OFFERS_HUB_PATH, siteUrl, 0.88),
  ];

  for (const l1Code of listExperienceL1HubCodes()) {
    entries.push(momentEntry(`/deals/${l1Code}`, siteUrl, 0.84));
  }

  try {
    const tree = await getMomentTree();
    entries.push(momentEntry(FIND_YOUR_MOMENTS_HUB_PATH, siteUrl, 0.9));
    for (const hub of tree.items ?? []) {
      if (hub.path) {
        entries.push(momentEntry(hub.path, siteUrl, 0.85));
      }
      for (const chapter of hub.children ?? []) {
        if (chapter.path) {
          entries.push(momentEntry(chapter.path, siteUrl, 0.8));
        }
      }
    }
  } catch {
    entries.push(momentEntry(FIND_YOUR_MOMENTS_HUB_PATH, siteUrl, 0.9));
  }

  return entries;
}
