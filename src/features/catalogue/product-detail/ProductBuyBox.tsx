'use client';

import Link from 'next/link';
import { useEffect, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import type {
  ProductDeliveryView,
  ProductPaymentSecurityView,
  ProductShipperSummaryView,
} from '@/lib/bff/catalogue/types';
import { useCart } from '@/features/cart/CartProvider';
import { useWishlist } from '@/features/wishlist/WishlistProvider';
import { fetchSession } from '@/lib/bff/session/browser-client';
import { fetchDeliveryEstimate } from '@/lib/bff/delivery/browser-client';
import { BffError } from '@/lib/bff/errors';

type ProductBuyBoxProps = {
  productId: string;
  productTitle?: string;
  priceLabel: string;
  mrpLabel: string;
  discountLabel: string;
  emiLabel: string;
  saveLabel: string;
  dealBadge: string;
  delivery: ProductDeliveryView | null;
  soldByLabel: string;
  sellerHref: string;
  returnPolicyLabel: string;
  paymentSecurity?: ProductPaymentSecurityView | null;
  shipper?: ProductShipperSummaryView | null;
};

/**
 * Purchase rail: deal → price → fulfilled badge → promise/urgency →
 * EMI → qty → CTAs → share/wishlist → trust + payment methods.
 */
export function ProductBuyBox({
  productId,
  productTitle = '',
  priceLabel,
  mrpLabel,
  discountLabel,
  emiLabel,
  saveLabel,
  dealBadge,
  delivery,
  soldByLabel,
  sellerHref,
  returnPolicyLabel,
  paymentSecurity = null,
  shipper = null,
}: ProductBuyBoxProps) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [buyNowLoading, setBuyNowLoading] = useState(false);
  const [showEmi, setShowEmi] = useState(false);
  const [showDelivery, setShowDelivery] = useState(false);
  const [pincode, setPincode] = useState('');
  const [deliveryStatus, setDeliveryStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [deliveryResult, setDeliveryResult] = useState<{
    serviceable: boolean;
    etaLabel: string;
    stockLabel: string;
    message: string;
  } | null>(null);
  const [orderWithinLabel, setOrderWithinLabel] = useState('');
  const [shareStatus, setShareStatus] = useState<'idle' | 'copied' | 'shared'>('idle');

  const router = useRouter();
  const { add, isUpdating, error, cart } = useCart();
  const updating = isUpdating(productId);
  const {
    isWishlisted,
    isUpdating: isWishlistUpdating,
    toggle: toggleWishlist,
    error: wishlistError,
  } = useWishlist();
  const wishlisted = isWishlisted(productId);
  const wishlistUpdating = isWishlistUpdating(productId);
  const stockUrgent = Boolean(delivery?.stockLabel?.toLowerCase().startsWith('hurry'));
  const hasPromiseCard = Boolean(
    delivery?.etaLabel || delivery?.deliverToLabel || delivery?.stockLabel || orderWithinLabel,
  );
  const emiShort = emiLabel ? emiLabel.replace(/ for .+$/i, '') : '';
  const fulfilled = isEythalFulfilled(shipper);
  const showCod = Boolean(delivery?.codLabel);

  useEffect(() => {
    function tick() {
      setOrderWithinLabel(computeOrderWithinLabel());
    }
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  async function checkDelivery() {
    if (pincode.length !== 6) return;
    setDeliveryStatus('loading');
    try {
      const estimate = await fetchDeliveryEstimate(productId, pincode);
      setDeliveryResult({
        serviceable: estimate.serviceable,
        etaLabel: estimate.etaLabel,
        stockLabel: estimate.stockLabel,
        message: estimate.message,
      });
      setDeliveryStatus('done');
    } catch (err) {
      setDeliveryResult({
        serviceable: false,
        etaLabel: '',
        stockLabel: '',
        message: err instanceof BffError ? err.message : 'Could not check delivery for this PIN code.',
      });
      setDeliveryStatus('error');
    }
  }

  function closeDeliveryModal() {
    setShowDelivery(false);
    setDeliveryStatus('idle');
    setDeliveryResult(null);
  }

  async function addToCart() {
    const success = await add(productId, quantity);
    if (success) {
      setAdded(true);
      window.setTimeout(() => setAdded(false), 1800);
    }
  }

  async function buyNow() {
    setBuyNowLoading(true);
    try {
      const success = await add(productId, quantity);
      if (!success) return;
      const session = await fetchSession();
      if (!session.authenticated) {
        router.push('/login?returnUrl=%2Fcheckout');
        return;
      }
      router.push('/checkout');
    } finally {
      setBuyNowLoading(false);
    }
  }

  async function shareProduct() {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    const title = productTitle || 'Check this out on Eythal';
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        await navigator.share({ title, url, text: title });
        setShareStatus('shared');
      } else if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        setShareStatus('copied');
      }
    } catch {
      // User cancelled share — no error UI needed.
    }
    window.setTimeout(() => setShareStatus('idle'), 1800);
  }

  return (
    <aside
      aria-label="Purchase options"
      className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/70"
    >
      {dealBadge ? (
        <div className="bg-rose-600 px-4 py-1.5 text-center text-[11px] font-bold uppercase tracking-wide text-white">
          {dealBadge}
        </div>
      ) : null}

      <div className="space-y-4 p-4">
        <div className="space-y-1.5">
          {priceLabel ? (
            <div className="flex flex-wrap items-end gap-x-2.5 gap-y-1">
              <p className="text-[1.85rem] font-bold leading-none tracking-tight text-slate-950">
                {priceLabel}
              </p>
              {discountLabel ? (
                <span className="mb-0.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200/70">
                  {discountLabel}
                </span>
              ) : null}
            </div>
          ) : (
            <p className="text-base font-semibold text-slate-600">Price available in cart</p>
          )}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm">
            {mrpLabel ? (
              <span className="text-slate-400">
                M.R.P. <s>{mrpLabel}</s>
              </span>
            ) : null}
            {priceLabel ? <span className="text-[11px] text-slate-400">· Inclusive of taxes</span> : null}
          </div>
          {saveLabel ? (
            <p className="text-sm font-semibold text-rose-600">{saveLabel}</p>
          ) : null}
          {fulfilled ? (
            <p className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-2.5 py-1 text-[11px] font-bold text-sky-800 ring-1 ring-sky-200/80">
              <FulfilledIcon />
              Eythal Fulfilled
              {shipper?.locationLabel ? (
                <span className="font-semibold text-sky-700/80">· Ships from {shipper.locationLabel}</span>
              ) : null}
            </p>
          ) : shipper?.locationLabel ? (
            <p className="text-[11px] font-semibold text-slate-500">
              Ships from {shipper.locationLabel}
            </p>
          ) : null}
        </div>

        {hasPromiseCard ? (
          <div className="space-y-2.5 rounded-xl bg-gradient-to-br from-sky-50/90 via-white to-emerald-50/50 p-3 ring-1 ring-sky-100/80">
            {delivery?.etaLabel ? (
              <p className="flex items-start gap-2 text-sm text-slate-800">
                <TruckIcon />
                <span>{emphasizeDeliveryDates(delivery.etaLabel)}</span>
              </p>
            ) : null}
            {orderWithinLabel && delivery?.etaLabel ? (
              <p className="pl-6 text-[11px] font-semibold text-amber-800">
                {orderWithinLabel}
              </p>
            ) : null}
            {delivery?.deliverToLabel ? (
              <p className="flex items-start gap-2 text-xs text-slate-600">
                <PinIcon />
                <span>
                  Deliver to{' '}
                  <span className="font-semibold text-slate-900">{delivery.deliverToLabel}</span>
                  {' · '}
                  <button
                    type="button"
                    onClick={() => setShowDelivery(true)}
                    className="font-semibold text-[var(--brand-link)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
                  >
                    Change
                  </button>
                </span>
              </p>
            ) : null}
            {delivery?.stockLabel ? (
              <p>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ring-1 ${
                    stockUrgent
                      ? 'bg-rose-50 text-rose-700 ring-rose-200/70'
                      : 'bg-emerald-50 text-emerald-700 ring-emerald-200/70'
                  }`}
                >
                  <span
                    aria-hidden
                    className={`h-1.5 w-1.5 rounded-full ${stockUrgent ? 'bg-rose-500' : 'bg-emerald-500'}`}
                  />
                  {delivery.stockLabel}
                </span>
              </p>
            ) : null}
          </div>
        ) : null}

        {emiLabel ? (
          <button
            type="button"
            onClick={() => setShowEmi(true)}
            className="flex w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2.5 text-left transition hover:border-slate-300 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
          >
            <span className="text-xs text-slate-600">
              EMI from <span className="font-bold text-slate-900">{emiShort}</span>
            </span>
            <span className="text-xs font-bold text-[var(--brand-link)]">Details</span>
          </button>
        ) : null}

        <div className="flex items-center gap-3">
          <label htmlFor="pdp-qty" className="text-sm font-semibold text-slate-700">
            Qty
          </label>
          <select
            id="pdp-qty"
            value={quantity}
            onChange={(event) => setQuantity(Number(event.target.value))}
            className="min-h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
          >
            {Array.from({ length: cart.maxQuantityPerLine }, (_, index) => index + 1).map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <button
            type="button"
            disabled={updating}
            onClick={() => void addToCart()}
            className={`flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white shadow-[0_4px_14px_rgba(15,90,160,0.28)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(15,90,160,0.34)] disabled:cursor-wait disabled:opacity-60 disabled:hover:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)] ${
              added
                ? 'bg-emerald-600 hover:bg-emerald-600'
                : 'bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-dark)]'
            }`}
          >
            {added ? <CheckIcon /> : <CartIcon />}
            {updating ? 'Adding…' : added ? 'Added to cart' : 'Add to Cart'}
          </button>
          <button
            type="button"
            disabled={buyNowLoading || updating}
            onClick={() => void buyNow()}
            className="min-h-12 w-full rounded-xl bg-slate-100 px-4 py-3 text-sm font-bold text-slate-900 transition duration-200 hover:-translate-y-0.5 hover:bg-slate-200/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)] disabled:cursor-wait disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {buyNowLoading ? 'Starting checkout…' : 'Buy Now'}
          </button>
          <div className="flex items-center justify-center gap-4 pt-0.5">
            <button
              type="button"
              aria-pressed={wishlisted}
              disabled={wishlistUpdating}
              onClick={() => void toggleWishlist(productId)}
              className={`flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)] disabled:cursor-wait disabled:opacity-60 ${
                wishlisted
                  ? 'text-rose-600 hover:text-rose-700'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <HeartIcon filled={wishlisted} />
              {wishlistUpdating
                ? 'Updating…'
                : wishlisted
                  ? 'In wishlist'
                  : 'Add to wishlist'}
            </button>
            <button
              type="button"
              onClick={() => void shareProduct()}
              className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold text-slate-500 transition hover:text-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
            >
              <ShareIcon />
              {shareStatus === 'copied'
                ? 'Link copied'
                : shareStatus === 'shared'
                  ? 'Shared'
                  : 'Share'}
            </button>
          </div>
        </div>

        {error ? <p role="alert" className="text-xs font-semibold text-rose-600">{error}</p> : null}
        {wishlistError ? (
          <p role="alert" className="text-xs font-semibold text-rose-600">{wishlistError}</p>
        ) : null}

        <div className="space-y-3 border-t border-slate-100 pt-3">
          <div className="grid grid-cols-3 gap-2">
            <TrustMicro icon={<LockIcon />} label="Secure payment" />
            <TrustMicro
              icon={<ReturnsIcon />}
              label={shortReturnLabel(returnPolicyLabel) || 'Easy returns'}
            />
            <TrustMicro
              icon={<BadgeIcon />}
              label={
                sellerHref && soldByLabel ? (
                  <Link href={sellerHref} className="text-[var(--brand-link)] hover:underline">
                    {shortSellerLabel(soldByLabel)}
                  </Link>
                ) : (
                  shortSellerLabel(soldByLabel) || 'Verified seller'
                )
              }
            />
          </div>

          <div className="rounded-xl bg-slate-50/80 px-3 py-2.5 ring-1 ring-slate-100">
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500">
              {paymentSecurity?.title || 'Pay your way'}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <PayChip label="UPI" />
              <PayChip label="Cards" />
              <PayChip label="Netbanking" />
              {showCod ? <PayChip label="COD" /> : null}
            </div>
            {paymentSecurity?.description ? (
              <p className="mt-2 text-[10px] leading-relaxed text-slate-500">
                {paymentSecurity.description}
              </p>
            ) : null}
          </div>
        </div>
      </div>

      {showEmi ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="text-lg font-bold text-slate-950">EMI options</h2>
            <p className="mt-2 text-sm text-slate-600">
              {emiLabel || 'EMI options are calculated at checkout based on your bank and cart total.'}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <span aria-hidden className="mt-0.5 text-emerald-600">
                  ✓
                </span>
                No-cost EMI available on select bank cards — no extra interest charged.
              </li>
              <li className="flex items-start gap-2">
                <span aria-hidden className="mt-0.5 text-emerald-600">
                  ✓
                </span>
                Standard EMI plans from 3 to 24 months on eligible cards.
              </li>
              <li className="flex items-start gap-2">
                <span aria-hidden className="mt-0.5 text-emerald-600">
                  ✓
                </span>
                Final EMI plans and tenure are shown at checkout for your bank.
              </li>
            </ul>
            <button
              type="button"
              onClick={() => setShowEmi(false)}
              className="mt-5 min-h-10 rounded-xl bg-[var(--brand-blue)] px-4 text-sm font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
            >
              Got it
            </button>
          </div>
        </div>
      ) : null}

      {showDelivery ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="text-lg font-bold text-slate-950">Check delivery to your PIN code</h2>
            <p className="mt-2 text-sm text-slate-600">
              Enter a 6-digit Indian PIN code to check serviceability and delivery time.
            </p>
            <input
              value={pincode}
              onChange={(event) => {
                setPincode(event.target.value.replace(/\D/g, '').slice(0, 6));
                setDeliveryStatus('idle');
                setDeliveryResult(null);
              }}
              inputMode="numeric"
              aria-label="6-digit PIN code"
              className="mt-4 min-h-11 w-full rounded-xl border border-slate-200 px-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
              placeholder="560001"
            />

            {deliveryStatus === 'done' && deliveryResult ? (
              <p
                className={`mt-3 rounded-lg px-3 py-2 text-sm font-medium ${
                  deliveryResult.serviceable
                    ? 'bg-emerald-50 text-emerald-800'
                    : 'bg-amber-50 text-amber-800'
                }`}
                role="status"
              >
                {deliveryResult.serviceable
                  ? deliveryResult.etaLabel || 'Delivery is available to this PIN code.'
                  : deliveryResult.message || 'Sorry, we cannot deliver to this PIN code yet.'}
                {deliveryResult.stockLabel ? ` · ${deliveryResult.stockLabel}` : ''}
              </p>
            ) : null}
            {deliveryStatus === 'error' && deliveryResult ? (
              <p className="mt-3 rounded-lg bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700" role="alert">
                {deliveryResult.message}
              </p>
            ) : null}

            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={closeDeliveryModal}
                className="min-h-10 flex-1 rounded-xl border border-slate-200 text-sm font-bold text-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
              >
                Close
              </button>
              <button
                type="button"
                disabled={pincode.length !== 6 || deliveryStatus === 'loading'}
                onClick={() => void checkDelivery()}
                className="min-h-10 flex-1 rounded-xl bg-[var(--brand-blue)] text-sm font-bold text-white disabled:cursor-wait disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
              >
                {deliveryStatus === 'loading' ? 'Checking…' : 'Check'}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </aside>
  );
}

function isEythalFulfilled(shipper: ProductShipperSummaryView | null): boolean {
  if (!shipper) return false;
  if (shipper.orderFulfillmentPercent >= 95 && shipper.onTimeDeliveryPercent >= 90) return true;
  return /eythal/i.test(shipper.name);
}

function computeOrderWithinLabel(): string {
  const now = new Date();
  const cutoff = new Date(now);
  cutoff.setHours(23, 0, 0, 0);
  if (now.getTime() >= cutoff.getTime()) {
    cutoff.setDate(cutoff.getDate() + 1);
  }
  const ms = cutoff.getTime() - now.getTime();
  if (ms <= 0) return '';
  const totalMins = Math.floor(ms / 60_000);
  const hours = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  if (hours <= 0) {
    return `Order within ${mins} mins to keep this delivery window.`;
  }
  return `Order within ${hours} hrs ${mins} mins to keep this delivery window.`;
}

function emphasizeDeliveryDates(label: string): ReactNode {
  const match = label.match(/^(.*?)(\d{1,2}\s*[–—-]\s*\d{1,2}\s+\w+|\d{1,2}\s+\w+)(.*)$/i);
  if (!match) {
    return <span className="font-semibold">{label}</span>;
  }
  const [, prefix, dates, suffix] = match;
  return (
    <span>
      {prefix}
      <span className="font-bold text-slate-950">{dates}</span>
      {suffix}
    </span>
  );
}

function shortReturnLabel(label: string): string {
  if (!label) return '';
  if (/14/.test(label)) return '14-day returns';
  if (/return/i.test(label)) return 'Easy returns';
  return label.length > 18 ? 'Easy returns' : label;
}

function shortSellerLabel(label: string): string {
  if (!label) return '';
  if (/verified/i.test(label)) return 'Verified seller';
  if (/eythal/i.test(label)) return 'Eythal seller';
  return label.length > 18 ? 'Verified seller' : label;
}

function TrustMicro({ icon, label }: { icon: ReactNode; label: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-1 px-0.5 text-center">
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-50 text-slate-600 ring-1 ring-slate-200/80">
        {icon}
      </span>
      <span className="text-[10px] font-semibold leading-tight text-slate-600">{label}</span>
    </div>
  );
}

function PayChip({ label }: { label: string }) {
  return (
    <span className="rounded-md bg-white px-2 py-1 text-[10px] font-bold text-slate-700 ring-1 ring-slate-200/80">
      {label}
    </span>
  );
}

function TruckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className="mt-0.5 h-4 w-4 shrink-0 text-sky-600"
      aria-hidden
    >
      <path d="M1 7h12v9H1zM13 10h4l3 3v3h-7z" />
      <circle cx="6" cy="18" r="1.8" />
      <circle cx="17" cy="18" r="1.8" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--brand-blue)]"
      aria-hidden
    >
      <path d="M10 18s6-5.1 6-9.5A6 6 0 0 0 4 8.5C4 12.9 10 18 10 18z" />
      <circle cx="10" cy="8.5" r="2" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden>
      <circle cx="9" cy="20" r="1" />
      <circle cx="17" cy="20" r="1" />
      <path d="M2 3h2l1.6 9.6a1 1 0 0 0 1 .8h9.8a1 1 0 0 0 1-.8L19 8H6" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="h-4 w-4" aria-hidden>
      <path d="M5 12.5l4.2 4.2L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="2"
      className="h-3.5 w-3.5"
      aria-hidden
    >
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5" aria-hidden>
      <circle cx="18" cy="5" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="19" r="2.5" />
      <path d="M8.4 13.2l7.2 4.2M15.6 6.6l-7.2 4.2" />
    </svg>
  );
}

function FulfilledIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-3 w-3" aria-hidden>
      <path d="M2 8.5l3 3 9-9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-3.5 w-3.5" aria-hidden>
      <rect x="4" y="9" width="12" height="8" rx="2" />
      <path d="M7 9V6.5a3 3 0 0 1 6 0V9" />
    </svg>
  );
}

function ReturnsIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-3.5 w-3.5" aria-hidden>
      <path d="M4 9a6 6 0 1 1 1.7 4.2" />
      <path d="M4 4v5h5" />
    </svg>
  );
}

function BadgeIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-3.5 w-3.5" aria-hidden>
      <path d="M10 2.5l1.8 3.6 4 .6-2.9 2.8.7 4L10 11.8 6.4 13.5l.7-4L4.2 6.7l4-.6L10 2.5z" />
    </svg>
  );
}

/** Sticky mobile purchase bar shown below the fold on small screens. */
export function ProductMobilePurchaseBar({
  productId,
  priceLabel,
  dealBadge,
}: {
  productId: string;
  priceLabel: string;
  dealBadge: string;
}) {
  const { add, isUpdating } = useCart();
  const updating = isUpdating(productId);
  if (!priceLabel) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-3 shadow-[0_-8px_24px_rgba(15,23,42,0.08)] backdrop-blur lg:hidden">
      <div className="mx-auto flex max-w-lg items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-slate-950">{priceLabel}</p>
          {dealBadge ? (
            <p className="truncate text-[10px] font-bold uppercase text-rose-600">{dealBadge}</p>
          ) : null}
        </div>
        <button
          type="button"
          disabled={updating}
          onClick={() => void add(productId)}
          className="min-h-10 shrink-0 rounded-xl bg-[var(--brand-blue)] px-4 text-sm font-bold text-white shadow-[0_4px_12px_rgba(15,90,160,0.25)] disabled:opacity-60"
        >
          {updating ? 'Adding…' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}
