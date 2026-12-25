'use client';

import Link from 'next/link';
import { MediaImage } from '@/components/media/MediaImage';
import { AddToCartButton } from '@/features/cart/AddToCartButton';
import { formatOrderDateLong } from '@/lib/bff/orders/types';
import type { CheckoutMerchandisingProduct } from '@/lib/bff/checkout/types';

type CheckoutMerchandisingRailProps = {
  headingId: string;
  title: string;
  lede: string;
  products: CheckoutMerchandisingProduct[];
  emptyMessage: string;
  badge?: 'ordered' | 'viewed';
};

function badgeLabel(
  product: CheckoutMerchandisingProduct,
  badge: CheckoutMerchandisingRailProps['badge'],
): string | null {
  if (badge === 'ordered' && product.lastOrderedAt) {
    const date = formatOrderDateLong(product.lastOrderedAt);
    return date ? `Ordered ${date}` : 'Ordered before';
  }
  if (badge === 'viewed' && product.lastViewedAt) {
    const date = formatOrderDateLong(product.lastViewedAt);
    return date ? `Viewed ${date}` : 'Recently viewed';
  }
  return null;
}

export function CheckoutMerchandisingRail({
  headingId,
  title,
  lede,
  products,
  emptyMessage,
  badge,
}: CheckoutMerchandisingRailProps) {
  if (products.length === 0) {
    return (
      <section className="checkout-continue-rail" aria-labelledby={headingId}>
        <header className="checkout-continue-rail__header">
          <h2 id={headingId} className="checkout-continue-rail__title">
            {title}
          </h2>
          <p className="checkout-continue-rail__lede">{lede}</p>
        </header>
        <p className="checkout-continue-rail__empty">{emptyMessage}</p>
      </section>
    );
  }

  return (
    <section className="checkout-continue-rail" aria-labelledby={headingId}>
      <header className="checkout-continue-rail__header">
        <h2 id={headingId} className="checkout-continue-rail__title">
          {title}
        </h2>
        <p className="checkout-continue-rail__lede">{lede}</p>
      </header>

      <ul className="checkout-continue-rail__track">
        {products.map((product) => {
          const meta = badge ? badgeLabel(product, badge) : null;
          return (
            <li key={product.productId} className="checkout-continue-rail__item">
              <article className="checkout-continue-card">
                <Link href={product.href} className="checkout-continue-card__media group">
                  {product.thumbnailUrl ? (
                    <MediaImage
                      src={product.thumbnailUrl}
                      alt={product.title}
                      fill
                      className="object-contain p-3 transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <span className="checkout-continue-card__fallback" aria-hidden>
                      {product.title.slice(0, 1).toUpperCase()}
                    </span>
                  )}
                </Link>

                <div className="checkout-continue-card__body">
                  {meta ? <p className="checkout-continue-card__badge">{meta}</p> : null}
                  <Link href={product.href} className="checkout-continue-card__title">
                    {product.title}
                  </Link>
                  {product.priceLabel ? (
                    <p className="checkout-continue-card__price">{product.priceLabel}</p>
                  ) : null}
                  <AddToCartButton
                    productId={product.productId}
                    productTitle={product.title}
                    compact
                    className="checkout-continue-card__add"
                  />
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
