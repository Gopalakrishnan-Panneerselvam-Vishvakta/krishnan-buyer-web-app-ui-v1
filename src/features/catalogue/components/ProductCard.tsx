import Link from 'next/link';
import { MediaImage } from '@/components/media/MediaImage';
import { AddToCartButton } from '@/features/cart/AddToCartButton';
import { WishlistButton } from '@/features/wishlist/WishlistButton';
import { RatingStars } from '@/features/catalogue/product-detail/RatingStars';
import type { PlpProductCardView } from '@/lib/bff/catalogue/types';

type ProductCardProps = {
  product: PlpProductCardView;
};

/**
 * Dense Amazon-style listing card: title → rating → deal → price/MRP → delivery.
 */
export function ProductCard({ product }: ProductCardProps) {
  const hasRating =
    typeof product.ratingAverage === 'number' &&
    Number.isFinite(product.ratingAverage) &&
    product.ratingAverage > 0;
  const hasDealRow = Boolean(product.discountLabel || product.dealBadge);

  return (
    <article className="relative h-full">
      <Link href={product.href} className="group flex h-full flex-col">
        <div className="relative aspect-square overflow-hidden rounded-sm bg-slate-50 ring-1 ring-black/5">
          {product.thumbnailUrl ? (
            <MediaImage
              src={product.thumbnailUrl}
              alt={product.title}
              fill
              className="object-contain p-4 transition duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-xs text-slate-400">No image</div>
          )}
          {product.badge ? (
            <span className="absolute left-0 top-2 rounded-r-sm bg-amber-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm">
              {product.badge}
            </span>
          ) : null}
        </div>

        <div className="mt-2.5 flex flex-1 flex-col gap-1">
          <h3 className="line-clamp-3 text-sm font-medium leading-5 text-[var(--brand-link)] group-hover:underline">
            {product.title}
          </h3>

          {hasRating ? (
            <div className="flex flex-wrap items-center gap-1">
              <RatingStars value={product.ratingAverage!} />
              {product.ratingCount > 0 ? (
                <span className="text-xs font-semibold text-[var(--brand-link)]">
                  {product.ratingCount.toLocaleString('en-IN')}
                </span>
              ) : (
                <span className="text-xs font-semibold text-slate-700">
                  {product.ratingAverage!.toFixed(1)}
                </span>
              )}
            </div>
          ) : null}

          {hasDealRow ? (
            <div className="flex flex-wrap items-center gap-1.5">
              {product.discountLabel ? (
                <span className="rounded-sm bg-rose-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                  {product.discountLabel}
                </span>
              ) : null}
              {product.dealBadge ? (
                <span className="text-[11px] font-bold text-rose-600">{product.dealBadge}</span>
              ) : null}
            </div>
          ) : null}

          {product.priceLabel ? (
            <p className="text-lg font-bold leading-none tracking-tight text-slate-950">
              {product.priceLabel}
            </p>
          ) : null}

          {product.mrpLabel ? (
            <p className="text-xs text-slate-500">
              M.R.P.: <s>{product.mrpLabel}</s>
            </p>
          ) : null}

          {product.getItByLabel ? (
            <p className="text-xs leading-snug text-slate-700">
              {emphasizeGetItBy(product.getItByLabel)}
            </p>
          ) : null}

          {product.shippingLabel ? (
            <p className="mt-auto text-xs font-semibold leading-snug text-slate-800">
              {product.shippingLabel}
            </p>
          ) : null}
        </div>
      </Link>

      <div className="absolute right-2 top-2 z-10 flex flex-col gap-2">
        <WishlistButton productId={product.id} productTitle={product.title} />
        <AddToCartButton
          productId={product.id}
          productTitle={product.title}
          iconOnly
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-slate-700 shadow-sm ring-1 ring-slate-200 transition hover:scale-105 hover:text-[var(--brand-blue)] disabled:cursor-wait disabled:opacity-60"
        />
      </div>
    </article>
  );
}

/** Bold the date portion of "Get it by 20 – 24 July". */
function emphasizeGetItBy(label: string) {
  const match = label.match(/^(Get it by\s+)(.+)$/i);
  if (!match) return label;
  return (
    <>
      {match[1]}
      <span className="font-bold text-slate-900">{match[2]}</span>
    </>
  );
}
