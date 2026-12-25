'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AddToCartButton } from '@/features/cart/AddToCartButton';
import { MediaImage } from '@/components/media/MediaImage';
import { BRAND_NAME } from '@/config/brand';

type Hotspot = {
  id: string;
  label: string;
  detail: string;
  href: string;
  left: string;
  top: string;
};

type ImpulseProduct = {
  id: string;
  slug: string;
  title: string;
  brand: string;
  href: string;
  priceLabel: string;
  imageSrc: string;
};

const HOTSPOTS: Hotspot[] = [
  {
    id: 'beds',
    label: 'Beds & Mattresses',
    detail: 'Restful bedroom looks',
    href: '/categories/beds-mattresses',
    left: '7%',
    top: '38%',
  },
  {
    id: 'bath',
    label: 'Bath & Bathroom',
    detail: 'Spa vanity & towels',
    href: '/categories/bath-bathroom',
    left: '18%',
    top: '32%',
  },
  {
    id: 'lighting',
    label: 'Lighting',
    detail: 'Floor & pendant lamps',
    href: '/categories/lighting',
    left: '22%',
    top: '36%',
  },
  {
    id: 'decor',
    label: 'Home Decor',
    detail: 'Art & wall accents',
    href: '/categories/home-decor',
    left: '29%',
    top: '18%',
  },
  {
    id: 'furniture',
    label: 'Furniture',
    detail: 'Sofas & living seating',
    href: '/categories/furniture',
    left: '39%',
    top: '52%',
  },
  {
    id: 'furnishings',
    label: 'Furnishings',
    detail: 'Rugs, cushions & drapes',
    href: '/search?q=furnishings',
    left: '40%',
    top: '82%',
  },
  {
    id: 'spiritual',
    label: 'Spiritual',
    detail: 'Pooja & calm corners',
    href: '/search?q=spiritual',
    left: '45%',
    top: '17%',
  },
  {
    id: 'stationery',
    label: 'Stationery',
    detail: 'Desk & writing nooks',
    href: '/search?q=stationery',
    left: '55%',
    top: '21%',
  },
  {
    id: 'appliances',
    label: 'Home Appliances',
    detail: 'Smart living essentials',
    href: '/categories/home-appliances',
    left: '56%',
    top: '58%',
  },
  {
    id: 'kitchen',
    label: 'Kitchen & Dining',
    detail: 'Tables & dining sets',
    href: '/categories/kitchen-dining',
    left: '14%',
    top: '72%',
  },
  {
    id: 'sports',
    label: 'Sports & Fitness',
    detail: 'Yoga & home workouts',
    href: '/categories/sports-fitness',
    left: '6%',
    top: '81%',
  },
  {
    id: 'pets',
    label: 'Pet Supplies',
    detail: 'Beds, bowls & comfort',
    href: '/categories/pet-supplies',
    left: '66%',
    top: '78%',
  },
  {
    id: 'kids',
    label: 'Kids',
    detail: 'Toys & little stools',
    href: '/search?q=kids',
    left: '81%',
    top: '77%',
  },
  {
    id: 'outdoor',
    label: 'Outdoor & Garden',
    detail: 'Plants & greenery',
    href: '/categories/outdoor-garden',
    left: '86%',
    top: '46%',
  },
];

const UNDER_2K_SLUGS = ['usb-c-hub', 'spa-towel-set', 'ceramic-planter', 'yoga-mat-pro'] as const;

function parsePrice(priceLabel: string): number {
  const digits = priceLabel.replace(/[^\d]/g, '');
  return Number(digits) || Number.POSITIVE_INFINITY;
}

function pickUnder2kProducts(products: ImpulseProduct[]): ImpulseProduct[] {
  const bySlug = new Map(products.map((product) => [product.slug, product]));
  const preferred = UNDER_2K_SLUGS.map((slug) => bySlug.get(slug)).filter(
    (product): product is ImpulseProduct => Boolean(product),
  );

  if (preferred.length >= 4) return preferred.slice(0, 4);

  const under2k = products
    .filter((product) => parsePrice(product.priceLabel) <= 2000)
    .filter((product) => !preferred.some((item) => item.id === product.id));

  return [...preferred, ...under2k].slice(0, 4);
}

