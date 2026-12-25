type RatingStarsProps = {
  /** 0–5, halves supported visually via partial fill. */
  value: number;
  size?: 'sm' | 'md';
};

/** Accessible star row — announces the numeric value, hides the glyphs. */
export function RatingStars({ value, size = 'sm' }: RatingStarsProps) {
  const clamped = Math.min(5, Math.max(0, value));
  const dimension = size === 'md' ? 'h-5 w-5' : 'h-4 w-4';

  return (
    <span
      className="inline-flex items-center gap-0.5"
      role="img"
      aria-label={`Rated ${clamped.toFixed(1)} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const fill = Math.min(1, Math.max(0, clamped - (star - 1)));
        return (
          <span key={star} aria-hidden className={`relative inline-block ${dimension}`}>
            <StarGlyph className={`${dimension} text-slate-200`} />
            {fill > 0 ? (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fill * 100}%` }}
              >
                <StarGlyph className={`${dimension} text-amber-400`} />
              </span>
            ) : null}
          </span>
        );
      })}
    </span>
  );
}

function StarGlyph({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className={className} aria-hidden>
      <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
    </svg>
  );
}
