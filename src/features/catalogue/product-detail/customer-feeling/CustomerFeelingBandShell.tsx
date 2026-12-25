import { MediaImage } from '@/components/media/MediaImage';
import { resolveMediaUrl } from '@/lib/assets';
import { RatingStars } from '../RatingStars';
import type { CustomerFeelingLayoutProps } from './types';

type CustomerFeelingBandShellProps = CustomerFeelingLayoutProps & {
  tokens: {
    section: string;
    chip: string;
    quote: string;
    grid: string;
  };
  maxChips?: number;
};

export function CustomerFeelingBandShell({
  content,
  rating,
  tokens,
  maxChips,
}: CustomerFeelingBandShellProps) {
  const { headline, summary, images, quote } = content;
  const chips = maxChips ? content.chips.slice(0, maxChips) : content.chips;

  return (
    <section
      aria-labelledby="pdp-feeling-title"
      className={`overflow-hidden rounded-2xl ${tokens.section}`}
    >
      <div className={`grid gap-5 p-5 sm:p-6 lg:gap-8 lg:p-7 ${tokens.grid}`}>
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-stone-500">
            Living with it
          </p>
          <h2
            id="pdp-feeling-title"
            className="mt-1.5 text-xl font-bold tracking-tight text-slate-950 sm:text-2xl"
          >
            {headline || 'Customers are saying'}
          </h2>

          {rating ? (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <RatingStars value={rating.average} size="md" />
              <span className="text-sm font-bold text-slate-900">{rating.average.toFixed(1)}</span>
              <span className="text-sm text-slate-500">
                from {rating.count.toLocaleString('en-IN')} ratings
              </span>
            </div>
          ) : null}

          {summary ? (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              {summary}
            </p>
          ) : null}

          {chips.length > 0 ? (
            <ul className="mt-4 flex flex-wrap gap-2">
              {chips.map((chip) => (
                <li key={chip} className={tokens.chip}>
                  {chip}
                </li>
              ))}
            </ul>
          ) : null}

          <a
            href="#pdp-reviews-title"
            className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[var(--brand-link)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
          >
            Read customer reviews
            <span aria-hidden>↓</span>
          </a>
        </div>

        <div className="min-w-0 space-y-4">
          {images.length > 0 ? (
            <ul className="grid grid-cols-4 gap-2">
              {images.map((url, index) => {
                const src = resolveMediaUrl(url);
                return (
                  <li
                    key={`${url}-${index}`}
                    className="relative aspect-square overflow-hidden rounded-xl bg-white ring-1 ring-stone-200/80"
                  >
                    {src ? (
                      <MediaImage
                        src={src}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="96px"
                      />
                    ) : null}
                  </li>
                );
              })}
            </ul>
          ) : null}

          {quote ? (
            <blockquote className={tokens.quote}>
              <p className="text-sm leading-relaxed text-slate-700">
                “{quote.body.trim() || quote.title.trim()}”
              </p>
              <footer className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-slate-700">{quote.author}</span>
                {quote.verified ? (
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                    Certified Buyer
                  </span>
                ) : null}
              </footer>
            </blockquote>
          ) : null}
        </div>
      </div>
    </section>
  );
}
