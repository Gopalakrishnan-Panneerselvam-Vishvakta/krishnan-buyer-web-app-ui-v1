'use client';

import { useMemo, useState, type FormEvent } from 'react';
import { RatingStars } from './RatingStars';
import {
  REVIEW_IMAGE_CAP,
  REVIEW_VIDEO_CAP,
  ReviewMediaThumbs,
  withDynamicCustomerMedia,
} from './ReviewMediaGallery';
import { BffError } from '@/lib/bff/errors';
import { createReview } from '@/lib/bff/reviews/browser-client';
import type { ProductMediaView, ProductRatingView, ProductReviewView } from '@/lib/bff/catalogue/types';
import type { ReviewItemView } from '@/lib/bff/reviews/types';

type ReviewsSectionProps = {
  productId: string;
  rating: ProductRatingView | null;
  reviews: ProductReviewView[];
  /** Product gallery used to dynamically seed customer sample photos/videos. */
  productMedia?: ProductMediaView[];
};

function toReviewView(item: ReviewItemView): ProductReviewView {
  return {
    id: item.id,
    author: item.author,
    rating: item.rating,
    title: item.title,
    body: item.body,
    dateLabel: '',
    timeAgoLabel: item.timeAgoLabel || 'Just now',
    verified: item.verified,
    media: item.media ?? [],
  };
}

