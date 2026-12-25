import { getCdnBaseUrl } from '@/config/env';

const ASSETS_PREFIX = '/assets';

/**
 * Resolve a static asset path for the active deployment profile.
 * Local: /assets/* from public/assets/
 * Cloud / on-prem: CDN origin + /assets/*
 */
export function getAssetUrl(path: string): string {
  const base = getCdnBaseUrl();
  const normalized = path.startsWith('/') ? path : `/${path}`;
  const assetPath = normalized.startsWith(`${ASSETS_PREFIX}/`)
    ? normalized
    : `${ASSETS_PREFIX}${normalized}`;
  return base ? `${base}${assetPath}` : assetPath;
}

/**
 * Resolve an image URL from the database (via BFF media payload).
 * DB stores site-relative paths (/assets/...) or absolute CDN URLs in cloud.
 */
export function resolveMediaUrl(dbStoredPath: string | null | undefined): string {
  const trimmed = (dbStoredPath ?? '').trim();
  if (!trimmed) return trimmed;
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  return getAssetUrl(trimmed);
}
