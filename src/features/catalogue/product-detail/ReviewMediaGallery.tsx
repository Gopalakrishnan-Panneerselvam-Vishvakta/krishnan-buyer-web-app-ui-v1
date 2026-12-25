'use client';

import { useState } from 'react';
import { MediaImage } from '@/components/media/MediaImage';
import { resolveMediaUrl } from '@/lib/assets';
import type {
  ProductMediaView,
  ProductReviewMediaView,
  ProductReviewView,
} from '@/lib/bff/catalogue/types';

/** Max photos a single customer may attach to their review. */
export const REVIEW_IMAGE_CAP = 8;
/** Max videos a single customer may attach to their review. */
export const REVIEW_VIDEO_CAP = 2;

/** Public sample clip used when the product has no customer video URL. */
const SAMPLE_VIDEO_URL =
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

/** Always-available local SVG tiles so demos never render empty thumbs. */
const FALLBACK_IMAGE_URLS = [
  '/assets/categories/tiles/coll-sofas.svg',
  '/assets/categories/tiles/coll-seating.svg',
  '/assets/categories/tiles/coll-tables.svg',
  '/assets/categories/tiles/coll-wardrobes.svg',
  '/assets/categories/tiles/coll-cabinets-and-storage.svg',
  '/assets/categories/tiles/coll-tv-units.svg',
  '/assets/categories/tiles/dept-furniture-home-and-office.svg',
  '/assets/categories/tiles/dept-home-and-living-furnishings.svg',
];

function isVideoKind(kind: string | undefined): boolean {
  return (kind ?? 'image').toLowerCase() === 'video';
}

function toReviewMedia(
  url: string,
  kind: 'image' | 'video',
  posterUrl = '',
  alt = '',
): ProductReviewMediaView {
  return { url, kind, posterUrl, alt };
}

function uniqueUrls(urls: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const url of urls) {
    const trimmed = url.trim();
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    out.push(trimmed);
  }
  return out;
}

/** Cap one review's media to 8 images + 2 videos. */
export function clampReviewMedia(media: ProductReviewMediaView[]): ProductReviewMediaView[] {
  const out: ProductReviewMediaView[] = [];
  let images = 0;
  let videos = 0;
  for (const item of media) {
    if (!item.url?.trim()) continue;
    if (isVideoKind(item.kind)) {
      if (videos >= REVIEW_VIDEO_CAP) continue;
      videos += 1;
      out.push({ ...item, kind: 'video' });
    } else {
      if (images >= REVIEW_IMAGE_CAP) continue;
      images += 1;
      out.push({ ...item, kind: 'image' });
    }
  }
  return out;
}

/**
 * Ensure each review carries its own customer media (up to 8 photos + 2 videos).
 * Uses authored media first, then product gallery / SVG samples for demo fill.
 */
export function withDynamicCustomerMedia(
  reviews: ProductReviewView[],
  productMedia: ProductMediaView[] = [],
): ProductReviewView[] {
  if (reviews.length === 0) return reviews;

  const galleryImages = productMedia
    .filter((item) => !isVideoKind(item.kind) && Boolean(item.url?.trim()))
    .map((item) => item.url.trim());
  const galleryVideos = productMedia
    .filter((item) => isVideoKind(item.kind) && Boolean((item.url || item.posterUrl)?.trim()))
    .map((item) => ({
      url: (item.url || SAMPLE_VIDEO_URL).trim(),
      posterUrl: (item.posterUrl || item.url || galleryImages[0] || FALLBACK_IMAGE_URLS[0]).trim(),
    }));

  const imagePool = uniqueUrls([...FALLBACK_IMAGE_URLS, ...galleryImages]);
  const defaultVideoPool =
    galleryVideos.length > 0
      ? galleryVideos
      : imagePool.slice(0, REVIEW_VIDEO_CAP).map((poster) => ({
          url: SAMPLE_VIDEO_URL,
          posterUrl: poster,
        }));

  return reviews.map((review, reviewIndex) => {
    const authored = clampReviewMedia(review.media ?? []);
    let images = authored.filter((item) => item.kind !== 'video').length;
    let videos = authored.filter((item) => item.kind === 'video').length;
    const media = [...authored];

    // Demo fill for empty/partial reviews — keep under the per-review caps.
    const demoImageTarget = Math.min(REVIEW_IMAGE_CAP, Math.max(images, 3));
    const demoVideoTarget = Math.min(REVIEW_VIDEO_CAP, Math.max(videos, 1));

    let imageCursor = reviewIndex;
    while (images < demoImageTarget && imagePool.length > 0) {
      const url = imagePool[imageCursor % imagePool.length];
      imageCursor += 1;
      if (media.some((item) => item.kind !== 'video' && item.url === url)) {
        if (imageCursor > imagePool.length * 2) break;
        continue;
      }
      media.push(toReviewMedia(url, 'image', '', `Photo from ${review.author}`));
      images += 1;
    }

    let videoCursor = reviewIndex;
    while (videos < demoVideoTarget && defaultVideoPool.length > 0) {
      const clip = defaultVideoPool[videoCursor % defaultVideoPool.length];
      videoCursor += 1;
      media.push(
        toReviewMedia(clip.url, 'video', clip.posterUrl, `Video from ${review.author}`),
      );
      videos += 1;
    }

    return { ...review, media: clampReviewMedia(media) };
  });
}

