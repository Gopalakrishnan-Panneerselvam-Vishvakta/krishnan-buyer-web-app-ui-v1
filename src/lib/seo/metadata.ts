import type { Metadata } from 'next';
import { getEnv } from '@/config/env';
import { BRAND_NAME } from '@/config/brand';
import { isIndexableSite } from './indexing';

export const SITE_NAME = BRAND_NAME;

export const DEFAULT_DESCRIPTION =
  `Shop ${BRAND_NAME} — discover products, manage your cart, and checkout securely.`;

export type PageMetadataInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  /** Force noindex even on production (login, account, checkout). */
  noIndex?: boolean;
};

export function getRootMetadata(): Metadata {
  const { siteUrl, profile } = getEnv();
  const indexable = isIndexableSite();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: SITE_NAME,
      template: `%s | ${SITE_NAME}`,
    },
    description: DEFAULT_DESCRIPTION,
    robots: indexable
      ? { index: true, follow: true }
      : { index: false, follow: false, nocache: true },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: 'en_GB',
    },
    other: {
      'buyer-app-env': profile,
    },
  };
}

export function buildPageMetadata(input: PageMetadataInput): Metadata {
  const { siteUrl } = getEnv();
  const indexable = isIndexableSite() && !input.noIndex;
  const canonicalPath = input.path ?? '/';
  const url = new URL(canonicalPath, siteUrl).toString();
  const imageUrl = input.image ? new URL(input.image, siteUrl).toString() : undefined;

  return {
    title: input.title,
    description: input.description,
    alternates: {
      canonical: url,
    },
    robots: indexable
      ? { index: true, follow: true }
      : { index: false, follow: false, nocache: true },
    openGraph: {
      type: 'website',
      url,
      siteName: SITE_NAME,
      title: input.title,
      description: input.description,
      ...(imageUrl ? { images: [{ url: imageUrl }] } : {}),
    },
    twitter: {
      card: imageUrl ? 'summary_large_image' : 'summary',
      title: input.title,
      description: input.description,
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
  };
}

export function buildPrivatePageMetadata(
  title: string,
  options: { description?: string; path: string },
): Metadata {
  return buildPageMetadata({
    title,
    description: options.description ?? 'Private buyer account area.',
    path: options.path,
    noIndex: true,
  });
}
