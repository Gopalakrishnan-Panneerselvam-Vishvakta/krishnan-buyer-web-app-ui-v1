import {
  ENV_PROFILES,
  getProfileDefinition,
  isAppEnvProfile,
} from './environments/profiles';
import type { AppEnv, AppEnvProfile, LogLevel } from './environments/types';

const LOG_LEVELS: LogLevel[] = ['debug', 'info', 'warn', 'error'];

function requireEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function parseLogLevel(value: string | undefined, fallback: LogLevel): LogLevel {
  if (!value) return fallback;
  const normalized = value.toLowerCase() as LogLevel;
  return LOG_LEVELS.includes(normalized) ? normalized : fallback;
}

function resolveProfile(): AppEnvProfile {
  // Prefer the public mirror so client bundles (which only expose NEXT_PUBLIC_*)
  // and server runtime stay aligned.
  const raw =
    process.env.BUYER_APP_ENV?.trim() ??
    process.env.NEXT_PUBLIC_BUYER_APP_ENV?.trim() ??
    'local';
  if (!isAppEnvProfile(raw)) {
    throw new Error(
      `Invalid BUYER_APP_ENV="${raw}". Expected one of: ${Object.keys(ENV_PROFILES).join(', ')}`,
    );
  }
  return raw;
}

let cachedEnv: AppEnv | null = null;

/**
 * Client-safe site origin.
 * Must use a static process.env.NEXT_PUBLIC_* read so Next.js can inline it
 * into the browser bundle (dynamic process.env[name] is undefined on the client).
 */
export function getSiteUrl(): string {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!value) {
    throw new Error('Missing required environment variable: NEXT_PUBLIC_SITE_URL');
  }
  return value.replace(/\/$/, '');
}

/**
 * Client-safe CDN origin (empty string = serve from app origin).
 */
export function getCdnBaseUrl(): string {
  return (process.env.NEXT_PUBLIC_CDN_BASE_URL ?? '').trim().replace(/\/$/, '');
}

/**
 * Validated application environment for the active deployment profile.
 * Server-side only for fields that require BUYER_API_BASE_URL / LOG_LEVEL.
 * Prefer getSiteUrl() / getCdnBaseUrl() from shared or client modules.
 */
export function getEnv(): AppEnv {
  if (cachedEnv) return cachedEnv;

  const profile = resolveProfile();
  const definition = getProfileDefinition(profile);
  const nodeEnv = (process.env.NODE_ENV === 'production' ? 'production' : 'development') as
    | 'development'
    | 'production';

  const siteUrl = getSiteUrl();
  const cdnBaseUrl = getCdnBaseUrl();
  const apiBaseUrl = requireEnv('BUYER_API_BASE_URL').replace(/\/$/, '');

  const staticAssets =
    definition.staticAssets === 'app-origin' || !cdnBaseUrl ? 'app-origin' : 'cdn';

  const defaultLogLevel: LogLevel = profile === 'local' ? 'debug' : profile === 'cloud-prod' ? 'warn' : 'info';

  cachedEnv = {
    profile,
    nodeEnv,
    siteUrl,
    cdnBaseUrl,
    apiBaseUrl,
    logLevel: parseLogLevel(process.env.LOG_LEVEL, defaultLogLevel),
    staticAssets,
    deployment: definition.deployment,
    isProduction: definition.isProduction,
  };

  return cachedEnv;
}

/** Reset cached env — for tests only */
export function resetEnvCache(): void {
  cachedEnv = null;
}

export function getApiBaseUrl(): string {
  return getEnv().apiBaseUrl;
}

export function isLocalProfile(): boolean {
  const profile =
    process.env.BUYER_APP_ENV?.trim() ??
    process.env.NEXT_PUBLIC_BUYER_APP_ENV?.trim() ??
    'local';
  return profile === 'local';
}

export function usesCdnForAssets(): boolean {
  return Boolean(getCdnBaseUrl());
}