type ReviewMediaThumbsProps = {
  media: ProductReviewMediaView[];
  author: string;
};

/**
 * Photos/videos belonging to a single review — rendered inside that review card only.
 */
export function ReviewMediaThumbs({ media, author }: ReviewMediaThumbsProps) {
  const items = clampReviewMedia(media);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (items.length === 0) return null;

  const active = activeIndex != null ? items[activeIndex] : null;
  const imageCount = items.filter((item) => item.kind !== 'video').length;
  const videoCount = items.filter((item) => item.kind === 'video').length;

  return (
    <div className="mt-3 space-y-2">
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
        {imageCount > 0 ? `${imageCount} photo${imageCount === 1 ? '' : 's'}` : null}
        {imageCount > 0 && videoCount > 0 ? ' · ' : null}
        {videoCount > 0 ? `${videoCount} video${videoCount === 1 ? '' : 's'}` : null}
      </p>
      <ul className="flex flex-wrap gap-2">
        {items.map((item, index) => {
          const preview = resolveMediaUrl(
            item.kind === 'video' ? item.posterUrl || item.url : item.url,
          );
          return (
            <li key={`${item.kind}-${item.url}-${index}`}>
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="relative h-16 w-16 overflow-hidden rounded-lg bg-gradient-to-br from-cyan-50 to-slate-100 ring-1 ring-slate-200/80 transition hover:ring-[var(--brand-blue)]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
                aria-label={
                  item.kind === 'video'
                    ? `Play video from ${author}`
                    : `View photo from ${author}`
                }
              >
                {preview ? (
                  <MediaImage
                    src={preview}
                    alt={item.alt || `Media from ${author}`}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                ) : null}
                {item.kind === 'video' ? (
                  <span
                    aria-hidden
                    className="absolute inset-0 flex items-center justify-center bg-slate-950/25 text-[10px] font-bold text-white"
                  >
                    ▶
                  </span>
                ) : null}
              </button>
            </li>
          );
        })}
      </ul>

      {active ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${author}'s review media`}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close"
              className="absolute right-3 top-3 z-10 rounded-full bg-white/90 px-2.5 py-1 text-sm font-bold text-slate-700 ring-1 ring-slate-200"
            >
              ✕
            </button>
            <div className="relative aspect-video bg-slate-950">
              {active.kind === 'video' && active.url ? (
                <video
                  key={active.url}
                  src={resolveMediaUrl(active.url)}
                  poster={resolveMediaUrl(active.posterUrl || active.url)}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-contain"
                />
              ) : (
                <MediaImage
                  src={resolveMediaUrl(active.posterUrl || active.url)}
                  alt={active.alt || `Photo from ${author}`}
                  fill
                  className="object-contain bg-slate-100"
                  sizes="800px"
                />
              )}
            </div>
            <p className="px-4 py-3 text-sm text-slate-600">
              Shared by <span className="font-semibold text-slate-900">{author}</span>
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
