'use client';

import Link from 'next/link';
import { MediaImage } from '@/components/media/MediaImage';

export type CartDealDestination = {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  href: string;
  imageSrc: string;
};

export type CartCategoryDestination = {
  id: string;
  name: string;
  href: string;
  imageSrc: string;
};

type CartDealEnergyBandProps = {
  /** True when the cart has at least one line. */
  hasItems: boolean;
  deals: CartDealDestination[];
};

/**
 * Concept 1 — deal-energy mood band: urgency + savings energy to keep shopping.
 */
export function CartDealEnergyBand({ hasItems, deals }: CartDealEnergyBandProps) {
  const spotlight = deals[0];

  return (
    <section
      aria-labelledby="cart-deal-energy-title"
      className="relative overflow-hidden rounded-2xl ring-1 ring-rose-200/80"
    >
      <div
        className="absolute inset-0 bg-gradient-to-br from-rose-600 via-rose-500 to-amber-500"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-amber-300/30 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-20 left-10 h-40 w-40 rounded-full bg-white/15 blur-2xl"
        aria-hidden
      />

      <div className="relative grid gap-5 p-5 sm:p-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center lg:gap-8 lg:p-7">
        <div>
          <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-amber-100">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-200 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-100" />
            </span>
            Deal energy · limited time
          </p>
          <h2
            id="cart-deal-energy-title"
            className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            {hasItems
              ? 'You’re one deal away from a better cart'
              : 'Hot deals are waiting — fill your cart with wins'}
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-rose-50/95">
            {hasItems
              ? 'Lock in today’s savings before you checkout. A few more finds can complete the look — and the offer.'
              : 'Browse live offers and start building. Great prices feel even better when they land in your cart.'}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href="/deals"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-bold text-rose-700 shadow-sm transition hover:bg-amber-50"
            >
              Shop today’s deals
            </Link>
            <Link
              href="/categories"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/40 bg-white/10 px-5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              Browse categories
            </Link>
          </div>
        </div>

        {spotlight ? (
          <Link
            href={spotlight.href}
            className="group flex gap-3 rounded-xl bg-white/95 p-3 shadow-lg ring-1 ring-white/60 transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-rose-50 sm:h-28 sm:w-28">
              {spotlight.imageSrc ? (
                <MediaImage
                  src={spotlight.imageSrc}
                  alt=""
                  fill
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
              ) : null}
              {spotlight.badge ? (
                <span className="absolute left-1.5 top-1.5 rounded bg-rose-600 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                  {spotlight.badge}
                </span>
              ) : null}
            </div>
            <div className="min-w-0 flex-1 py-0.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-rose-600">
                Spotlight deal
              </p>
              <p className="mt-1 text-base font-bold text-slate-950 group-hover:text-[var(--brand-link)]">
                {spotlight.title}
              </p>
              <p className="mt-1 line-clamp-2 text-sm text-slate-600">{spotlight.subtitle}</p>
              <p className="mt-2 text-sm font-bold text-rose-700">Grab this offer →</p>
            </div>
          </Link>
        ) : null}
      </div>

      {deals.length > 1 ? (
        <div className="relative flex flex-wrap gap-2 border-t border-white/20 px-5 py-3 sm:px-6 lg:px-7">
          {deals.slice(1, 4).map((deal) => (
            <Link
              key={deal.id}
              href={deal.href}
              className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold text-white ring-1 ring-white/25 transition hover:bg-white/25"
            >
              {deal.badge ? (
                <span className="rounded bg-amber-300 px-1.5 py-0.5 text-[10px] font-bold uppercase text-rose-900">
                  {deal.badge}
                </span>
              ) : null}
              {deal.title}
            </Link>
          ))}
        </div>
      ) : null}
    </section>
  );
}

type CartCategoryDestinationsProps = {
  categories: CartCategoryDestination[];
  deals?: CartDealDestination[];
  dealsHref?: string;
};

const QUICK_SEARCH = [
  { href: '/categories', label: 'All categories' },
  { href: '/search?q=living+room', label: 'Living room' },
  { href: '/search?q=bedroom', label: 'Bedroom' },
  { href: '/search?q=sofa', label: 'Sofas' },
  { href: '/deals', label: 'Today’s deals' },
  { href: '/', label: 'Back to home' },
] as const;

/** Soft wash + cartoon icon keyed by category path/slug fragment. */
const CATEGORY_LOOK: Array<{
  match: RegExp;
  icon: string;
  wash: string;
  ring: string;
  shortName?: string;
}> = [
  {
    match: /furniture|office/,
    icon: 'furniture',
    wash: 'from-teal-50 via-white to-emerald-100/70',
    ring: 'ring-teal-100',
    shortName: 'Furniture',
  },
  {
    match: /kitchen|dining/,
    icon: 'kitchen-dining',
    wash: 'from-amber-50 via-white to-orange-100/70',
    ring: 'ring-amber-100',
    shortName: 'Kitchen & Dining',
  },
  {
    match: /appliance/,
    icon: 'home-appliances',
    wash: 'from-sky-50 via-white to-indigo-100/70',
    ring: 'ring-sky-100',
    shortName: 'Appliances',
  },
  {
    match: /decor|décor/,
    icon: 'home-decor',
    wash: 'from-fuchsia-50 via-white to-rose-100/70',
    ring: 'ring-fuchsia-100',
    shortName: 'Home décor',
  },
  {
    match: /bed|mattress/,
    icon: 'beds-mattresses',
    wash: 'from-cyan-50 via-white to-teal-100/70',
    ring: 'ring-cyan-100',
    shortName: 'Beds & mattresses',
  },
  {
    match: /light/,
    icon: 'lighting',
    wash: 'from-yellow-50 via-white to-amber-100/70',
    ring: 'ring-yellow-100',
    shortName: 'Lighting',
  },
  {
    match: /sport|fitness/,
    icon: 'sports-fitness',
    wash: 'from-rose-50 via-white to-red-100/70',
    ring: 'ring-rose-100',
    shortName: 'Sports & fitness',
  },
  {
    match: /kid/,
    icon: 'kids',
    wash: 'from-violet-50 via-white to-pink-100/70',
    ring: 'ring-violet-100',
    shortName: 'Kids',
  },
  {
    match: /furnish|bath/,
    icon: 'furnishings',
    wash: 'from-stone-50 via-white to-amber-50',
    ring: 'ring-stone-100',
  },
];

