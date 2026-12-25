'use client';

import Link from 'next/link';
import { MediaImage } from '@/components/media/MediaImage';
import type { CartItemView } from '@/lib/bff/cart/types';
import {
  CheckoutPromiseReturnsIcon,
  CheckoutPromiseSecureIcon,
  CheckoutPromiseTrackingIcon,
} from '@/features/checkout/components/icons';

const STEPS = [
  { id: 'shipping', label: 'Address & delivery', href: '/checkout/shipping' },
  { id: 'payment', label: 'Payment', href: '/checkout/payment' },
  { id: 'review', label: 'Review & place order', href: '/checkout/review' },
] as const;

const STEP_BACK: Partial<Record<CheckoutStep, { href: string; label: string }>> = {
  payment: { href: '/checkout/shipping', label: 'Delivery details' },
  review: { href: '/checkout/payment', label: 'Payment' },
};

export type CheckoutStep = (typeof STEPS)[number]['id'];
export type CheckoutShellVariant = 'default' | 'feel-good';

/** Slim bar — one segment per step; no multi-column step cards on a single page. */
function CheckoutSequentialProgress({ activeStep }: { activeStep: CheckoutStep }) {
  const activeIndex = STEPS.findIndex((step) => step.id === activeStep);
  const current = STEPS[activeIndex];
  const stepNumber = activeIndex + 1;

  return (
    <div
      className="checkout-seq-progress"
      aria-label={`Checkout step ${stepNumber} of ${STEPS.length}: ${current?.label ?? activeStep}`}
    >
      <div className="checkout-seq-progress__track" role="presentation" aria-hidden="true">
        {STEPS.map((step, index) => {
          let state: 'done' | 'current' | 'upcoming' = 'upcoming';
          if (index < activeIndex) state = 'done';
          else if (index === activeIndex) state = 'current';
          return (
            <span
              key={step.id}
              className={`checkout-seq-progress__segment checkout-seq-progress__segment--${state}`}
            />
          );
        })}
      </div>
      <p className="checkout-seq-progress__meta">
        Step {stepNumber} of {STEPS.length}
        {current ? <> · {current.label}</> : null}
      </p>
    </div>
  );
}

/**
 * Checkout chrome — numbered progress, secure lock, compact header.
 * Use variant="feel-good" on review (home-aligned canvas + frosted shell).
 */
