import Link from 'next/link';
import { ScrollCarousel } from '@/components/commerce/ScrollCarousel';
import { MediaImage } from '@/components/media/MediaImage';
import { BRAND_NAME } from '@/config/brand';
import { resolveMediaUrl } from '@/lib/assets';
import type { FeaturedCategoryView, NewArrivalView } from '@/lib/bff/catalogue/types';

function asset(path: string): string {
  return resolveMediaUrl(path);
}

type CategoryItem = FeaturedCategoryView & { imageSrc: string };
type ProductItem = NewArrivalView & { imageSrc: string };

function findCategory(categories: CategoryItem[], slug: string): CategoryItem | undefined {
  return categories.find((category) => category.slug === slug);
}

type TrendingItem = {
  id: string;
  rank: number;
  label: string;
  detail: string;
  href: string;
  imageSrc: string;
  badge: string;
  tint: string;
};

function buildTrendingItems(categories: CategoryItem[], products: ProductItem[]): TrendingItem[] {
  const lighting = findCategory(categories, 'lighting');
  const decor = findCategory(categories, 'home-decor');
  const furniture = findCategory(categories, 'furniture');
  const kitchen = findCategory(categories, 'kitchen-dining');
  const topProduct = products[0];
  const secondProduct = products[1];

  const items: Array<TrendingItem | null> = [
    topProduct
      ? {
          id: `trend-product-${topProduct.id}`,
          rank: 1,
          label: topProduct.title,
          detail: `${topProduct.brand} · Searched often`,
          href: topProduct.href,
          imageSrc: asset('/assets/home/trending/wireless-headphones.svg'),
          badge: 'Hot',
          tint: 'from-slate-100 to-slate-200',
        }
      : null,
    {
      id: 'trend-lighting',
      rank: 2,
      label: 'Statement lighting',
      detail: 'Pendant & floor lamps',
      href: lighting?.path ?? '/categories/lighting',
      imageSrc: asset('/assets/home/trending/lighting.svg'),
      badge: 'Rising',
      tint: 'from-amber-50 to-yellow-100',
    },
    {
      id: 'trend-beds',
      rank: 3,
      label: 'Beds & mattresses',
      detail: 'Better sleep upgrades',
      href: '/categories/beds-mattresses',
      imageSrc: asset('/assets/home/trending/beds-mattresses.svg'),
      badge: 'Popular',
      tint: 'from-emerald-50 to-teal-100',
    },
    {
      id: 'trend-decor',
      rank: 4,
      label: decor?.name ?? 'Home decor',
      detail: 'Cushions, vases & more',
      href: decor?.path ?? '/categories/home-decor',
      imageSrc: asset('/assets/home/trending/home-decor.svg'),
      badge: 'Trending',
      tint: 'from-pink-50 to-fuchsia-100',
    },
    secondProduct
      ? {
          id: `trend-product-${secondProduct.id}`,
          rank: 5,
          label: secondProduct.title,
          detail: `${secondProduct.brand} · Desk essentials`,
          href: secondProduct.href,
          imageSrc: asset('/assets/home/trending/usb-c-hub.svg'),
          badge: 'New',
          tint: 'from-sky-50 to-blue-100',
        }
      : null,
    {
      id: 'trend-bath',
      rank: 6,
      label: 'Spa-style bath',
      detail: 'Towels & accessories',
      href: '/categories/bath-bathroom',
      imageSrc: asset('/assets/home/trending/bath-bathroom.svg'),
      badge: 'Rising',
      tint: 'from-cyan-50 to-sky-100',
    },
    {
      id: 'trend-kitchen',
      rank: 7,
      label: 'Kitchen & dining',
      detail: 'Tables, sets & serving',
      href: kitchen?.path ?? '/categories/kitchen-dining',
      imageSrc: asset('/assets/home/trending/kitchen-dining.svg'),
      badge: 'Hot',
      tint: 'from-orange-50 to-amber-100',
    },
    {
      id: 'trend-furniture',
      rank: 8,
      label: furniture?.name ?? 'Furniture',
      detail: 'Sofas & living seating',
      href: furniture?.path ?? '/categories/furniture',
      imageSrc: asset('/assets/home/trending/furniture.svg'),
      badge: 'Popular',
      tint: 'from-teal-50 to-emerald-100',
    },
    {
      id: 'trend-outdoor',
      rank: 9,
      label: 'Outdoor & garden',
      detail: 'Plants & greenery',
      href: '/categories/outdoor-garden',
      imageSrc: asset('/assets/home/trending/outdoor-garden.svg'),
      badge: 'Rising',
      tint: 'from-green-50 to-lime-100',
    },
    {
      id: 'trend-sports',
      rank: 10,
      label: 'Sports & fitness',
      detail: 'Yoga mats & workouts',
      href: '/categories/sports-fitness',
      imageSrc: asset('/assets/home/trending/sports-fitness.svg'),
      badge: 'New',
      tint: 'from-cyan-50 to-teal-100',
    },
    {
      id: 'trend-pets',
      rank: 11,
      label: 'Pet supplies',
      detail: 'Beds, bowls & comfort',
      href: '/categories/pet-supplies',
      imageSrc: asset('/assets/home/trending/pet-supplies.svg'),
      badge: 'Trending',
      tint: 'from-orange-50 to-rose-100',
    },
    {
      id: 'trend-appliances',
      rank: 12,
      label: 'Home appliances',
      detail: 'Smart living essentials',
      href: '/categories/home-appliances',
      imageSrc: asset('/assets/home/trending/home-appliances.svg'),
      badge: 'Hot',
      tint: 'from-slate-50 to-blue-100',
    },
  ];

  return items
    .filter((item): item is TrendingItem => item !== null)
    .map((item, index) => ({ ...item, rank: index + 1 }));
}