/** Customer reviews block from the designer mock: summary bars + review cards. */
export function ReviewsSection({
  productId,
  rating,
  reviews,
  productMedia = [],
}: ReviewsSectionProps) {
  const [open, setOpen] = useState(false);
  const [localReviews, setLocalReviews] = useState(reviews);

  const displayReviews = useMemo(
    () => withDynamicCustomerMedia(localReviews, productMedia),
    [localReviews, productMedia],
  );

  if (!rating && displayReviews.length === 0 && !open) {
    return (
      <section aria-labelledby="pdp-reviews-title" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="pdp-reviews-title" className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
              Customer reviews
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Ratings, photos, and videos from verified shoppers.
            </p>
          </div>
          <WriteReviewButton onClick={() => setOpen(true)} />
        </div>
        <p className="rounded-2xl bg-white p-5 text-sm text-slate-600 ring-1 ring-slate-200/70">
          Be the first to share what you think about this product.
        </p>
        {open ? (
          <WriteReviewModal
            productId={productId}
            onClose={() => setOpen(false)}
            onSubmitted={(review) => setLocalReviews((prev) => [toReviewView(review), ...prev])}
          />
        ) : null}
      </section>
    );
  }

  return (
    <section aria-labelledby="pdp-reviews-title" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="pdp-reviews-title" className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
            Customer reviews
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Ratings, photos, and videos from verified shoppers.
          </p>
        </div>
        <WriteReviewButton onClick={() => setOpen(true)} />
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      {rating ? (
        <div className="rounded-2xl bg-white p-5 ring-1 ring-slate-200/80">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="text-3xl font-bold tracking-tight text-slate-950">
              {rating.average.toFixed(1)}
              <span className="text-base font-semibold text-slate-500"> out of 5</span>
            </p>
            <div>
              <RatingStars value={rating.average} size="md" />
              <p className="mt-0.5 text-xs text-slate-500">{rating.count} global ratings</p>
            </div>
          </div>

          <ul className="mt-4 space-y-1.5">
            {rating.distribution.map((bar) => (
              <li key={bar.stars} className="flex items-center gap-3 text-xs font-medium text-slate-600">
                <span className="w-12 shrink-0">{bar.stars} star</span>
                <span
                  role="progressbar"
                  aria-label={`${bar.stars} star reviews`}
                  aria-valuenow={bar.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100"
                >
                  <span
                    className="block h-full rounded-full bg-amber-400"
                    style={{ width: `${bar.percent}%` }}
                  />
                </span>
                <span className="w-9 shrink-0 text-right">{bar.percent}%</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="mt-4 text-sm font-bold text-[var(--brand-link)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
          >
            Write a review
          </button>
        </div>
      ) : null}

      {displayReviews.length > 0 ? (
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
            Reviewed by customers
          </h3>
          <ul className="space-y-3">
            {displayReviews.map((review) => (
              <li
                key={review.id}
                className="rounded-2xl bg-white p-4 ring-1 ring-slate-200/80"
              >
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--brand-blue)]/10 text-xs font-bold text-[var(--brand-blue)]"
                  >
                    {review.author.slice(0, 1)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <p className="text-sm font-semibold text-slate-900">{review.author}</p>
                      {review.timeAgoLabel ? (
                        <p className="text-xs text-slate-400">{review.timeAgoLabel}</p>
                      ) : null}
                      {review.verified ? (
                        <p className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                          Certified Buyer
                        </p>
                      ) : null}
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
                      <RatingStars value={review.rating} />
                      <p className="text-sm font-semibold text-slate-900">{review.title}</p>
                    </div>
                  </div>
                  <span
                    aria-label={`Rated ${review.rating} out of 5`}
                    className="shrink-0 rounded-md bg-emerald-600 px-1.5 py-0.5 text-[11px] font-bold text-white"
                  >
                    {review.rating}★
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{review.body}</p>
                <ReviewMediaThumbs media={review.media ?? []} author={review.author} />
                {review.dateLabel ? (
                  <p className="mt-2 text-xs text-slate-400">Reviewed on {review.dateLabel}</p>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      </div>

      {open ? (
        <WriteReviewModal
          productId={productId}
          onClose={() => setOpen(false)}
          onSubmitted={(review) => setLocalReviews((prev) => [toReviewView(review), ...prev])}
        />
      ) : null}
    </section>
  );
}

function WriteReviewButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-bold text-[var(--brand-blue)] ring-1 ring-[var(--brand-blue)]/40 transition hover:bg-[var(--brand-blue)]/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
    >
      <PencilIcon />
      Write a review
    </button>
  );
}

function WriteReviewModal({
  productId,
  onClose,
  onSubmitted,
}: {
  productId: string;
  onClose: () => void;
  onSubmitted: (review: ReviewItemView) => void;
}) {
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!body.trim()) {
      setError('Please share a few words about the product.');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const response = await createReview({ productId, rating, title: title.trim(), body: body.trim() });
      onSubmitted(response.review);
      setSuccess(true);
      window.setTimeout(onClose, 1100);
    } catch (err) {
      if (err instanceof BffError && err.status === 401) {
        setError('Please sign in to write a review.');
      } else {
        setError(err instanceof BffError ? err.message : 'Could not submit your review. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        {success ? (
          <div className="py-4 text-center">
            <p className="text-2xl" aria-hidden>
              🎉
            </p>
            <h2 className="mt-2 text-lg font-bold text-slate-950">Thanks for your review!</h2>
            <p className="mt-1 text-sm text-slate-600">It now shows in the reviews list.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-start justify-between">
              <h2 className="text-lg font-bold text-slate-950">Review your product</h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                ✕
              </button>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-700">Your rating</label>
              <div className="flex items-center gap-1" role="radiogroup" aria-label="Rating">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={rating === value}
                    aria-label={`${value} star${value === 1 ? '' : 's'}`}
                    onClick={() => setRating(value)}
                    className="min-h-11 min-w-11 rounded-lg p-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
                  >
                    <span className={`text-2xl ${value <= rating ? 'text-amber-400' : 'text-slate-200'}`} aria-hidden>
                      ★
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="review-title" className="mb-1.5 block text-sm font-semibold text-slate-700">
                Title (optional)
              </label>
              <input
                id="review-title"
                value={title}
                onChange={(event) => setTitle(event.target.value.slice(0, 120))}
                className="min-h-11 w-full rounded-xl border border-slate-200 px-3 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
                placeholder="Sum it up in a few words"
              />
            </div>

            <div>
              <label htmlFor="review-body" className="mb-1.5 block text-sm font-semibold text-slate-700">
                Your review
              </label>
              <textarea
                id="review-body"
                value={body}
                onChange={(event) => setBody(event.target.value.slice(0, 2000))}
                rows={4}
                required
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
                placeholder="What did you like or dislike? How did you use this product?"
              />
              <p className="mt-2 text-xs leading-5 text-slate-500">
                You can attach up to {REVIEW_IMAGE_CAP} photos and {REVIEW_VIDEO_CAP} videos with your
                review.
              </p>
            </div>

            {error ? (
              <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700">
                {error}
              </p>
            ) : null}

            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="min-h-11 flex-1 rounded-lg border border-slate-200 text-sm font-bold text-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="min-h-11 flex-1 rounded-lg bg-[var(--brand-blue)] text-sm font-bold text-white disabled:cursor-wait disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
              >
                {submitting ? 'Submitting…' : 'Submit review'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

function PencilIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden
    >
      <path d="M13.5 3.5l3 3L7 16H4v-3l9.5-9.5z" />
    </svg>
  );
}
