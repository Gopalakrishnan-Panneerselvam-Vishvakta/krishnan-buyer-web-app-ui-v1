import Link from 'next/link';
import { BRAND_LOGO_ASPECT, BRAND_LOGO_PATHS, BRAND_NAME, type BrandLogoVariant } from '@/config/brand';
import { MediaImage } from '@/components/media/MediaImage';
import { getAssetUrl } from '@/lib/assets';

type BrandLogoProps = {
  /** `light` for blue header / dark footer; `dark` for light pages */
  variant?: BrandLogoVariant;
  className?: string;
  /** Wrap in home link (default true) */
  linked?: boolean;
  priority?: boolean;
};

const DISPLAY_HEIGHT = 64;

function logoDimensions(variant: BrandLogoVariant) {
  const height = variant === 'mark' ? 32 : DISPLAY_HEIGHT;
  return {
    width: Math.round(height * BRAND_LOGO_ASPECT),
    height,
  };
}

/**
 * Eythal logo from public/assets/brand/logos/ — URL only, never bundled.
 */
export function BrandLogo({
  variant = 'light',
  className = 'h-9 w-auto',
  linked = true,
  priority = false,
}: BrandLogoProps) {
  const src = getAssetUrl(BRAND_LOGO_PATHS[variant]);
  const { width, height } = logoDimensions(variant);

  const image = (
    <MediaImage
      src={src}
      alt={BRAND_NAME}
      width={width}
      height={height}
      className={className}
      priority={priority}
    />
  );

  if (!linked) return image;

  return (
    <Link href="/" className="inline-flex shrink-0 items-center">
      {image}
    </Link>
  );
}