/** Ranked horizontal carousel — trending searches & categories */
export function TrendingRow({
  categories,
  products,
}: {
  categories: CategoryItem[];
  products: ProductItem[];
}) {
  const trends = buildTrendingItems(categories, products);
  if (trends.length === 0) return null;

  return (
    <section aria-labelledby="trending-heading" className="bg-[var(--surface-muted)]">
      <div className="py-8">
        <div className="relative mb-4 overflow-hidden rounded-sm bg-white px-4 py-4 shadow-sm ring-1 ring-black/5 sm:px-5 sm:py-5">
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-[var(--brand-accent)]/8 via-transparent to-transparent"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[var(--brand-accent)]/10 blur-2xl"
            aria-hidden
          />

          <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0 shrink-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-rose-700 ring-1 ring-rose-100">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-500" />
                  </span>
                  Trending now
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-accent)]">
                  Live on {BRAND_NAME}
                </span>
              </div>
              <h2
                id="trending-heading"
                className="mt-2 flex items-center gap-2 text-xl font-bold text-slate-900 sm:text-2xl"
              >
                <TrendingFlameIcon />
                What&apos;s trending
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Popular picks shoppers are exploring right now
              </p>
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-3 lg:max-w-2xl lg:px-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
                Rising searches
              </p>
              <div className="flex flex-wrap gap-2">
                {trends.slice(0, 7).map((item) => (
                  <Link
                    key={`chip-${item.id}`}
                    href={item.href}
                    className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-[var(--surface-muted)] px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-[var(--brand-accent)] hover:bg-white hover:text-[var(--brand-blue)]"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--brand-blue)] text-[10px] font-bold text-white">
                      {item.rank}
                    </span>
                    <span className="max-w-[9rem] truncate">{item.label}</span>
                    <span className="rounded bg-[var(--brand-accent)]/15 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[var(--brand-accent-dark)]">
                      {item.badge}
                    </span>
                  </Link>
                ))}
              </div>
              <div className="hidden items-center gap-3 sm:flex">
                <TrendMomentumBar />
                <p className="text-xs text-slate-500">
                  <span className="font-semibold text-emerald-700">↑ 24%</span> more views this week
                </p>
              </div>
            </div>

            <Link
              href="/search"
              className="inline-flex shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[var(--brand-link)] shadow-sm transition hover:border-[var(--brand-accent)] hover:bg-[var(--surface-muted)]"
            >
              See all trends →
            </Link>
          </div>
        </div>

        <ScrollCarousel
          ariaLabel="Trending picks"
          className="rounded-sm bg-white p-4 shadow-sm ring-1 ring-black/5"
        >
          {trends.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              role="listitem"
              className="group relative w-[168px] shrink-0 sm:w-[188px]"
            >
              <span className="absolute left-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-[var(--brand-blue)] text-xs font-bold text-white shadow-sm">
                #{item.rank}
              </span>
              <span className="absolute right-2 top-2 z-10 rounded bg-[var(--brand-accent)] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                {item.badge}
              </span>
              <div
                className={`relative aspect-[4/5] overflow-hidden rounded-sm bg-gradient-to-b ${item.tint} ring-1 ring-black/5`}
              >
                <MediaImage
                  src={item.imageSrc}
                  alt=""
                  fill
                  className="object-contain p-3 pb-16 transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent px-3 pb-3 pt-12">
                  <h3 className="line-clamp-2 text-sm font-bold leading-snug text-white group-hover:underline">
                    {item.label}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-xs text-white/80">{item.detail}</p>
                </div>
              </div>
            </Link>
          ))}
        </ScrollCarousel>
      </div>
    </section>
  );
}

