import { MediaImage } from '@/components/media/MediaImage';
import { resolveMediaUrl } from '@/lib/assets';
import type { ProductMediaView } from '@/lib/bff/catalogue/types';

type ProductOnboardingCollageProps = {
  media: ProductMediaView[];
  productTitle: string;
};

/**
 * Best four onboarding images in equal rectangles — shown between
 * Product details and Customer reviews (no click required).
 */
export function ProductOnboardingCollage({
  media,
  productTitle,
}: ProductOnboardingCollageProps) {
  const images = pickBestOnboardingImages(media, 4);
  if (images.length === 0) return null;

  // Pad to 4 cells when fewer images exist so the grid stays even.
  const cells = Array.from({ length: 4 }, (_, index) => images[index] ?? null);

  return (
    <section
      aria-label={`${productTitle} product photos`}
      className="overflow-hidden rounded-sm bg-white shadow-sm ring-1 ring-black/5"
    >
      <div className="flex flex-wrap items-end justify-between gap-2 border-b border-slate-100 px-4 py-3 sm:px-5">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--brand-accent)]">
            From the listing
          </p>
          <h2 className="mt-0.5 text-base font-bold tracking-tight text-slate-900 sm:text-lg">
            Product photos
          </h2>
        </div>
        <p className="text-xs font-semibold text-slate-500">
          {Math.min(images.length, 4)} of the best onboarding shots
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 p-3 sm:gap-4 sm:p-4">
        {cells.map((item, index) => (
          <div
            key={item ? `${item.url}-${index}` : `empty-${index}`}
            className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[var(--surface-muted)] ring-1 ring-slate-200/70"
          >
            {item ? (
              <MediaImage
                src={resolveMediaUrl(item.url)}
                alt={item.alt || `${productTitle} photo ${index + 1}`}
                fill
                className="object-contain p-3 sm:p-4"
                sizes="(max-width: 768px) 50vw, 40vw"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-xs font-semibold text-slate-400">
                Photo coming soon
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/** Prefer primary image first, then remaining stills in onboarding order. */
function pickBestOnboardingImages(media: ProductMediaView[], limit: number): ProductMediaView[] {
  const stills = media.filter((item) => {
    if (!item.url?.trim()) return false;
    const kind = (item.kind || 'image').toLowerCase();
    return kind !== 'video';
  });

  const primary = stills.filter((item) => item.primary);
  const rest = stills.filter((item) => !item.primary);
  return [...primary, ...rest].slice(0, limit);
}