type ShopTheLookProps = {
  sceneSrc: string;
  products: ImpulseProduct[];
};

export function ShopTheLook({ sceneSrc, products }: ShopTheLookProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const impulsePicks = pickUnder2kProducts(products);

  return (
    <section aria-labelledby="shop-the-look-heading" className="bg-white">
      <div className="py-8">
        <div className="relative overflow-hidden rounded-sm bg-[#fffaf0] px-4 py-4 shadow-sm ring-1 ring-amber-100/80 sm:px-5 sm:py-5">
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-2/5 bg-gradient-to-l from-amber-100/70 via-transparent to-transparent"
            aria-hidden
          />

          <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-amber-800 ring-1 ring-amber-200">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--brand-accent)] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--brand-accent)]" />
                  </span>
                  Tap to shop
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-accent)]">
                  Curated by {BRAND_NAME}
                </span>
              </div>
              <h2
                id="shop-the-look-heading"
                className="mt-2 flex items-center gap-2 text-xl font-bold text-slate-900 sm:text-2xl"
              >
                <ShopLookFrameIcon />
                Shop the look
              </h2>
              <p className="mt-1 max-w-xl text-sm text-slate-600">
                Explore the room on the left — then grab smart picks under ₹2,000 on the right.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {HOTSPOTS.slice(0, 5).map((spot) => (
                <Link
                  key={`chip-${spot.id}`}
                  href={spot.href}
                  className="inline-flex items-center gap-2 rounded-full border border-amber-200/80 bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-800 shadow-sm transition hover:border-[var(--brand-accent)] hover:text-[var(--brand-blue)]"
                >
                  <span className="h-2 w-2 rounded-full bg-[var(--brand-accent)] ring-2 ring-white" />
                  {spot.label}
                </Link>
              ))}
              <span className="inline-flex items-center rounded-full bg-[var(--brand-blue)] px-3 py-1.5 text-xs font-bold text-white">
                +{HOTSPOTS.length - 5} more
              </span>
            </div>
          </div>
        </div>

        <div className="my-4 flex items-center gap-3" aria-hidden>
          <span className="h-0.5 flex-1 rounded-full bg-rose-500" />
          <span className="h-2 w-2 shrink-0 rounded-full bg-rose-500" />
          <span className="h-0.5 flex-1 rounded-full bg-rose-500" />
        </div>

        {/* Half & half: scene | under ₹2,000 */}
        <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
          {/* Left — shop the look scene */}
          <div className="overflow-hidden rounded-2xl bg-slate-100 shadow-sm ring-1 ring-black/5">
            <div className="relative aspect-[4/3] w-full sm:aspect-[5/4] lg:aspect-auto lg:min-h-[420px] lg:h-full">
              <MediaImage src={sceneSrc} alt="" fill className="object-cover object-center" priority={false} />

              {HOTSPOTS.map((spot) => {
                const isActive = activeId === spot.id;
                return (
                  <Link
                    key={spot.id}
                    href={spot.href}
                    className="group absolute z-10 -translate-x-1/2 -translate-y-1/2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] focus-visible:ring-offset-2"
                    style={{ left: spot.left, top: spot.top }}
                    onMouseEnter={() => setActiveId(spot.id)}
                    onMouseLeave={() => setActiveId(null)}
                    onFocus={() => setActiveId(spot.id)}
                    onBlur={() => setActiveId(null)}
                    aria-label={`Shop ${spot.label}: ${spot.detail}`}
                  >
                    <span
                      className={`relative flex h-8 w-8 items-center justify-center rounded-full bg-[var(--brand-accent)] shadow-lg ring-4 ring-white/90 transition-transform duration-300 sm:h-9 sm:w-9 ${
                        isActive ? 'scale-110' : 'group-hover:scale-110'
                      }`}
                    >
                      <span className="absolute inset-0 animate-ping rounded-full bg-[var(--brand-accent)] opacity-30" />
                      <span className="relative h-2 w-2 rounded-full bg-white" />
                    </span>

                    <span
                      className={`pointer-events-none absolute left-1/2 top-full z-20 mt-2 w-max max-w-[160px] -translate-x-1/2 rounded-lg bg-slate-900 px-2.5 py-1.5 text-center shadow-lg transition-all duration-200 ${
                        isActive
                          ? 'translate-y-0 opacity-100'
                          : 'translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100'
                      }`}
                    >
                      <span className="block text-[11px] font-bold text-white">{spot.label}</span>
                      <span className="mt-0.5 block text-[10px] text-slate-300">{spot.detail}</span>
                    </span>
                  </Link>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-2 border-t border-slate-200/80 bg-white/95 p-3 sm:hidden">
              {HOTSPOTS.slice(0, 6).map((spot) => (
                <Link
                  key={`mobile-chip-${spot.id}`}
                  href={spot.href}
                  className="rounded-full bg-[var(--surface-muted)] px-3 py-1.5 text-xs font-semibold text-slate-800 ring-1 ring-black/5"
                >
                  {spot.label}
                </Link>
              ))}
            </div>

            <p className="hidden border-t border-slate-200/80 bg-white px-3 py-2 text-center text-[11px] text-slate-500 sm:block">
              Hover a glowing dot to explore — each marker opens the matching department.
            </p>
          </div>

          {/* Right — Trending under ₹2,000 */}
          <div className="flex flex-col overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-50 via-white to-sky-50 shadow-sm ring-1 ring-emerald-100">
            <div className="border-b border-emerald-100/80 px-4 py-3 sm:px-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-700">
                    Impulse picks
                  </p>
                  <h3 className="mt-0.5 text-lg font-bold text-slate-900 sm:text-xl">
                    Trending under ₹2,000
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Fast, affordable finds — low commitment, high delight
                  </p>
                </div>
                <Link
                  href="/deals"
                  className="text-xs font-semibold text-[var(--brand-link)] hover:underline"
                >
                  See more →
                </Link>
              </div>
            </div>

            <div className="grid flex-1 grid-cols-1 gap-3 p-4 sm:grid-cols-2 sm:p-5">
              {impulsePicks.map((product) => (
                <article
                  key={product.id}
                  className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <Link href={product.href} className="relative block aspect-[5/4] bg-slate-50">
                    <span className="absolute left-2 top-2 z-10 rounded bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                      Under ₹2k
                    </span>
                    <MediaImage
                      src={product.imageSrc}
                      alt={product.title}
                      fill
                      className="object-contain p-3"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-3">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                      {product.brand}
                    </p>
                    <Link
                      href={product.href}
                      className="mt-0.5 line-clamp-2 text-sm font-semibold leading-snug text-slate-900 hover:text-[var(--brand-blue)]"
                    >
                      {product.title}
                    </Link>
                    <p className="mt-1 text-lg font-bold text-emerald-700">{product.priceLabel}</p>
                    <div className="mt-auto flex gap-2 pt-3">
                      <AddToCartButton
                        productId={product.id}
                        productTitle={product.title}
                        className="inline-flex flex-1 items-center justify-center rounded-full bg-[var(--brand-accent)] px-3 py-2 text-[11px] font-bold text-white transition hover:bg-[var(--brand-accent-dark)] disabled:cursor-wait disabled:opacity-60"
                      />
                      <Link
                        href={product.href}
                        className="inline-flex flex-1 items-center justify-center rounded-full border border-slate-200 bg-white px-3 py-2 text-[11px] font-semibold text-slate-800 transition hover:border-[var(--brand-blue)] hover:text-[var(--brand-blue)]"
                      >
                        Quick view
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ShopLookFrameIcon() {
  return (
    <span
      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-sm"
      aria-hidden
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M7 9h4M7 13h7" />
        <circle cx="17" cy="9" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    </span>
  );
}