export function CheckoutShell({
  activeStep,
  title,
  subtitle,
  variant = 'default',
  hideHeading = false,
  children,
}: {
  activeStep?: CheckoutStep;
  title: string;
  subtitle?: string;
  variant?: CheckoutShellVariant;
  /** When true, skip title block (e.g. review hero owns the headline). */
  hideHeading?: boolean;
  children: React.ReactNode;
}) {
  const feelGood = variant === 'feel-good';
  const stepBack = activeStep ? STEP_BACK[activeStep] : undefined;

  if (feelGood) {
    return (
      <div className="checkout-feel-good-shell mx-auto w-full max-w-6xl">
        <div className="checkout-feel-good-secure">
          <div className="flex items-center gap-3">
            <span className="checkout-feel-good-secure__lock" aria-hidden="true">
              <CheckoutPromiseSecureIcon size={28} />
            </span>
            <div>
              <p className="checkout-feel-good-secure__eyebrow">Secure checkout</p>
              <p className="checkout-feel-good-secure__detail">Encrypted connection · Eythal Pay</p>
            </div>
          </div>
          <Link href="/account?view=cart" className="checkout-feel-good-secure__cart-link">
            Return to cart
          </Link>
        </div>

        {activeStep ? (
          <div className="checkout-seq-progress-wrap">
            {stepBack ? (
              <Link href={stepBack.href} className="checkout-seq-back">
                ← {stepBack.label}
              </Link>
            ) : (
              <Link href="/checkout/continue" className="checkout-seq-back">
                ← Cart extras
              </Link>
            )}
            <CheckoutSequentialProgress activeStep={activeStep} />
          </div>
        ) : null}

        {hideHeading ? null : (
          <div className="checkout-feel-good-heading">
            <h1 className="checkout-feel-good-heading__title">{title}</h1>
            {subtitle ? <p className="checkout-feel-good-heading__subtitle">{subtitle}</p> : null}
          </div>
        )}

        {children}
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100">
            <LockIcon />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-700">
              Secure checkout
            </p>
            <p className="text-sm text-slate-500">Encrypted connection · Eythal Pay</p>
          </div>
        </div>
        <Link
          href="/cart"
          className="text-sm font-semibold text-[var(--brand-link)] hover:underline"
        >
          Return to cart
        </Link>
      </div>

      {activeStep ? (
        <div className="checkout-seq-progress-wrap mb-6">
          {stepBack ? (
            <Link
              href={stepBack.href}
              className="checkout-seq-back text-sm font-semibold text-[var(--brand-link)] hover:underline"
            >
              ← {stepBack.label}
            </Link>
          ) : (
            <Link
              href="/checkout/continue"
              className="checkout-seq-back text-sm font-semibold text-[var(--brand-link)] hover:underline"
            >
              ← Cart extras
            </Link>
          )}
          <CheckoutSequentialProgress activeStep={activeStep} />
        </div>
      ) : null}

      <div className="mb-5">
        <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">{title}</h1>
        {subtitle ? <p className="mt-1 text-sm text-slate-600">{subtitle}</p> : null}
      </div>

      {children}
    </div>
  );
}

export function CheckoutSummaryAside({
  subtotalLabel,
  shippingLabel,
  taxLabel,
  codFeeLabel,
  totalLabel,
  itemCount,
  items,
  cta,
  deliverTo,
  deliveryLabel,
  paymentLabel,
  variant = 'default',
}: {
  subtotalLabel: string;
  shippingLabel: string;
  taxLabel: string;
  codFeeLabel?: string | null;
  totalLabel: string;
  itemCount: number;
  items?: CartItemView[];
  cta?: React.ReactNode;
  deliverTo?: string | null;
  deliveryLabel?: string | null;
  paymentLabel?: string | null;
  variant?: CheckoutShellVariant;
}) {
  const feelGood = variant === 'feel-good';

  if (feelGood) {
    return (
      <aside className="h-fit lg:sticky lg:top-28">
        <div className="checkout-feel-good-summary">
          <div className="checkout-feel-good-summary__header">
            <h2 className="checkout-feel-good-summary__title">Order summary</h2>
            <p className="checkout-feel-good-summary__meta">
              {itemCount} {itemCount === 1 ? 'item' : 'items'} · {totalLabel}
            </p>
          </div>

          {deliverTo || deliveryLabel || paymentLabel ? (
            <div className="checkout-feel-good-summary__context">
              {deliverTo ? (
                <>
                  <p className="checkout-feel-good-summary__context-label">Delivering to</p>
                  <p className="checkout-feel-good-summary__context-value">{deliverTo}</p>
                </>
              ) : null}
              {deliveryLabel ? (
                <>
                  <p className="checkout-feel-good-summary__context-label">Delivery</p>
                  <p className="checkout-feel-good-summary__context-value">{deliveryLabel}</p>
                </>
              ) : null}
              {paymentLabel ? (
                <>
                  <p className="checkout-feel-good-summary__context-label">Payment</p>
                  <p className="checkout-feel-good-summary__context-value">{paymentLabel}</p>
                </>
              ) : null}
            </div>
          ) : null}

          {items && items.length > 0 ? (
            <>
              <ul className="checkout-feel-good-summary__items">
                {items.slice(0, 4).map((item) => (
                  <li key={item.productId} className="checkout-feel-good-summary__item">
                    <span className="checkout-feel-good-summary__item-thumb">
                      {item.imageUrl ? (
                        <MediaImage
                          src={item.imageUrl}
                          alt=""
                          fill
                          className="object-contain p-1.5"
                        />
                      ) : (
                        <span
                          className="checkout-feel-good-summary__item-thumb-fallback"
                          aria-hidden
                        >
                          {item.title.charAt(0).toUpperCase()}
                        </span>
                      )}
                    </span>
                    <span className="checkout-feel-good-summary__item-copy">
                      <span className="checkout-feel-good-summary__item-title">{item.title}</span>
                      <span className="checkout-feel-good-summary__item-meta">
                        Qty {item.quantity} · {item.lineTotalLabel}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
              {items.length > 4 ? (
                <p className="checkout-feel-good-summary__more">
                  +{items.length - 4} more in this order
                </p>
              ) : null}
            </>
          ) : null}

          <dl className="checkout-feel-good-summary__totals">
            <div className="checkout-feel-good-summary__total-row">
              <dt>Items</dt>
              <dd>{subtotalLabel}</dd>
            </div>
            <div className="checkout-feel-good-summary__total-row">
              <dt>Delivery</dt>
              <dd>{shippingLabel}</dd>
            </div>
            <div className="checkout-feel-good-summary__total-row">
              <dt>Taxes</dt>
              <dd>{taxLabel}</dd>
            </div>
            {codFeeLabel ? (
              <div className="checkout-feel-good-summary__total-row">
                <dt>COD fee</dt>
                <dd>{codFeeLabel}</dd>
              </div>
            ) : null}
            <div className="checkout-feel-good-summary__total-row checkout-feel-good-summary__total-row--grand">
              <dt>Order total</dt>
              <dd>{totalLabel}</dd>
            </div>
          </dl>

          <div className="checkout-feel-good-summary__trust-strip" aria-label="Order protections">
            <div className="checkout-feel-good-summary__trust-item">
              <span className="checkout-feel-good-summary__trust-icon">
                <CheckoutPromiseTrackingIcon size={28} />
              </span>
              <span className="checkout-feel-good-summary__trust-label">Tracked</span>
            </div>
            <div className="checkout-feel-good-summary__trust-item">
              <span className="checkout-feel-good-summary__trust-icon">
                <CheckoutPromiseReturnsIcon size={28} />
              </span>
              <span className="checkout-feel-good-summary__trust-label">Easy returns</span>
            </div>
            <div className="checkout-feel-good-summary__trust-item">
              <span className="checkout-feel-good-summary__trust-icon">
                <CheckoutPromiseSecureIcon size={28} />
              </span>
              <span className="checkout-feel-good-summary__trust-label">Secure pay</span>
            </div>
          </div>

          {cta ? <div className="border-t border-slate-100 px-5 py-4">{cta}</div> : null}
        </div>
      </aside>
    );
  }

  return (
    <aside className="h-fit space-y-4 lg:sticky lg:top-28">
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/80">
        <div className="border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white px-5 py-4">
          <h2 className="text-lg font-bold text-slate-950">Order summary</h2>
          <p className="mt-0.5 text-xs font-semibold text-slate-500">
            {itemCount} {itemCount === 1 ? 'item' : 'items'}
          </p>
        </div>

        {deliverTo ? (
          <div className="border-b border-slate-100 px-5 py-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
              Delivering to
            </p>
            <p className="mt-1 text-sm font-semibold leading-5 text-slate-800">{deliverTo}</p>
          </div>
        ) : null}

        {items && items.length > 0 ? (
          <ul className="divide-y divide-slate-100 px-5">
            {items.slice(0, 4).map((item) => (
              <li key={item.productId} className="flex gap-3 py-3">
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-slate-50 ring-1 ring-slate-100">
                  {item.imageUrl ? (
                    <MediaImage
                      src={item.imageUrl}
                      alt=""
                      fill
                      className="object-contain p-1.5"
                    />
                  ) : null}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-2 text-sm font-medium text-slate-800">
                    {item.title}
                  </span>
                  <span className="mt-0.5 block text-xs text-slate-500">
                    Qty {item.quantity} · {item.lineTotalLabel}
                  </span>
                </span>
              </li>
            ))}
            {items.length > 4 ? (
              <li className="py-2 text-xs font-semibold text-slate-500">
                +{items.length - 4} more in this order
              </li>
            ) : null}
          </ul>
        ) : null}

        <dl className="space-y-2.5 border-t border-slate-100 px-5 py-4 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-slate-600">Items</dt>
            <dd className="font-semibold text-slate-900">{subtotalLabel}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-slate-600">Delivery</dt>
            <dd className="font-semibold text-slate-900">{shippingLabel}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-slate-600">Taxes</dt>
            <dd className="font-semibold text-slate-900">{taxLabel}</dd>
          </div>
          {codFeeLabel ? (
            <div className="flex justify-between gap-4">
              <dt className="text-slate-600">COD fee</dt>
              <dd className="font-semibold text-slate-900">{codFeeLabel}</dd>
            </div>
          ) : null}
          <div className="flex justify-between gap-4 border-t border-slate-100 pt-3 text-base">
            <dt className="font-bold text-slate-900">Order total</dt>
            <dd className="font-bold text-slate-950">{totalLabel}</dd>
          </div>
        </dl>

        {cta ? <div className="border-t border-slate-100 px-5 py-4">{cta}</div> : null}
      </div>

      <div className="rounded-2xl bg-emerald-50/80 px-4 py-3 text-xs leading-5 text-emerald-900 ring-1 ring-emerald-100">
        <p className="font-bold">Your payment is protected</p>
        <p className="mt-0.5 text-emerald-800/90">
          We use bank-grade encryption. Eythal never stores raw card numbers on our servers.
        </p>
      </div>
    </aside>
  );
}

export function CheckoutMessage({
  title,
  detail,
  actionHref,
  actionLabel,
  variant = 'default',
}: {
  title: string;
  detail: string;
  actionHref?: string;
  actionLabel?: string;
  variant?: CheckoutShellVariant;
}) {
  const feelGood = variant === 'feel-good';

  if (feelGood) {
    return (
      <section className="checkout-feel-good-message">
        <h1 className="text-2xl font-bold tracking-tight text-slate-950">{title}</h1>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">{detail}</p>
        {actionHref && actionLabel ? (
          <Link
            href={actionHref}
            className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[var(--brand-accent)] px-6 text-sm font-bold text-white shadow-sm transition hover:bg-[var(--brand-accent-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
          >
            {actionLabel}
          </Link>
        ) : null}
      </section>
    );
  }

  return (
    <section className="rounded-3xl bg-gradient-to-br from-sky-50 via-white to-rose-50 px-6 py-16 text-center ring-1 ring-slate-200/70">
      <h1 className="text-2xl font-bold tracking-tight text-slate-950">{title}</h1>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">{detail}</p>
      {actionHref && actionLabel ? (
        <Link
          href={actionHref}
          className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-[var(--brand-blue)] px-6 text-sm font-bold text-white"
        >
          {actionLabel}
        </Link>
      ) : null}
    </section>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden>
      <path
        d="M7 11V8a5 5 0 0 1 10 0v3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
