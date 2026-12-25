import type { AppEnvProfile, EnvProfileDefinition } from './types';

/**
 * Committed deployment profiles.
 * Runtime values (URLs, secrets) live in `env/<profile>.env`.
 */
export const ENV_PROFILES: Record<AppEnvProfile, EnvProfileDefinition> = {
  local: {
    id: 'local',
    label: 'Local',
    description:
      'Developer machine. Static assets from public/assets/. Buyer API via local mock.',
    envFile: 'env/local.env',
    deployment: 'local',
    nodeEnv: 'development',
    staticAssets: 'app-origin',
    isProduction: false,
  },
  'cloud-dev': {
    id: 'cloud-dev',
    label: 'Cloud Dev',
    description:
      'Shared cloud development/staging. Static assets on dev CDN. APIs via cloud dev gateway.',
    envFile: 'env/cloud-dev.env',
    deployment: 'cloud',
    nodeEnv: 'production',
    staticAssets: 'cdn',
    isProduction: false,
  },
  'on-prem-dev': {
    id: 'on-prem-dev',
    label: 'On-Prem Dev',
    description:
      'On-prem dev. Site https://buyer.dev.eythal.com, static files in the buyer UI bucket, API https://apigateway-web.dev.eythal.com.',
    envFile: 'env/on-prem-dev.env',
    deployment: 'on-prem',
    nodeEnv: 'production',
    staticAssets: 'cdn',
    isProduction: false,
  },
  'cloud-prod': {
    id: 'cloud-prod',
    label: 'Cloud Prod',
    description:
      'Cloud production. Static assets on production CDN. APIs via production gateway.',
    envFile: 'env/cloud-prod.env',
    deployment: 'cloud',
    nodeEnv: 'production',
    staticAssets: 'cdn',
    isProduction: true,
  },
};

export const APP_ENV_PROFILES = Object.keys(ENV_PROFILES) as AppEnvProfile[];

export function isAppEnvProfile(value: string): value is AppEnvProfile {
  return value in ENV_PROFILES;
}

export function getProfileDefinition(profile: AppEnvProfile): EnvProfileDefinition {
  return ENV_PROFILES[profile];
}
