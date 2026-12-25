import Link from 'next/link';
import { MediaImage } from '@/components/media/MediaImage';
import { resolveMediaUrl } from '@/lib/assets';
import type { PlpProductsPageView } from '@/lib/bff/catalogue/types';
import type { OfferThemeTokens } from './themes/tokens';

type OfferChapterProductRailProps = {
  products: PlpProductsPageView;
  theme: OfferThemeTokens;
  ariaLabel?: string;
};

export function OfferChapterProductRail({
  products,
  theme,
  ariaLabel = 'Offer picks',
}: OfferChapterProductRailProps) {
  const items = products.items ?? [];
  if (items.length === 0) {
    return (
      <p className="text-sm text-slate-600" data-offer-chapter-product-rail="empty">
        No products matched this mood yet — check back as deals refresh.
      </p>
    );
  }

  return (
    <ul
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
      aria-label={ariaLabel}
      data-offer-chapter-product-rail=""
    >
      {items.map((product) => (
        <li key={product.id} className="min-w-0">
          <Link
            href={product.href}
            className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/80 transition duration-300 hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="relative aspect-square overflow-hidden bg-slate-50">
              <MediaImage
                src={resolveMediaUrl(product.thumbnailUrl)}
                alt={product.title}
                fill
                className="object-cover transition duration-300 group-hover:scale-[1.03]"
                sizes="(max-width: 640px) 50vw, 25vw"
              />
            </div>
            <div className="flex flex-1 flex-col gap-1 p-3">
              <p className="line-clamp-2 text-xs font-semibold text-slate-900">{product.title}</p>
              {product.priceLabel ? (
                <p className="text-xs font-bold" style={{ color: theme.accent }}>
                  {product.priceLabel}
                </p>
              ) : null}
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