function TrendingFlameIcon() {
  return (
    <span
      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-rose-500 text-white shadow-sm"
      aria-hidden
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 23c4.5-4.5 7-8.2 7-12.5C19 5.1 16.4 2 13 2c-1.2 0-2.3.4-3.2 1.1C8.9 2.4 7.8 2 6.6 2 3.2 2 .6 5.1.6 10.5.6 14.8 3.1 18.5 7.6 23h4.4z" />
      </svg>
    </span>
  );
}

function TrendMomentumBar() {
  const bars = [38, 52, 45, 68, 74, 88, 82] as const;
  return (
    <div className="flex h-8 items-end gap-1" aria-hidden>
      {bars.map((height, index) => (
        <span
          key={index}
          className="w-2 rounded-sm bg-gradient-to-t from-[var(--brand-blue)] to-[var(--brand-accent)] opacity-80"
          style={{ height: `${height}%` }}
        />
      ))}
    </div>
  );
}

/** Pepperfry-style shop-by-room row */
type RoomTile = {
  id: string;
  label: string;
  tagline: string;
  href: string;
  cardBg: string;
  blobFill: string;
  accent: string;
  art: ReturnType<typeof LivingRoomArt>;
};

export function ShopByRoom() {
  const rooms: RoomTile[] = [
    {
      id: 'living',
      label: 'Living room',
      tagline: 'Cosy corners',
      href: '/categories/furniture-home-and-office',
      cardBg: 'bg-gradient-to-b from-emerald-50 to-emerald-100/70',
      blobFill: '#a7f3d0',
      accent: '#059669',
      art: <LivingRoomArt />,
    },
    {
      id: 'bedroom',
      label: 'Bedroom',
      tagline: 'Sweet dreams',
      href: '/categories/beds-and-mattresses',
      cardBg: 'bg-gradient-to-b from-indigo-50 to-indigo-100/70',
      blobFill: '#c7d2fe',
      accent: '#4f46e5',
      art: <BedroomArt />,
    },
    {
      id: 'kitchen',
      label: 'Kitchen',
      tagline: "What's cooking?",
      href: '/categories/kitchen-and-dining',
      cardBg: 'bg-gradient-to-b from-orange-50 to-orange-100/70',
      blobFill: '#fed7aa',
      accent: '#ea580c',
      art: <KitchenArt />,
    },
    {
      id: 'decor',
      label: 'Home decor',
      tagline: 'Little joys',
      href: '/categories/home-decor',
      cardBg: 'bg-gradient-to-b from-pink-50 to-pink-100/70',
      blobFill: '#fbcfe8',
      accent: '#db2777',
      art: <DecorArt />,
    },
    {
      id: 'bath',
      label: 'Bath',
      tagline: 'Splash time',
      href: '/categories/home-and-living-furnishings/bath-linen',
      cardBg: 'bg-gradient-to-b from-sky-50 to-sky-100/70',
      blobFill: '#bae6fd',
      accent: '#0284c7',
      art: <BathArt />,
    },
    {
      id: 'outdoor',
      label: 'Outdoor',
      tagline: 'Sunny days',
      href: '/categories/furniture-home-and-office/outdoor-furniture',
      cardBg: 'bg-gradient-to-b from-lime-50 to-lime-100/70',
      blobFill: '#d9f99d',
      accent: '#65a30d',
      art: <OutdoorArt />,
    },
  ];

  return (
    <section aria-labelledby="rooms-heading" className="mt-4 bg-white sm:mt-5">
      <div className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <h2 id="rooms-heading" className="text-xl font-bold text-slate-900 sm:text-2xl">
              Shop by room
              <svg
                viewBox="0 0 120 10"
                className="mt-1 h-2 w-28 text-[var(--brand-accent)]"
                fill="none"
                aria-hidden
              >
                <path
                  d="M3 7c19-5 39-5 57-2 20 3 39 2 57-3"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </h2>
            <p className="mt-1 text-sm text-slate-600">Furnish every space — inspired by how you live</p>
          </div>
          <Link href="/categories" className="text-sm font-semibold text-[var(--brand-link)] hover:underline">
            Browse all
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {rooms.map((room, index) => (
            <Link
              key={room.id}
              href={room.href}
              className={`group relative flex flex-col overflow-hidden rounded-3xl ${room.cardBg} p-3 pb-4 ring-1 ring-black/5 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_30px_rgba(15,23,42,0.12)] hover:ring-black/10`}
            >
              {/* floating cartoon accents */}
              <span
                className={`pointer-events-none absolute left-3 top-3 h-2 w-2 rounded-full opacity-70 ${index % 2 === 0 ? 'room-drift' : 'room-drift-delay'}`}
                style={{ backgroundColor: room.accent }}
                aria-hidden
              />
              <span
                className={`pointer-events-none absolute right-4 top-6 text-sm font-bold ${index % 2 === 0 ? 'room-drift-delay' : 'room-drift'}`}
                style={{ color: room.accent }}
                aria-hidden
              >
                ✦
              </span>

              <span className="relative mx-auto block aspect-[4/3] w-full max-w-[150px]">
                {/* soft blob behind the illustration */}
                <svg viewBox="0 0 120 90" className="absolute inset-0 h-full w-full" aria-hidden>
                  <path
                    d="M60 6c22 0 44 10 48 30 4 21-12 44-38 47C44 86 16 76 10 54 4 33 25 6 60 6z"
                    fill={room.blobFill}
                    opacity="0.55"
                  />
                </svg>
                <span className="room-wobble absolute inset-0 block origin-bottom">{room.art}</span>
              </span>

              <span className="mt-2 block text-center">
                <span className="block text-sm font-bold text-slate-900 transition group-hover:text-[var(--brand-blue)]">
                  {room.label}
                </span>
                <span className="mt-0.5 block text-[11px] font-semibold" style={{ color: room.accent }}>
                  {room.tagline}
                </span>
                <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 opacity-0 transition duration-300 group-hover:translate-x-0.5 group-hover:opacity-100">
                  Shop the room
                  <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" aria-hidden>
                    <path d="M3 8h9m-3.5-4L13 8l-4.5 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Hand-drawn style room illustrations — flat cartoon, rounded strokes. */

const ART_STROKE = '#334155';

function LivingRoomArt() {
  return (
    <svg viewBox="0 0 120 90" className="h-full w-full" fill="none" aria-hidden>
      {/* floor lamp */}
      <path d="M96 24l10 14H86l10-14z" fill="#fbbf24" stroke={ART_STROKE} strokeWidth="3" strokeLinejoin="round" />
      <path d="M96 38v30m-8 0h16" stroke={ART_STROKE} strokeWidth="3" strokeLinecap="round" />
      {/* sofa */}
      <rect x="12" y="38" width="62" height="18" rx="7" fill="#34d399" stroke={ART_STROKE} strokeWidth="3" />
      <rect x="16" y="50" width="54" height="16" rx="6" fill="#6ee7b7" stroke={ART_STROKE} strokeWidth="3" />
      <rect x="22" y="42" width="18" height="12" rx="5" fill="#fda4af" stroke={ART_STROKE} strokeWidth="2.5" />
      <rect x="46" y="42" width="18" height="12" rx="5" fill="#fcd34d" stroke={ART_STROKE} strokeWidth="2.5" />
      <path d="M20 66v6m46-6v6" stroke={ART_STROKE} strokeWidth="3" strokeLinecap="round" />
      {/* rug */}
      <ellipse cx="52" cy="79" rx="30" ry="4.5" fill="#f9a8d4" opacity="0.7" />
    </svg>
  );
}

function BedroomArt() {
  return (
    <svg viewBox="0 0 120 90" className="h-full w-full" fill="none" aria-hidden>
      {/* moon + zzz */}
      <path d="M92 16a9 9 0 100 14 11 11 0 010-14z" fill="#fcd34d" stroke={ART_STROKE} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M102 32l6-1-5 6 6-1" stroke={ART_STROKE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {/* headboard */}
      <path d="M16 62V32a6 6 0 016-6h4a6 6 0 016 6v10" stroke={ART_STROKE} strokeWidth="3" strokeLinecap="round" fill="#a5b4fc" />
      {/* mattress + blanket */}
      <rect x="16" y="48" width="82" height="18" rx="6" fill="#e0e7ff" stroke={ART_STROKE} strokeWidth="3" />
      <path d="M16 56h50a8 8 0 008-8v0" stroke={ART_STROKE} strokeWidth="3" strokeLinecap="round" fill="#818cf8" fillOpacity="0.9" />
      <rect x="24" y="40" width="20" height="10" rx="4" fill="#ffffff" stroke={ART_STROKE} strokeWidth="2.5" />
      <path d="M20 66v7m76-7v7" stroke={ART_STROKE} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function KitchenArt() {
  return (
    <svg viewBox="0 0 120 90" className="h-full w-full" fill="none" aria-hidden>
      {/* steam */}
      <path d="M50 14c-3 4 3 6 0 10m14-12c-3 4 3 6 0 10" stroke={ART_STROKE} strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      {/* pot */}
      <rect x="34" y="34" width="46" height="26" rx="8" fill="#fb923c" stroke={ART_STROKE} strokeWidth="3" />
      <path d="M34 42h-8m62 0h8" stroke={ART_STROKE} strokeWidth="3" strokeLinecap="round" />
      <path d="M32 30h50" stroke={ART_STROKE} strokeWidth="3" strokeLinecap="round" />
      <circle cx="57" cy="26" r="3.5" fill="#fbbf24" stroke={ART_STROKE} strokeWidth="2.5" />
      {/* smiling face on pot */}
      <circle cx="49" cy="45" r="1.8" fill={ART_STROKE} />
      <circle cx="65" cy="45" r="1.8" fill={ART_STROKE} />
      <path d="M51 51c2 2.5 8 2.5 11 0" stroke={ART_STROKE} strokeWidth="2.5" strokeLinecap="round" />
      {/* stove line */}
      <path d="M24 68h68" stroke={ART_STROKE} strokeWidth="3" strokeLinecap="round" />
      <circle cx="34" cy="74" r="2" fill={ART_STROKE} />
      <circle cx="46" cy="74" r="2" fill={ART_STROKE} />
    </svg>
  );
}

function DecorArt() {
  return (
    <svg viewBox="0 0 120 90" className="h-full w-full" fill="none" aria-hidden>
      {/* frame */}
      <rect x="70" y="18" width="26" height="22" rx="4" fill="#fdf2f8" stroke={ART_STROKE} strokeWidth="3" />
      <path d="M74 34l6-7 5 5 4-4 3 6" stroke="#ec4899" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="92" cy="24" r="2" fill="#fbbf24" />
      {/* plant */}
      <path d="M44 48c-8-2-13-9-13-17 8 0 15 5 16 13" fill="#86efac" stroke={ART_STROKE} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M48 48c1-10 7-18 16-20 1 10-5 18-13 21" fill="#4ade80" stroke={ART_STROKE} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M46 50V36" stroke={ART_STROKE} strokeWidth="2.5" strokeLinecap="round" />
      {/* vase with face */}
      <path d="M36 50h20l-3 22a5 5 0 01-5 4h-4a5 5 0 01-5-4l-3-22z" fill="#f9a8d4" stroke={ART_STROKE} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="43" cy="59" r="1.6" fill={ART_STROKE} />
      <circle cx="50" cy="59" r="1.6" fill={ART_STROKE} />
      <path d="M44 64c1.5 1.5 4 1.5 5.5 0" stroke={ART_STROKE} strokeWidth="2" strokeLinecap="round" />
      <path d="M20 76h76" stroke={ART_STROKE} strokeWidth="3" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
}

function BathArt() {
  return (
    <svg viewBox="0 0 120 90" className="h-full w-full" fill="none" aria-hidden>
      {/* bubbles */}
      <circle cx="44" cy="22" r="4" fill="#e0f2fe" stroke={ART_STROKE} strokeWidth="2" />
      <circle cx="56" cy="14" r="3" fill="#e0f2fe" stroke={ART_STROKE} strokeWidth="2" />
      <circle cx="66" cy="24" r="2.5" fill="#e0f2fe" stroke={ART_STROKE} strokeWidth="2" />
      {/* duck */}
      <path d="M74 32c0-4 3-6 6-6s6 2 6 6c3 0 5 1 5 3l-5 2c0 3-3 5-6 5h-2c-3 0-5-2-4-5v-5z" fill="#fcd34d" stroke={ART_STROKE} strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="81" cy="30" r="1.4" fill={ART_STROKE} />
      {/* tub */}
      <path d="M20 44h80v8c0 10-8 18-18 18H38c-10 0-18-8-18-18v-8z" fill="#7dd3fc" stroke={ART_STROKE} strokeWidth="3" strokeLinejoin="round" />
      <path d="M14 44h92" stroke={ART_STROKE} strokeWidth="3" strokeLinecap="round" />
      <path d="M32 70v6m56-6v6" stroke={ART_STROKE} strokeWidth="3" strokeLinecap="round" />
      {/* faucet */}
      <path d="M28 44V30a6 6 0 016-6h4" stroke={ART_STROKE} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function OutdoorArt() {
  return (
    <svg viewBox="0 0 120 90" className="h-full w-full" fill="none" aria-hidden>
      {/* sun */}
      <circle cx="98" cy="18" r="7" fill="#fcd34d" stroke={ART_STROKE} strokeWidth="2.5" />
      <path d="M98 6v-3m9 15h3m-10 9l2 2" stroke={ART_STROKE} strokeWidth="2" strokeLinecap="round" />
      {/* parasol */}
      <path d="M18 30c8-12 34-12 42 0-14-4-28-4-42 0z" fill="#f472b6" stroke={ART_STROKE} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M39 28v40" stroke={ART_STROKE} strokeWidth="3" strokeLinecap="round" />
      {/* lounge chair */}
      <path d="M52 48l28 14h20" stroke={ART_STROKE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M56 62h40" stroke={ART_STROKE} strokeWidth="3" strokeLinecap="round" />
      <path d="M62 62v10m28-10v10" stroke={ART_STROKE} strokeWidth="3" strokeLinecap="round" />
      <path d="M52 48c6-2 12 0 14 6" stroke="#fb923c" strokeWidth="3" strokeLinecap="round" />
      {/* grass */}
      <path d="M14 76c3-4 5-4 8 0m10 0c3-4 5-4 8 0m64 0c3-4 5-4 8 0" stroke="#65a30d" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Pepperfry-style large category spotlight banners.
 * Uses seller category banners (wide artwork) — distinct from the square
 * department tiles used elsewhere on the page.
 */
export function CategorySpotlightPair() {
  const banners = [
    {
      id: 'furniture',
      eyebrow: 'Bestselling',
      title: 'Furniture for every room',
      subtitle: 'Sofas, tables, storage and more — curated for comfort.',
      href: '/categories/furniture',
      imageSrc: asset('/assets/sellerproductimages/sel_demo_001/categories/furniture/banner.svg'),
      tone: 'blue' as const,
    },
    {
      id: 'kitchen',
      eyebrow: 'Up to 40% off',
      title: 'Kitchen & dining favourites',
      subtitle: 'Cookware, dining sets and everyday essentials.',
      href: '/categories/kitchen-dining',
      imageSrc: asset('/assets/sellerproductimages/sel_demo_001/categories/kitchen-dining/banner.svg'),
      tone: 'accent' as const,
    },
  ];

  return (
    <section aria-label="Category spotlights" className="bg-white">
      <div className="grid gap-4 py-8 lg:grid-cols-2">
        {banners.map((banner) => (
          <Link
            key={banner.id}
            href={banner.href}
            className="group relative min-h-[220px] overflow-hidden rounded-sm shadow-sm ring-1 ring-black/5 sm:min-h-[260px]"
          >
            <MediaImage
              src={banner.imageSrc}
              alt=""
              fill
              className="object-cover transition duration-500 group-hover:scale-[1.03]"
            />
            <div
              className={`absolute inset-0 ${
                banner.tone === 'blue'
                  ? 'bg-gradient-to-r from-[var(--brand-blue)] via-[var(--brand-blue)]/85 to-transparent'
                  : 'bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent'
              }`}
            />
            <div className="relative z-10 flex h-full max-w-md flex-col justify-end p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-accent)]">
                {banner.eyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {banner.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-white/85">{banner.subtitle}</p>
              <span className="mt-4 inline-flex w-fit rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-900 transition group-hover:bg-slate-100">
                Shop now
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/**
 * Occasion / lifestyle journeys — unique from Shop departments.
 * Guides shoppers by life moment, not category browse.
 */
export function ShopByOccasion() {
  const journeys = [
    {
      id: 'new-home',
      eyebrow: 'Starter kit',
      title: 'Moving into a new home',
      subtitle: 'Furniture, kitchen basics and lighting to settle in fast.',
      href: '/categories/furniture',
      cta: 'Build your home',
      imageSrc: asset('/assets/home/occasions/new-home.svg'),
      tone: 'from-[var(--brand-blue)] via-[var(--brand-blue)]/75',
      chip: 'New beginnings',
    },
    {
      id: 'wfh',
      eyebrow: 'Productivity',
      title: 'Work-from-home setup',
      subtitle: 'Desks, lighting and comfort for focused days.',
      href: '/search?q=study%20desk',
      cta: 'Set up your desk',
      imageSrc: asset('/assets/home/occasions/work-from-home.svg'),
      tone: 'from-violet-800 via-violet-800/75',
      chip: 'Focus mode',
    },
    {
      id: 'festive',
      eyebrow: 'Celebrate',
      title: 'Festive & spiritual corner',
      subtitle: 'Warm lighting, décor and thoughtful essentials.',
      href: '/search?q=spiritual',
      cta: 'Shop the look',
      imageSrc: asset('/assets/home/occasions/festive.svg'),
      tone: 'from-orange-800 via-orange-800/70',
      chip: 'Celebrate',
    },
    {
      id: 'kids',
      eyebrow: 'Family',
      title: 'Kids’ play & study',
      subtitle: 'Colourful finds for learning, play and rest.',
      href: '/search?q=kids',
      cta: 'Explore kids',
      imageSrc: asset('/assets/home/occasions/kids-corner.svg'),
      tone: 'from-rose-700 via-rose-700/75',
      chip: 'Family fun',
    },
  ] as const;

  return (
    <section aria-labelledby="occasion-heading" className="relative overflow-hidden">
      {/* Festive cartoon backdrop */}
      <div className="absolute inset-0" aria-hidden>
        <MediaImage
          src={asset('/assets/home/occasions/occasion-bg.svg')}
          alt=""
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-white/35" />
      </div>

      {/* Floating cartoon accents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <span className="occasion-float absolute left-[6%] top-8 h-4 w-4 rounded-full bg-rose-400/80" />
        <span className="occasion-float-delay absolute right-[10%] top-14 h-3 w-3 rounded-full bg-sky-400/80" />
        <span className="occasion-float absolute bottom-10 left-[18%] h-3.5 w-3.5 rounded-full bg-amber-400/80" />
        <span className="occasion-float-delay absolute bottom-16 right-[22%] h-4 w-4 rounded-full bg-violet-400/70" />
        <span className="occasion-float absolute left-[48%] top-6 text-lg text-amber-400/80 opacity-80">✦</span>
        <span className="occasion-float-delay absolute right-[40%] bottom-8 text-base text-rose-400/70 opacity-70">★</span>
      </div>

      <div className="relative z-10 py-10 sm:py-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl rounded-2xl bg-white/75 px-4 py-3 shadow-sm ring-1 ring-white/80 backdrop-blur-sm sm:px-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-accent)]">
              Curated for real life
            </p>
            <h2 id="occasion-heading" className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Shop by occasion
            </h2>
            <p className="mt-1.5 text-sm leading-6 text-slate-600">
              Not sure where to start? Pick a moment — we&apos;ll guide the rest.
            </p>
          </div>
          <Link
            href="/deals"
            className="inline-flex items-center rounded-full bg-white/90 px-4 py-2 text-sm font-bold text-[var(--brand-link)] shadow-sm ring-1 ring-black/5 transition hover:bg-white hover:text-[var(--brand-blue)]"
          >
            Browse deals →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {journeys.map((journey) => (
            <Link
              key={journey.id}
              href={journey.href}
              className="group relative min-h-[230px] overflow-hidden rounded-2xl shadow-[0_12px_30px_rgba(15,23,42,0.12)] ring-2 ring-white/80 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.18)] sm:min-h-[250px]"
            >
              <MediaImage
                src={journey.imageSrc}
                alt=""
                fill
                className="object-cover transition duration-500 group-hover:scale-[1.05]"
              />
              <div className={`absolute inset-0 bg-gradient-to-r ${journey.tone} to-transparent`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

              <div className="relative z-10 flex h-full max-w-md flex-col justify-between p-5 sm:p-6">
                <span className="inline-flex w-fit rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-slate-800 shadow-sm">
                  {journey.chip}
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--brand-accent)]">
                    {journey.eyebrow}
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {journey.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-white/90">{journey.subtitle}</p>
                  <span className="mt-4 inline-flex w-fit items-center rounded-full bg-[var(--brand-accent)] px-4 py-2 text-sm font-bold text-white transition group-hover:bg-[var(--brand-accent-dark)]">
                    {journey.cta}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Compact “New on Eythal” micro-launch — fills gap before help section */
const MICRO_LAUNCH_SLUGS = [
  'ceramic-planter',
  'cozy-pet-bed',
  'brass-pendant-lamp',
  'yoga-mat-pro',
  'spa-towel-set',
  'memory-foam-mattress',
  'oak-coffee-table',
  'ceramic-dinner-set',
  'wireless-headphones',
  'usb-c-hub',
] as const;

function pickMicroLaunchProducts(products: ProductItem[]): ProductItem[] {
  const bySlug = new Map(products.map((product) => [product.slug, product]));
  const picked: ProductItem[] = [];

  for (const slug of MICRO_LAUNCH_SLUGS) {
    const product = bySlug.get(slug);
    if (product) picked.push(product);
  }

  if (picked.length < 6) {
    for (const product of products) {
      if (!picked.some((item) => item.id === product.id)) {
        picked.push(product);
      }
      if (picked.length >= 10) break;
    }
  }

  return picked.slice(0, 10);
}

export function NewOnEythalRow({ products }: { products: ProductItem[] }) {
  const items = pickMicroLaunchProducts(products);
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="new-on-eythal-heading" className="bg-white">
      <div className="border-y border-slate-100 px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <span className="rounded bg-[var(--brand-accent)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
              New
            </span>
            <h2 id="new-on-eythal-heading" className="text-sm font-bold text-slate-900 sm:text-base">
              New on {BRAND_NAME}
            </h2>
            <span className="text-xs text-slate-500">Fresh picks just landed</span>
          </div>
          <Link
            href="/deals"
            className="shrink-0 text-xs font-semibold text-[var(--brand-link)] hover:underline"
          >
            See all →
          </Link>
        </div>

        <ul
          aria-label="New on Eythal"
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5 xl:grid-cols-10"
        >
          {items.map((product) => (
            <li key={product.id} className="min-w-0">
              <Link href={product.href} className="group block h-full">
                <div className="relative aspect-square overflow-hidden rounded-lg bg-slate-50 ring-1 ring-slate-100 transition group-hover:ring-[var(--brand-accent)]">
                  <span className="absolute left-1.5 top-1.5 z-10 rounded bg-[var(--brand-blue)] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
                    New
                  </span>
                  <MediaImage
                    src={product.imageSrc}
                    alt={product.title}
                    fill
                    className="object-contain p-2.5 transition duration-300 group-hover:scale-105 sm:p-3"
                  />
                </div>
                <p className="mt-2 line-clamp-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                  {product.brand}
                </p>
                <h3 className="line-clamp-2 min-h-[2.25rem] text-xs font-semibold leading-snug text-slate-900 group-hover:text-[var(--brand-blue)]">
                  {product.title}
                </h3>
                <p className="mt-0.5 text-sm font-bold text-slate-900">{product.priceLabel}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Support shortcuts — icon cards with clearer hierarchy */
export function HelpQuickLinks() {
  const links = [
    {
      href: '/help',
      title: 'Help centre',
      detail: 'Orders, returns & FAQs',
      icon: 'help' as const,
    },
    {
      href: '/account/orders',
      title: 'Track your order',
      detail: 'Live delivery updates',
      icon: 'track' as const,
    },
    {
      href: '/help?policy=returns-policy',
      title: 'Easy returns',
      detail: 'Hassle-free within 15 days',
      icon: 'returns' as const,
    },
    {
      href: '/contact',
      title: 'Contact Eythal',
      detail: `Talk to ${BRAND_NAME} support`,
      icon: 'contact' as const,
    },
  ];

  return (
    <section aria-labelledby="help-links-heading" className="bg-[var(--surface-muted)]">
      <div className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-blue)]">
              We&apos;re here for you
            </p>
            <h2 id="help-links-heading" className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
              Need a hand?
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Quick answers for orders, returns, and account help
            </p>
          </div>
          <Link
            href="/help"
            className="text-sm font-semibold text-[var(--brand-link)] hover:underline"
          >
            Visit help centre
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex items-start gap-3.5 rounded-sm bg-white p-4 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md hover:ring-[var(--brand-blue)]/25"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--brand-blue)]/10 text-[var(--brand-blue)] transition group-hover:bg-[var(--brand-blue)] group-hover:text-white">
                <HelpIcon name={link.icon} />
              </span>
              <span className="min-w-0">
                <span className="block font-bold text-slate-900 group-hover:text-[var(--brand-blue)]">
                  {link.title}
                </span>
                <span className="mt-0.5 block text-sm leading-5 text-slate-600">{link.detail}</span>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand-link)] opacity-0 transition group-hover:opacity-100">
                  Open
                  <span aria-hidden>→</span>
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function HelpIcon({ name }: { name: 'help' | 'track' | 'returns' | 'contact' }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  if (name === 'track') {
    return (
      <svg {...common}>
        <path d="M3 7h11v10H3z" />
        <path d="M14 10h4l3 3v4h-7" />
        <circle cx="7" cy="18" r="1.5" />
        <circle cx="17" cy="18" r="1.5" />
      </svg>
    );
  }
  if (name === 'returns') {
    return (
      <svg {...common}>
        <path d="M3 12a9 9 0 1 0 3-6.7" />
        <path d="M3 4v5h5" />
      </svg>
    );
  }
  if (name === 'contact') {
    return (
      <svg {...common}>
        <path d="M4 6h16v12H4z" />
        <path d="M4 7l8 6 8-6" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1.9-1.1 1.8" />
      <circle cx="12" cy="17" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}
