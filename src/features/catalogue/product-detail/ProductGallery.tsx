'use client';

import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { MediaImage } from '@/components/media/MediaImage';
import { resolveMediaUrl } from '@/lib/assets';
import { useWishlist } from '@/features/wishlist/WishlistProvider';
import { departmentFallbackGradient, departmentMonogram } from '../category-index/media-fallback';
import type { ProductMediaView } from '@/lib/bff/catalogue/types';

type ProductGalleryProps = {
  media: ProductMediaView[];
  productId: string;
  productTitle: string;
};

const VISIBLE_THUMBS = 4;

function isVideo(item: ProductMediaView | undefined): boolean {
  return item?.kind === 'video';
}

function displayUrl(item: ProductMediaView): string {
  if (isVideo(item)) {
    return item.posterUrl || item.url;
  }
  return item.url;
}

/**
 * Reference-style gallery: vertical thumb rail with +N overflow, prev/next on
 * the stage, floating wishlist/share/zoom actions, and an accessible lightbox.
 */
export function ProductGallery({ media, productId, productTitle }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const { isWishlisted, isUpdating, toggle, error: wishlistError } = useWishlist();
  const wishlisted = isWishlisted(productId);
  const wishlistUpdating = isUpdating(productId);

  const active = media[activeIndex] ?? media[0];
  const hasMultiple = media.length > 1;
  const overflowCount = Math.max(0, media.length - VISIBLE_THUMBS);
  const thumbItems = overflowCount > 0 ? media.slice(0, VISIBLE_THUMBS - 1) : media;

  const { imageCount, videoCount } = useMemo(() => {
    let images = 0;
    let videos = 0;
    for (const item of media) {
      if (isVideo(item)) videos += 1;
      else images += 1;
    }
    return { imageCount: images, videoCount: videos };
  }, [media]);

  const mediaSummary = [
    imageCount > 0 ? `${imageCount} photo${imageCount === 1 ? '' : 's'}` : null,
    videoCount > 0 ? `${videoCount} video${videoCount === 1 ? '' : 's'}` : null,
  ]
    .filter(Boolean)
    .join(' · ');

  const goTo = useCallback(
    (index: number) => {
      if (media.length === 0) return;
      const next = ((index % media.length) + media.length) % media.length;
      setActiveIndex(next);
    },
    [media.length],
  );

  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxOpen(false);
      if (event.key === 'ArrowLeft') goPrev();
      if (event.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, goPrev, goNext]);

  const activeSrc = active ? displayUrl(active) : '';

  const stage = (
    <div className="relative aspect-[5/4] w-full min-h-[16rem] overflow-hidden rounded-sm bg-[#f7f8fa] sm:min-h-[18rem] xl:min-h-[22rem]">
      {activeSrc ? (
        <>
          <MediaImage
            src={resolveMediaUrl(activeSrc)}
            alt={active?.alt || productTitle}
            fill
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 45vw, 36vw"
            className="object-contain object-center p-4 sm:p-5"
          />
          {isVideo(active) ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-950/20">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-lg font-bold text-slate-900 shadow-md">
                ▶
              </span>
              <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-800">
                Product video
              </span>
            </div>
          ) : null}
        </>
      ) : (
        <div
          className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br ${departmentFallbackGradient(productId)}`}
        >
          <span className="flex h-24 w-24 items-center justify-center rounded-full bg-white/80 text-2xl font-bold text-slate-700 shadow-sm">
            {departmentMonogram(productTitle)}
          </span>
        </div>
      )}

      {hasMultiple ? (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-2xl leading-none text-slate-800 shadow-md ring-1 ring-slate-200/80 transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next image"
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-2xl leading-none text-slate-800 shadow-md ring-1 ring-slate-200/80 transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
          >
            ›
          </button>
        </>
      ) : null}

      <div className="absolute right-3 top-3 flex flex-col gap-2">
        <OverlayButton
          label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          pressed={wishlisted}
          disabled={wishlistUpdating}
          onClick={() => void toggle(productId)}
        >
          <HeartIcon filled={wishlisted} />
        </OverlayButton>
        <OverlayButton label="Share product" onClick={() => {}}>
          <ShareIcon />
        </OverlayButton>
        <OverlayButton label="Zoom image" onClick={() => setLightboxOpen(true)}>
          <ZoomIcon />
        </OverlayButton>
      </div>
    </div>
  );

  return (
    <div className="space-y-3">
      {wishlistError ? (
        <p role="status" className="sr-only">
          {wishlistError}
        </p>
      ) : null}

      {stage}

      {media.length > 1 ? (
        <ul
          className="flex gap-2 overflow-x-auto pb-0.5"
          aria-label="Product media"
        >
          {thumbItems.map((item, index) => (
            <ThumbButton
              key={`${item.kind}-${item.url || item.posterUrl}-${index}`}
              item={item}
              index={index}
              total={media.length}
              active={index === activeIndex}
              onSelect={() => setActiveIndex(index)}
            />
          ))}
          {overflowCount > 0 ? (
            <li className="shrink-0">
              <button
                type="button"
                onClick={() => setActiveIndex(VISIBLE_THUMBS - 1)}
                aria-label={`Show ${overflowCount} more images`}
                className="relative flex h-[4.5rem] w-[4.5rem] items-center justify-center overflow-hidden rounded-md bg-slate-100 ring-1 ring-slate-300 transition hover:ring-[var(--brand-blue)]/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
              >
                <span className="text-sm font-bold text-slate-700">+{overflowCount}</span>
              </button>
            </li>
          ) : null}
        </ul>
      ) : null}

      {mediaSummary ? (
        <p className="text-xs font-medium text-slate-500">
          {mediaSummary}
          <span className="text-slate-400"> · 4–8 photos, up to 2 videos</span>
        </p>
      ) : null}

      {lightboxOpen && activeSrc ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${productTitle} image viewer`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            aria-label="Close image viewer"
            onClick={() => setLightboxOpen(false)}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20"
          >
            ×
          </button>
          {hasMultiple ? (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  goPrev();
                }}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl text-slate-800"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  goNext();
                }}
                aria-label="Next image"
                className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl text-slate-800"
              >
                ›
              </button>
            </>
          ) : null}
          <div
            className="relative h-[min(80vh,720px)] w-full max-w-4xl"
            onClick={(event) => event.stopPropagation()}
          >
            <MediaImage
              src={resolveMediaUrl(activeSrc)}
              alt={active?.alt || productTitle}
              fill
              className="object-contain"
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}

