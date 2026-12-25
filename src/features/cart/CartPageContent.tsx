'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { CART_HREF, WISHLIST_HREF } from '@/features/account/config/accountViews';
import { MediaImage } from '@/components/media/MediaImage';
import { addWishlistItem } from '@/lib/bff/customer/browser-client';
import { BffError } from '@/lib/bff/errors';
import { fetchSession } from '@/lib/bff/session/browser-client';
import type { PlpProductCardView } from '@/lib/bff/catalogue/types';
import { CartDiscovery } from './CartDiscovery';
import { CartLineProductMeta } from './CartLineProductMeta';
import { CartOrderSummary } from './CartOrderSummary';
import type {
  CartCategoryDestination,
  CartDealDestination,
} from './CartDealEnergySections';
import { useCart } from './CartProvider';

const CART_LOGIN_RETURN = `/login?returnUrl=${encodeURIComponent(CART_HREF)}`;

type CartPageContentProps = {
  featuredProducts?: PlpProductCardView[];
  deals?: CartDealDestination[];
  categories?: CartCategoryDestination[];
  /**
   * When true (account hub), skip the standalone page header so the bag +
   * summary white cards share a top line with the account sidebar.
   */
  embeddedInAccount?: boolean;
};

export function CartPageContent({
  featuredProducts = [],
  deals = [],
  categories = [],
  embeddedInAccount = false,
}: CartPageContentProps) {
  const router = useRouter();
  const {
    cart,
    status,
    error,
    isUpdating,
    setQuantity,
    remove,
  } = useCart();
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [movingToWishlist, setMovingToWishlist] = useState<Set<string>>(() => new Set());
  const [wishlistMessage, setWishlistMessage] = useState<string | null>(null);
  const [wishlistError, setWishlistError] = useState<string | null>(null);

  async function proceedToCheckout() {
    setCheckoutLoading(true);
    try {
      const session = await fetchSession();
      if (!session.authenticated) {
        router.push('/login?returnUrl=%2Fcheckout%2Fcontinue');
        return;
      }
      router.push('/checkout/continue');
    } finally {
      setCheckoutLoading(false);
    }
  }

  async function moveToWishlist(productId: string, title: string) {
    if (movingToWishlist.has(productId) || isUpdating(productId)) return;

    setWishlistError(null);
    setWishlistMessage(null);
    setMovingToWishlist((current) => new Set(current).add(productId));

    try {
      const session = await fetchSession();
      if (!session.authenticated) {
        router.push(CART_LOGIN_RETURN);
        return;
      }

      await addWishlistItem(productId);
      const removed = await remove(productId);
      if (!removed) {
        setWishlistError(
          'Saved to wishlist, but the cart item could not be removed. Try Remove.',
        );
        return;
      }
      setWishlistMessage(`Moved “${title}” to your wishlist.`);
    } catch (cause) {
      if (cause instanceof BffError && cause.status === 401) {
        router.push(CART_LOGIN_RETURN);
        return;
      }
      setWishlistError(
        cause instanceof BffError
          ? cause.message
          : 'Could not move this item to your wishlist.',
      );
    } finally {
      setMovingToWishlist((current) => {
        const next = new Set(current);
        next.delete(productId);
        return next;
      });
    }
  }

  if (status === 'loading') {
    return (
      <div className="space-y-3">
        {embeddedInAccount ? null : <CartPageHeader empty itemCount={0} lineCount={0} />}
        <div className="min-h-[16rem] animate-pulse rounded-2xl bg-slate-100" aria-label="Loading cart" />
      </div>
    );
  }

  if (status === 'error' && cart.items.length === 0) {
    return (
      <div className="space-y-3">
        {embeddedInAccount ? null : <CartPageHeader empty itemCount={0} lineCount={0} />}
        <CartMessage
          title="We could not load your cart"
          detail={error ?? 'Please refresh and try again.'}
          actionHref="/categories"
          actionLabel="Continue shopping"
        />
        <CartDiscovery
          excludeProductIds={[]}
          seed={null}
          featuredProducts={featuredProducts}
          deals={deals}
          categories={categories}
        />
      </div>
    );
  }

  if (cart.items.length === 0) {
    return (
      <div className="space-y-3">
        {embeddedInAccount ? null : <CartPageHeader empty itemCount={0} lineCount={0} />}
        {wishlistMessage ? (
          <p role="status" className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            {wishlistMessage}{' '}
            <Link href={WISHLIST_HREF} className="font-semibold underline">
              View wishlist
            </Link>
          </p>
        ) : null}
        <CartMessage
          title="Your cart is ready for something lovely"
          detail="Explore our collections and add products you would like to bring home — or move finds from your wishlist."
          actionHref="/categories"
          actionLabel="Explore categories"
        />
        <CartDiscovery
          excludeProductIds={[]}
          seed={null}
          featuredProducts={featuredProducts}
          deals={deals}
          categories={categories}
        />
      </div>
    );
  }

  const seedItem = cart.items[0];
  const excludeProductIds = cart.items.map((item) => item.productId);

  return (
    <div className="space-y-3">
      {embeddedInAccount ? (
        <h1 className="sr-only">
          Cart · {cart.itemCount} item{cart.itemCount === 1 ? '' : 's'} across {cart.lineCount}{' '}
          product{cart.lineCount === 1 ? '' : 's'}
        </h1>
      ) : (
        <CartPageHeader itemCount={cart.itemCount} lineCount={cart.lineCount} />
      )}

      {wishlistMessage ? (
        <p role="status" className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {wishlistMessage}{' '}
          <Link href={WISHLIST_HREF} className="font-semibold underline">
            View wishlist
          </Link>
        </p>
      ) : null}
      {wishlistError ? (
        <p role="alert" className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {wishlistError}
        </p>
      ) : null}

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_min(100%,22.5rem)] lg:gap-6">
        <section className="account-hub-panel">
          <div className="account-hub-panel__header">
            <div>
              <h2 className="account-hub-panel__title">Items in your bag</h2>
              <p className="account-hub-panel__lede">
                {cart.itemCount} {cart.itemCount === 1 ? 'item' : 'items'} · {cart.lineCount}{' '}
                {cart.lineCount === 1 ? 'product' : 'products'}
              </p>
            </div>
          </div>

          <ul className="account-hub-panel__body divide-y divide-slate-100">
            {cart.items.map((item) => {
              const updating = isUpdating(item.productId) || movingToWishlist.has(item.productId);
              return (
                <li
                  key={item.productId}
                  className="grid gap-3 p-3.5 sm:grid-cols-[6.5rem_minmax(0,1fr)_auto] sm:items-start sm:p-4"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    className="relative aspect-square overflow-hidden rounded-xl bg-gradient-to-br from-sky-50 to-rose-50 ring-1 ring-slate-100"
                  >
                    {item.imageUrl ? (
                      <MediaImage
                        src={item.imageUrl}
                        alt={item.title}
                        fill
                        className="object-contain p-2"
                      />
                    ) : null}
                  </Link>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">
                      {item.brand}
                    </p>
                    <Link
                      href={`/products/${item.slug}`}
                      className="mt-0.5 line-clamp-2 text-sm font-bold leading-snug text-[var(--brand-link)] hover:underline"
                    >
                      {item.title}
                    </Link>
                    <CartLineProductMeta slug={item.slug} inStock={item.inStock} />
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                      <label className="text-xs font-semibold text-slate-600">
                        Qty{' '}
                        <select
                          value={item.quantity}
                          disabled={updating}
                          onChange={(event) =>
                            void setQuantity(item.productId, Number(event.target.value))
                          }
                          className="ml-1 min-h-8 rounded-md border border-slate-200 bg-white px-1.5 text-sm font-semibold text-slate-900 disabled:opacity-60"
                        >
                          {Array.from(
                            { length: cart.maxQuantityPerLine },
                            (_, index) => index + 1,
                          ).map((quantity) => (
                            <option key={quantity} value={quantity}>
                              {quantity}
                            </option>
                          ))}
                        </select>
                      </label>
                      <button
                        type="button"
                        disabled={updating}
                        onClick={() => void remove(item.productId)}
                        className="text-xs font-semibold text-[var(--brand-link)] hover:underline disabled:opacity-50"
                      >
                        Remove
                      </button>
                      <button
                        type="button"
                        disabled={updating}
                        onClick={() => void moveToWishlist(item.productId, item.title)}
                        className="text-xs font-semibold text-[var(--brand-link)] hover:underline disabled:opacity-50"
                      >
                        {movingToWishlist.has(item.productId)
                          ? 'Moving…'
                          : 'Move to wishlist'}
                      </button>
                      <Link
                        href={`/products/${item.slug}`}
                        className="text-xs font-semibold text-slate-600 hover:text-[var(--brand-link)] hover:underline"
                      >
                        Product details
                      </Link>
                    </div>
                  </div>
                  <div className="text-left sm:pt-0.5 sm:text-right">
                    <p className="text-base font-bold tracking-tight text-slate-950">
                      {item.lineTotalLabel}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {item.quantity > 1 ? `${item.priceLabel} each` : item.priceLabel}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <CartOrderSummary
          itemCount={cart.itemCount}
          lineCount={cart.lineCount}
          subtotalLabel={cart.subtotalLabel}
          currency={cart.currency}
          checkoutLoading={checkoutLoading}
          onProceedToCheckout={() => void proceedToCheckout()}
          error={error}
        />
      </div>

      <CartDiscovery
        excludeProductIds={excludeProductIds}
        seed={
          seedItem
            ? {
                productId: seedItem.productId,
                title: seedItem.title,
                brand: seedItem.brand,
              }
            : null
        }
        featuredProducts={featuredProducts}
        deals={deals}
        categories={categories}
      />
    </div>
  );
}

function CartPageHeader({
  empty = false,
  itemCount,
  lineCount,
}: {
  empty?: boolean;
  itemCount: number;
  lineCount: number;
}) {
  return (
    <header className="space-y-1">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 text-sm text-slate-500">
        <Link
          href="/account"
          className="font-semibold text-[var(--brand-link)] hover:text-[var(--brand-blue)] hover:underline"
        >
          ← Account
        </Link>
        <span aria-hidden className="text-slate-300">
          /
        </span>
        <span className="font-semibold text-slate-800">Cart</span>
      </nav>
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-[1.75rem]">
          {empty ? 'Your cart' : 'Cart'}
        </h1>
        <p className="mt-0.5 text-sm text-slate-500">
          {empty
            ? 'Empty for now · fill it with finds for your home.'
            : `${itemCount} item${itemCount === 1 ? '' : 's'} across ${lineCount} product${lineCount === 1 ? '' : 's'}.`}
        </p>
      </div>
    </header>
  );
}

function CartMessage({
  title,
  detail,
  actionHref,
  actionLabel,
}: {
  title: string;
  detail: string;
  actionHref: string;
  actionLabel: string;
}) {
  return (
    <section className="rounded-2xl bg-gradient-to-br from-teal-50 via-white to-orange-50 px-5 py-8 text-center ring-1 ring-slate-200/70">
      <div
        className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-3xl shadow-sm"
        aria-hidden
      >
        <svg viewBox="0 0 48 48" fill="none" className="h-8 w-8 text-[var(--brand-blue)]">
          <path
            d="M8 10h5l4 22h20l4-15H15"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="38" r="2.5" fill="currentColor" />
          <circle cx="34" cy="38" r="2.5" fill="currentColor" />
        </svg>
      </div>
      <h2 className="mt-4 text-xl font-bold text-slate-950">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">{detail}</p>
      <Link
        href={actionHref}
        className="mt-5 inline-flex min-h-10 items-center rounded-xl bg-[var(--brand-blue)] px-5 text-sm font-bold text-white hover:bg-[var(--brand-blue-dark)]"
      >
        {actionLabel}
      </Link>
    </section>
  );
}
