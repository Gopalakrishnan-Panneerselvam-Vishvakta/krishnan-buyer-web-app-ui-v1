/**
 * Deployment profile identifiers.
 * Must match env file names under `env/<profile>.env`.
 */
export type AppEnvProfile = 'local' | 'cloud-dev' | 'on-prem-dev' | 'cloud-prod';

export type DeploymentTarget = 'local' | 'cloud' | 'on-prem';

export type StaticAssetStrategy = 'app-origin' | 'cdn';

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface EnvProfileDefinition {
  /** Profile id — same as `BUYER_APP_ENV` */
  id: AppEnvProfile;
  /** Human-readable label */
  label: string;
  /** Short description for docs and tooling */
  description: string;
  /** Relative path to committed env file */
  envFile: string;
  /** Where the app is deployed */
  deployment: DeploymentTarget;
  /** Expected NODE_ENV when using this profile */
  nodeEnv: 'development' | 'production';
  /** How static assets are served */
  staticAssets: StaticAssetStrategy;
  /** Whether this profile targets live buyer traffic */
  isProduction: boolean;
}

export interface AppEnv {
  profile: AppEnvProfile;
  nodeEnv: 'development' | 'production';
  siteUrl: string;
  cdnBaseUrl: string;
  apiBaseUrl: string;
  logLevel: LogLevel;
  staticAssets: StaticAssetStrategy;
  deployment: DeploymentTarget;
  isProduction: boolean;
}
