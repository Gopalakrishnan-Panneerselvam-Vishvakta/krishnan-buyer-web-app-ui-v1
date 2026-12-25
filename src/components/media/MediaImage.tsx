import { resolveMediaUrl } from '@/lib/assets';

type MediaImageProps = {
  /** Absolute CDN URL or /assets/... path — never a webpack/bundled import */
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  /** Position absolute inset-0; parent must be relative */
  fill?: boolean;
  priority?: boolean;
  /** Unused when unoptimized; kept for call-site compatibility */
  sizes?: string;
};

/**
 * CDN / public-folder image only.
 * Does NOT use next/image optimization — browser loads the URL directly
 * from /assets/* (local) or NEXT_PUBLIC_CDN_BASE_URL (cloud).
 * Never import image files into src/; never pass bundled asset modules.
 */
export function MediaImage({
  src,
  alt,
  width,
  height,
  className,
  fill = false,
  priority = false,
}: MediaImageProps) {
  const resolvedSrc = resolveMediaUrl(src) || src;

  if (fill) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- CDN/static assets must not pass through /_next/image
      <img
        src={resolvedSrc}
        alt={alt}
        className={['absolute inset-0 h-full w-full', className].filter(Boolean).join(' ')}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- CDN/static assets must not pass through /_next/image
    <img
      src={resolvedSrc}
      alt={alt}
      width={width}
      height={height}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
    />
  );
}
