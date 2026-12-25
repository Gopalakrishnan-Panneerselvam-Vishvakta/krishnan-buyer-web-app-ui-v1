/** Customer-facing marketplace brand. */
export const BRAND_NAME = 'Eythal';

/** Public brand domain. */
export const BRAND_DOMAIN = 'eythal.com';

/** Legal / corporate entity behind the brand. */
export const COMPANY_NAME = 'Vishvakta';

export const COMPANY_LEGAL_NAME = 'Vishvakta Software Solutions Pvt. Ltd.';

export const COMPANY_CIN = 'U62020TN2025PTC185841';

export const COMPANY_DOMAIN = 'vishvakta.com';

export const SUPPORT_EMAIL = `support@${COMPANY_DOMAIN}`;

/**
 * Brand logo paths under public/assets/ (site-relative, no leading slash).
 * Served as /assets/... locally and via CDN in cloud.
 */
export const BRAND_LOGO_PATHS = {
  /** Transparent PNG — header, footer, dark backgrounds */
  light: 'brand/logos/Eythal_Logo_HD_Transparent.png',
  /** JPG on white — light page sections */
  dark: 'brand/logos/Eythal_Logo_HD.jpg',
  /** Default lockup (same as light until dedicated master file) */
  default: 'brand/logos/Eythal_Logo_HD_Transparent.png',
  /** Compact spaces — scaled transparent PNG for now */
  mark: 'brand/logos/Eythal_Logo_HD_Transparent.png',
} as const;

export type BrandLogoVariant = keyof typeof BRAND_LOGO_PATHS;

/** Intrinsic aspect ratio of current HD logo assets (2884×1500). */
export const BRAND_LOGO_ASPECT = 2884 / 1500;