function lookForCategory(href: string, name: string) {
  const haystack = `${href} ${name}`.toLowerCase();
  return (
    CATEGORY_LOOK.find((entry) => entry.match.test(haystack)) ?? {
      icon: 'furniture',
      wash: 'from-slate-50 via-white to-slate-100',
      ring: 'ring-slate-100',
      shortName: name,
    }
  );
}

function cartoonSrc(icon: string) {
  return `/assets/home/department-cartoon/${icon}.svg`;
}

/**
 * Concept 2 — visual category destinations so cart isn’t a dead end for browse/search.
 */
export function CartCategoryDestinations({
  categories,
  deals = [],
  dealsHref = '/deals',
}: CartCategoryDestinationsProps) {
  if (categories.length === 0 && deals.length === 0) return null;

  const dealImage = deals[0]?.imageSrc || '';

  return (
    <section aria-labelledby="cart-destinations-title" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-rose-600">
            More ways to search
          </p>
          <h2
            id="cart-destinations-title"
            className="mt-1 text-lg font-bold tracking-tight text-slate-950 sm:text-xl"
          >
            Shop by category
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Pick an aisle and keep the deal energy going.
          </p>
        </div>
        <Link
          href="/categories"
          className="text-sm font-semibold text-[var(--brand-link)] hover:underline"
        >
          See all categories
        </Link>
      </div>

      <div className="relative overflow-hidden rounded-2xl bg-white p-4 shadow-sm ring-1 ring-rose-100/80 sm:p-5">
        <div
          className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-gradient-to-br from-rose-200/40 to-amber-200/30 blur-2xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-12 left-8 h-28 w-28 rounded-full bg-teal-200/25 blur-2xl"
          aria-hidden
        />

        <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4">
          <Link
            href={dealsHref}
            className="group flex flex-col overflow-hidden rounded-2xl bg-gradient-to-br from-rose-50 via-white to-amber-50 shadow-sm ring-1 ring-rose-200/80 transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(225,29,72,0.16)]"
          >
            <span className="relative flex aspect-[5/4] items-center justify-center overflow-hidden">
              {dealImage ? (
                <MediaImage
                  src={dealImage}
                  alt=""
                  fill
                  className="object-contain p-4 transition duration-300 group-hover:scale-105"
                />
              ) : (
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-rose-600 text-2xl font-bold text-white shadow-md">
                  %
                </span>
              )}
              <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-rose-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-200 opacity-80" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-100" />
                </span>
                Hot deal
              </span>
            </span>
            <span className="border-t border-rose-100/80 bg-white/80 px-3 py-2.5 text-center backdrop-blur-sm">
              <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-rose-600">
                Live offers
              </span>
              <span className="mt-0.5 block text-sm font-bold text-slate-950 group-hover:text-rose-700">
                Today’s deals
              </span>
            </span>
          </Link>

          {categories.slice(0, 7).map((category) => {
            const look = lookForCategory(category.href, category.name);
            const label = look.shortName ?? category.name;
            const iconSrc = cartoonSrc(look.icon);
            return (
              <Link
                key={category.id}
                href={category.href}
                className={`group flex flex-col overflow-hidden rounded-2xl bg-gradient-to-br ${look.wash} shadow-sm ring-1 ${look.ring} transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(15,23,42,0.12)]`}
              >
                <span className="relative flex aspect-[5/4] items-center justify-center p-3 sm:p-4">
                  <span className="relative h-[72%] w-[72%] overflow-hidden rounded-[1.6rem] bg-white/90 shadow-[0_8px_20px_rgba(15,23,42,0.08)] ring-2 ring-white transition duration-300 group-hover:scale-105 group-hover:shadow-[0_12px_24px_rgba(15,23,42,0.12)]">
                    <MediaImage
                      src={iconSrc}
                      alt=""
                      fill
                      className="object-cover"
                    />
                  </span>
                </span>
                <span className="border-t border-white/70 bg-white/75 px-3 py-2.5 text-center backdrop-blur-sm">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                    Shop aisle
                  </span>
                  <span className="mt-0.5 block line-clamp-2 min-h-[2.5rem] text-sm font-bold leading-snug text-slate-950 group-hover:text-[var(--brand-blue)]">
                    {label}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {QUICK_SEARCH.map((chip) => (
          <Link
            key={chip.href}
            href={chip.href}
            className="inline-flex items-center rounded-full border border-slate-200/90 bg-white px-3.5 py-2 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-rose-300 hover:bg-rose-50/60 hover:text-rose-700"
          >
            {chip.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