function ThumbButton({
  item,
  index,
  total,
  active,
  onSelect,
}: {
  item: ProductMediaView;
  index: number;
  total: number;
  active: boolean;
  onSelect: () => void;
}) {
  const thumbSrc = displayUrl(item);
  const video = isVideo(item);
  return (
    <li className="shrink-0">
      <button
        type="button"
        onClick={onSelect}
        aria-label={
          video ? `Show video ${index + 1} of ${total}` : `Show image ${index + 1} of ${total}`
        }
        aria-pressed={active}
        className={`relative block h-[4.5rem] w-[4.5rem] overflow-hidden rounded-md bg-[#f7f8fa] ring-2 transition duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)] motion-reduce:transition-none ${
          active ? 'ring-[var(--brand-blue)]' : 'ring-slate-300 hover:ring-[var(--brand-blue)]/50'
        }`}
      >
        {thumbSrc ? (
          <MediaImage
            src={resolveMediaUrl(thumbSrc)}
            alt=""
            fill
            className="object-contain p-1 scale-110"
          />
        ) : null}
        {video ? (
          <span
            aria-hidden
            className="absolute inset-0 flex items-center justify-center bg-slate-950/35"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/95 text-[10px] font-bold text-slate-900 shadow-sm">
              ▶
            </span>
          </span>
        ) : null}
      </button>
    </li>
  );
}

function OverlayButton({
  label,
  pressed,
  disabled,
  onClick,
  children,
}: {
  label: string;
  pressed?: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      disabled={disabled}
      onClick={onClick}
      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-slate-600 shadow-sm ring-1 ring-slate-200/80 transition hover:text-[var(--brand-blue)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)] disabled:cursor-wait disabled:opacity-60"
    >
      {children}
    </button>
  );
}

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden>
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden>
      <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13" />
    </svg>
  );
}

function ZoomIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3M11 8v6M8 11h6" />
    </svg>
  );
}
