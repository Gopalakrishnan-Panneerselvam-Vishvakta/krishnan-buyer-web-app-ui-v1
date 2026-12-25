import Link from 'next/link';
import type { ReactNode } from 'react';
import { ScrollCarousel } from '@/components/commerce/ScrollCarousel';
import { MediaImage } from '@/components/media/MediaImage';
import { BRAND_NAME, COMPANY_NAME } from '@/config/brand';
import { resolveMediaUrl } from '@/lib/assets';
import type {
  DealCardView,
  FeaturedCategoryView,
  NewArrivalView,
} from '@/lib/bff/catalogue/types';
import { firstNameFromDisplay, type HomeMemberContext } from '@/features/home/types';
import { HeroStoryGrid, type ResolvedHeroSlide, type ResolvedSideDeal } from './HeroCarousel';

export function HeroSection({
  slides,
  sideDeals,
}: {
  slides: ResolvedHeroSlide[];
  sideDeals: ResolvedSideDeal[];
}) {
  return <HeroStoryGrid slides={slides} sideDeals={sideDeals} />;
}

/** Amazon-style overlapping white merchandising cards under the hero */
export function ShopCardsGrid({
  categories,
  deals,
  member = null,
}: {
  categories: Array<FeaturedCategoryView & { imageSrc: string }>;
  deals: Array<DealCardView & { imageSrc: string }>;
  member?: HomeMemberContext | null;
}) {
  const cards = [
    {
      id: 'card-deals',
      title: 'Today\'s deals',
      href: '/deals',
      items: deals.slice(0, 4).map((d) => ({
        href: d.href,
        imageSrc: d.imageSrc,
        label: d.title,
      })),
    },
    {
      id: 'card-cats-a',
      title: 'Shop by department',
      href: '/categories',
      items: categories.slice(0, 4).map((c) => ({
        href: c.path,
        imageSrc: c.imageSrc,
        label: c.name,
      })),
    },
    {
      id: 'card-cats-b',
      title: 'Refresh your home',
      href: '/categories/furniture',
      items: categories.slice(4, 8).map((c) => ({
        href: c.path,
        imageSrc: c.imageSrc,
        label: c.name,
      })),
    },
    {
      id: 'card-signin',
      title: 'Sign in for the best experience',
      href: '/login',
      items: [] as Array<{ href: string; imageSrc: string; label: string }>,
    },
  ];

  return (
    <section aria-label="Featured shopping cards" className="relative z-10 -mt-6 bg-transparent lg:-mt-10">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) =>
          card.id === 'card-signin' ? (
            member ? (
              <PremiumMemberCard key={card.id} member={member} />
            ) : (
              <PremiumSignInCard key={card.id} />
            )
          ) : (
            <article
              key={card.id}
              className="flex flex-col rounded-sm bg-white p-4 shadow-sm ring-1 ring-black/5"
            >
              <h2 className="text-lg font-bold leading-snug text-slate-900">{card.title}</h2>
              <div className="mt-3 grid flex-1 grid-cols-2 gap-3">
                {card.items.map((item) => (
                  <Link key={item.href + item.label} href={item.href} className="group block">
                    <span className="relative block aspect-square overflow-hidden rounded-sm bg-[var(--surface-muted)]">
                      <MediaImage
                        src={item.imageSrc}
                        alt=""
                        fill
                        className="object-cover transition group-hover:scale-105"
                      />
                    </span>
                    <span className="mt-1.5 block truncate text-xs text-slate-700 group-hover:text-[var(--brand-link)] group-hover:underline">
                      {item.label}
                    </span>
                  </Link>
                ))}
              </div>
              <Link
                href={card.href}
                className="mt-4 text-sm font-semibold text-[var(--brand-link)] hover:underline"
              >
                See more
              </Link>
            </article>
          ),
        )}
      </div>
    </section>
  );
}

function PremiumCardShell({ children }: { children: ReactNode }) {
  return (
    <article className="relative flex min-h-full flex-col overflow-hidden rounded-sm bg-gradient-to-br from-slate-900 via-[var(--brand-blue)] to-[#0c3d6e] p-4 text-white shadow-md ring-1 ring-slate-900/10">
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[var(--brand-accent)]/20 blur-2xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-12 left-1/4 h-32 w-32 rounded-full bg-white/10 blur-2xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(135deg, transparent 40%, white 41%, white 42%, transparent 43%), linear-gradient(45deg, transparent 48%, white 49%, white 50%, transparent 51%)',
          backgroundSize: '24px 24px',
        }}
        aria-hidden
      />
      <div className="relative z-10 flex flex-1 flex-col">{children}</div>
    </article>
  );
}

function PremiumSignInCard() {
  const perks = [
    { label: 'Member deals', detail: 'Private offers', glyph: '◆' },
    { label: 'Track orders', detail: 'Live updates', glyph: '◎' },
    { label: 'Wishlist', detail: 'Save favourites', glyph: '♥' },
    { label: 'Fast checkout', detail: 'Fewer steps', glyph: '→' },
  ] as const;

  return (
    <PremiumCardShell>
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--brand-accent)]">
        {BRAND_NAME} members
      </p>
      <h2 className="mt-1.5 text-lg font-bold leading-snug tracking-tight text-white">
        Sign in for the best experience
      </h2>
      <p className="mt-2 text-xs leading-5 text-white/75">
        Unlock personalised shopping — deals, tracking, and faster checkout in one place.
      </p>

      <div className="mt-4 grid flex-1 grid-cols-2 gap-2">
        {perks.map((perk) => (
          <div
            key={perk.label}
            className="rounded-lg border border-white/10 bg-white/10 px-2.5 py-2.5 backdrop-blur-sm transition hover:bg-white/15"
          >
            <span className="text-sm font-semibold text-[var(--brand-accent)]" aria-hidden>
              {perk.glyph}
            </span>
            <p className="mt-1 text-[11px] font-bold leading-tight text-white">{perk.label}</p>
            <p className="mt-0.5 text-[10px] text-white/60">{perk.detail}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 space-y-2">
        <Link
          href="/login"
          className="inline-flex w-full items-center justify-center rounded-full bg-[var(--brand-accent)] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[var(--brand-accent-dark)]"
        >
          Sign in securely
        </Link>
        <Link
          href="/account"
          className="inline-flex w-full items-center justify-center rounded-full border border-white/25 bg-white/5 px-4 py-2 text-xs font-semibold text-white/90 transition hover:bg-white/10"
        >
          Create free account
        </Link>
      </div>
    </PremiumCardShell>
  );
}

function PremiumMemberCard({ member }: { member: HomeMemberContext }) {
  const name = firstNameFromDisplay(member.displayName);
  const actions = [
    {
      href: '/account/orders',
      label: 'Orders',
      detail: member.hasActiveOrder ? 'Track now' : member.orderCount > 0 ? 'View history' : 'Shop first',
      glyph: '◎',
    },
    {
      href: '/account/wishlist',
      label: 'Wishlist',
      detail: member.wishlistCount > 0 ? `${member.wishlistCount} saved` : 'Save favourites',
      glyph: '♥',
    },
    {
      href: '/deals',
      label: 'Member deals',
      detail: 'Private offers',
      glyph: '◆',
    },
    {
      href: '/checkout',
      label: 'Checkout',
      detail: 'Fewer steps',
      glyph: '→',
    },
  ] as const;

  return (
    <PremiumCardShell>
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--brand-accent)]">
        {BRAND_NAME} members
      </p>
      <h2 className="mt-1.5 text-lg font-bold leading-snug tracking-tight text-white">
        You&apos;re in, {name}
      </h2>
      <p className="mt-2 text-xs leading-5 text-white/75">
        Your deals, orders, and favourites are ready — pick up right where you left off.
      </p>

      <div className="mt-4 grid flex-1 grid-cols-2 gap-2">
        {actions.map((action) => (
          <Link
            key={action.label}
            href={action.href}
            className="rounded-lg border border-white/10 bg-white/10 px-2.5 py-2.5 backdrop-blur-sm transition hover:bg-white/15"
          >
            <span className="text-sm font-semibold text-[var(--brand-accent)]" aria-hidden>
              {action.glyph}
            </span>
            <p className="mt-1 text-[11px] font-bold leading-tight text-white">{action.label}</p>
            <p className="mt-0.5 text-[10px] text-white/60">{action.detail}</p>
          </Link>
        ))}
      </div>

      <div className="mt-4 space-y-2">
        <Link
          href="/account"
          className="inline-flex w-full items-center justify-center rounded-full bg-[var(--brand-accent)] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[var(--brand-accent-dark)]"
        >
          Go to your account
        </Link>
        <Link
          href="/deals"
          className="inline-flex w-full items-center justify-center rounded-full border border-white/25 bg-white/5 px-4 py-2 text-xs font-semibold text-white/90 transition hover:bg-white/10"
        >
          Browse member deals
        </Link>
      </div>
    </PremiumCardShell>
  );
}

/** Pastel "gift wrap" frames cycled across the deal cards. */
const DEAL_CARD_TONES = [
  {
    frame: 'bg-gradient-to-br from-rose-50 via-white to-amber-50',
    ring: 'ring-rose-100',
    badge: 'bg-rose-600',
    accent: '#e11d48',
    hint: 'text-rose-600',
  },
  {
    frame: 'bg-gradient-to-br from-emerald-50 via-white to-teal-50',
    ring: 'ring-emerald-100',
    badge: 'bg-emerald-600',
    accent: '#059669',
    hint: 'text-emerald-600',
  },
  {
    frame: 'bg-gradient-to-br from-sky-50 via-white to-indigo-50',
    ring: 'ring-sky-100',
    badge: 'bg-sky-600',
    accent: '#0284c7',
    hint: 'text-sky-600',
  },
] as const;

export function DealCardsRow({
  deals,
}: {
  deals: Array<DealCardView & { imageSrc: string }>;
}) {
  return (
    <section aria-labelledby="deals-heading" className="bg-[var(--surface-muted)]">
      <div className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-accent)]">
              Happy prices, happier homes
            </p>
            <h2 id="deals-heading" className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
              Top deals for you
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
          </div>
          <Link href="/deals" className="text-sm font-semibold text-[var(--brand-link)] hover:underline">
            See all deals
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {deals.map((deal, index) => {
            const tone = DEAL_CARD_TONES[index % DEAL_CARD_TONES.length]!;
            return (
              <Link
                key={deal.id}
                href={deal.href}
                className={`group relative overflow-hidden rounded-3xl ${tone.frame} p-3 shadow-sm ring-1 ${tone.ring} transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_30px_rgba(15,23,42,0.12)]`}
              >
                {/* drifting sparkle accents */}
                <span
                  className={`pointer-events-none absolute right-4 top-4 z-10 text-sm font-bold ${index % 2 === 0 ? 'room-drift' : 'room-drift-delay'}`}
                  style={{ color: tone.accent }}
                  aria-hidden
                >
                  ✦
                </span>
                <span
                  className={`pointer-events-none absolute bottom-5 right-6 h-2 w-2 rounded-full opacity-60 ${index % 2 === 0 ? 'room-drift-delay' : 'room-drift'}`}
                  style={{ backgroundColor: tone.accent }}
                  aria-hidden
                />

                <div className="relative h-40 overflow-hidden rounded-2xl bg-slate-100 ring-1 ring-black/5">
                  <MediaImage
                    src={deal.imageSrc}
                    alt=""
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.05] group-hover:rotate-1"
                  />
                  <span
                    className={`absolute left-3 top-3 -rotate-3 rounded-full ${tone.badge} px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-sm transition duration-300 group-hover:rotate-0`}
                  >
                    {deal.badge}
                  </span>
                </div>
                <div className="px-2 pb-2 pt-3.5">
                  <h3 className="text-base font-bold text-slate-900 transition group-hover:text-[var(--brand-blue)]">
                    {deal.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{deal.subtitle}</p>
                  <span
                    className={`mt-2 inline-flex items-center gap-1 text-xs font-bold ${tone.hint} opacity-0 transition duration-300 group-hover:translate-x-0.5 group-hover:opacity-100`}
                  >
                    Grab the deal
                    <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" aria-hidden>
                      <path
                        d="M3 8h9m-3.5-4L13 8l-4.5 4"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function DepartmentStrip() {
  const departments = [
    { id: 'furniture', name: 'Furniture', href: '/categories/furniture', icon: 'furniture' },
    { id: 'kitchen', name: 'Kitchen & Dining', href: '/categories/kitchen-dining', icon: 'kitchen-dining' },
    { id: 'appliances', name: 'Home Appliances', href: '/categories/home-appliances', icon: 'home-appliances' },
    { id: 'decor', name: 'Home Decor', href: '/categories/home-decor', icon: 'home-decor' },
    { id: 'bath', name: 'Bath & Bathroom', href: '/categories/bath-bathroom', icon: 'bath-bathroom' },
    { id: 'beds', name: 'Beds & Mattresses', href: '/categories/beds-mattresses', icon: 'beds-mattresses' },
    { id: 'lighting', name: 'Lighting', href: '/categories/lighting', icon: 'lighting' },
    { id: 'furnishings', name: 'Furnishings', href: '/search?q=furnishings', icon: 'furnishings' },
    { id: 'outdoor', name: 'Outdoor & Garden', href: '/categories/outdoor-garden', icon: 'outdoor-garden' },
    { id: 'sports', name: 'Sports & Fitness', href: '/categories/sports-fitness', icon: 'sports-fitness' },
    { id: 'pets', name: 'Pet Supplies', href: '/categories/pet-supplies', icon: 'pet-supplies' },
    { id: 'kids', name: 'Kids', href: '/search?q=kids', icon: 'kids' },
    { id: 'spiritual', name: 'Spiritual', href: '/search?q=spiritual', icon: 'spiritual' },
    { id: 'stationery', name: 'Stationery', href: '/search?q=stationery', icon: 'stationery' },
  ] as const;

  return (
    <section aria-labelledby="departments-heading" className="bg-[var(--surface-muted)]">
      <div className="py-8">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-accent)]">
              Browse by category
            </p>
            <h2 id="departments-heading" className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
              Shop departments
            </h2>
            <p className="mt-1 text-sm text-slate-600">Everything for home, lifestyle & everyday living</p>
          </div>
          <Link href="/categories" className="text-sm font-semibold text-[var(--brand-link)] hover:underline">
            See all
          </Link>
        </div>

        <div className="rounded-sm bg-white p-4 shadow-sm ring-1 ring-black/5 sm:p-5">
          <ScrollCarousel ariaLabel="Shop departments">
            {departments.map((department) => (
              <Link
                key={department.id}
                href={department.href}
                role="listitem"
                className="group flex w-[108px] shrink-0 flex-col items-center gap-2.5 text-center sm:w-[118px]"
              >
                <span className="relative h-[92px] w-[92px] overflow-hidden rounded-[1.75rem] bg-white shadow-[0_8px_20px_rgba(15,23,42,0.08)] ring-2 ring-slate-100 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_14px_28px_rgba(10,90,168,0.18)] group-hover:ring-[var(--brand-accent)] sm:h-[100px] sm:w-[100px]">
                  <MediaImage
                    src={resolveMediaUrl(`/assets/home/department-cartoon/${department.icon}.svg`)}
                    alt=""
                    fill
                    className="object-cover transition duration-300 group-hover:scale-110"
                  />
                </span>
                <span className="line-clamp-2 min-h-[2.4rem] text-xs font-bold leading-snug text-slate-800 group-hover:text-[var(--brand-blue)]">
                  {department.name}
                </span>
              </Link>
            ))}
          </ScrollCarousel>
        </div>
      </div>
    </section>
  );
}

export function NewArrivalsRow({
  products,
}: {
  products: Array<NewArrivalView & { imageSrc: string }>;
}) {
  if (products.length === 0) return null;

  const interestTags = [...new Set(products.map((p) => p.brand))].slice(0, 4);
  const previewProducts = products.slice(0, 4);

  return (
    <section aria-labelledby="picks-heading" className="bg-[var(--surface-muted)]">
      <div className="py-8">
        <div className="relative mb-4 overflow-hidden rounded-sm bg-white px-4 py-4 shadow-sm ring-1 ring-black/5 sm:px-5 sm:py-5">
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-[var(--brand-blue)]/8 via-transparent to-transparent"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[var(--brand-blue)]/10 blur-2xl"
            aria-hidden
          />

          <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0 shrink-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-indigo-700 ring-1 ring-indigo-100">
                  <BrowseSparkleIcon small />
                  Picked for you
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-accent)]">
                  Personalized on {BRAND_NAME}
                </span>
              </div>
              <h2
                id="picks-heading"
                className="mt-2 flex items-center gap-2 text-xl font-bold text-slate-900 sm:text-2xl"
              >
                <BrowseEyeIcon />
                Inspired by your browsing
              </h2>
              <p className="mt-1 text-sm text-slate-600">Fresh arrivals from trusted sellers</p>
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-3 lg:max-w-2xl lg:px-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
                Because you viewed
              </p>
              <div className="flex flex-wrap gap-2">
                {interestTags.map((brand) => (
                  <span
                    key={brand}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[var(--surface-muted)] px-3 py-1.5 text-xs font-semibold text-slate-800"
                  >
                    <span className="text-[var(--brand-accent)]" aria-hidden>
                      ✦
                    </span>
                    {brand}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex -space-x-2">
                  {previewProducts.map((product) => (
                    <Link
                      key={`preview-${product.id}`}
                      href={product.href}
                      className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-white bg-slate-100 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:ring-[var(--brand-accent)]"
                      title={product.title}
                    >
                      <MediaImage
                        src={product.imageSrc}
                        alt=""
                        fill
                        className="object-contain p-1"
                      />
                    </Link>
                  ))}
                  {products.length > previewProducts.length ? (
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[var(--brand-blue)] text-[10px] font-bold text-white shadow-sm ring-1 ring-slate-200">
                      +{products.length - previewProducts.length}
                    </span>
                  ) : null}
                </div>
                <p className="text-xs text-slate-500">
                  <span className="font-semibold text-[var(--brand-blue)]">{products.length} picks</span>{' '}
                  matched to your recent interests
                </p>
              </div>
            </div>

            <Link
              href="/deals"
              className="inline-flex shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[var(--brand-link)] shadow-sm transition hover:border-[var(--brand-accent)] hover:bg-[var(--surface-muted)]"
            >
              Shop more →
            </Link>
          </div>
        </div>
        <ScrollCarousel ariaLabel="Recommended products" className="rounded-sm bg-white p-4 shadow-sm ring-1 ring-black/5">
          {products.map((product) => (
            <Link
              key={product.id}
              href={product.href}
              role="listitem"
              className="group w-[200px] shrink-0 sm:w-[220px]"
            >
              <div className="relative aspect-square overflow-hidden rounded-sm bg-slate-50">
                <MediaImage
                  src={product.imageSrc}
                  alt={product.title}
                  fill
                  className="object-contain p-4 transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="mt-3 space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  {product.brand}
                </p>
                <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-medium leading-5 text-[var(--brand-link)] group-hover:underline">
                  {product.title}
                </h3>
                <p className="text-lg font-bold text-slate-900">{product.priceLabel}</p>
                <p className="text-xs font-medium text-emerald-700">In stock · Free delivery eligible</p>
              </div>
            </Link>
          ))}
        </ScrollCarousel>
      </div>
    </section>
  );
}

function BrowseSparkleIcon({ small = false }: { small?: boolean }) {
  const size = small ? 12 : 16;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2l1.4 4.6L18 8l-4.6 1.4L12 14l-1.4-4.6L6 8l4.6-1.4L12 2zm7 9l.8 2.6L22 14l-2.2.4L19 17l-.8-2.6L16 14l2.2-.4L19 11zm-14 3l.7 2.3L8 17l-2.3.3L5 20l-.7-2.3L2 17l2.3-.3L5 14z" />
    </svg>
  );
}

function BrowseEyeIcon() {
  return (
    <span
      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[var(--brand-blue)] to-indigo-500 text-white shadow-sm"
      aria-hidden
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
        <circle cx="12" cy="12" r="3" fill="currentColor" stroke="none" />
      </svg>
    </span>
  );
}

export function SavingsBand({ member = null }: { member?: HomeMemberContext | null }) {
  if (member) {
    return <MemberWelcomeBand member={member} />;
  }

  const joys = [
    {
      title: 'Little surprises',
      detail: 'Member-only deals tucked just for you',
      accent: 'bg-rose-100 text-rose-700 ring-rose-200',
      glyph: '♥',
    },
    {
      title: 'Always in the loop',
      detail: 'Live order tracking, zero guessing',
      accent: 'bg-sky-100 text-sky-700 ring-sky-200',
      glyph: '◎',
    },
    {
      title: 'Save what you love',
      detail: 'Wishlist picks waiting when you return',
      accent: 'bg-amber-100 text-amber-800 ring-amber-200',
      glyph: '★',
    },
    {
      title: 'Checkout in a breeze',
      detail: 'Faster pays, fewer taps, happier you',
      accent: 'bg-teal-100 text-teal-800 ring-teal-200',
      glyph: '✓',
    },
  ] as const;

  return (
    <section aria-labelledby="member-deals-heading" className="relative overflow-hidden">
      <div
        className="absolute inset-0 bg-gradient-to-br from-rose-50 via-amber-50 to-teal-50"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'radial-gradient(circle at 12% 20%, rgba(251,113,133,0.18) 0 12%, transparent 13%), radial-gradient(circle at 88% 18%, rgba(45,212,191,0.18) 0 10%, transparent 11%), radial-gradient(circle at 70% 80%, rgba(251,191,36,0.2) 0 14%, transparent 15%), radial-gradient(circle at 20% 85%, rgba(56,189,248,0.16) 0 11%, transparent 12%)',
        }}
        aria-hidden
      />

      <div className="relative z-10 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="overflow-hidden rounded-2xl bg-white/80 shadow-[0_16px_40px_rgba(15,23,42,0.08)] ring-1 ring-rose-100/80 backdrop-blur-sm">
          <div className="grid lg:grid-cols-[1.05fr_1.15fr_0.95fr]">
            <div className="flex flex-col justify-center gap-4 p-6 sm:p-8 lg:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--brand-accent)]">
                A little love from {BRAND_NAME}
              </p>
              <h2
                id="member-deals-heading"
                className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
              >
                Come home to happier shopping
              </h2>
              <p className="max-w-md text-sm leading-6 text-slate-600">
                Sign in once — and every visit feels warmer. Personal deals, saved favourites, and
                smoother checkouts made for you.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center rounded-full bg-[var(--brand-accent)] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[var(--brand-accent-dark)]"
                >
                  Sign in &amp; feel the love
                </Link>
                <Link
                  href="/account"
                  className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-[var(--brand-accent)] hover:text-[var(--brand-blue)]"
                >
                  Create free account
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 border-y border-rose-100/80 bg-gradient-to-b from-white/40 to-rose-50/40 p-5 sm:p-6 lg:border-x lg:border-y-0">
              {joys.map((joy) => (
                <div
                  key={joy.title}
                  className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ring-1 ${joy.accent}`}
                    aria-hidden
                  >
                    {joy.glyph}
                  </span>
                  <p className="mt-3 text-sm font-bold text-slate-900">{joy.title}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">{joy.detail}</p>
                </div>
              ))}
            </div>

            <div className="relative min-h-[220px] overflow-hidden bg-gradient-to-br from-rose-100/50 via-amber-50 to-teal-100/60 p-4 sm:min-h-[260px] lg:p-5">
              <div className="relative h-full min-h-[200px] w-full overflow-hidden rounded-2xl ring-1 ring-white/80">
                <MediaImage
                  src={resolveMediaUrl('/assets/home/occasions/members-welcome.svg')}
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>
              <p className="pointer-events-none absolute bottom-6 left-1/2 z-10 w-[85%] -translate-x-1/2 rounded-full bg-white/90 px-3 py-2 text-center text-xs font-semibold text-slate-700 shadow-sm backdrop-blur-sm">
                Free to join · Instant member perks
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MemberWelcomeBand({ member }: { member: HomeMemberContext }) {
  const name = firstNameFromDisplay(member.displayName);
  const actions = [
    {
      href: '/account/orders',
      title: 'Orders',
      detail: member.hasActiveOrder
        ? 'An order is on the move'
        : member.orderCount > 0
          ? 'See your order history'
          : 'Place your first order',
      accent: 'bg-sky-100 text-sky-700 ring-sky-200',
      glyph: '◎',
    },
    {
      href: '/account/wishlist',
      title: 'Wishlist',
      detail:
        member.wishlistCount > 0
          ? `${member.wishlistCount} favourites waiting`
          : 'Save picks for later',
      accent: 'bg-rose-100 text-rose-700 ring-rose-200',
      glyph: '♥',
    },
    {
      href: '/deals',
      title: 'Deals',
      detail: 'Member offers tucked for you',
      accent: 'bg-amber-100 text-amber-800 ring-amber-200',
      glyph: '★',
    },
    {
      href: '/checkout',
      title: 'Checkout',
      detail: 'Faster pays, fewer taps',
      accent: 'bg-teal-100 text-teal-800 ring-teal-200',
      glyph: '✓',
    },
  ] as const;

  const badge =
    member.wishlistCount > 0
      ? `${member.wishlistCount} item${member.wishlistCount === 1 ? '' : 's'} waiting`
      : member.hasActiveOrder
        ? 'Order on the way · Track anytime'
        : `Glad you're here · ${BRAND_NAME} member`;

  return (
    <section aria-labelledby="member-welcome-heading" className="relative overflow-hidden">
      <div
        className="absolute inset-0 bg-gradient-to-br from-rose-50 via-amber-50 to-teal-50"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'radial-gradient(circle at 12% 20%, rgba(251,113,133,0.18) 0 12%, transparent 13%), radial-gradient(circle at 88% 18%, rgba(45,212,191,0.18) 0 10%, transparent 11%), radial-gradient(circle at 70% 80%, rgba(251,191,36,0.2) 0 14%, transparent 15%), radial-gradient(circle at 20% 85%, rgba(56,189,248,0.16) 0 11%, transparent 12%)',
        }}
        aria-hidden
      />

      <div className="relative z-10 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="overflow-hidden rounded-2xl bg-white/80 shadow-[0_16px_40px_rgba(15,23,42,0.08)] ring-1 ring-rose-100/80 backdrop-blur-sm">
          <div className="grid lg:grid-cols-[1.05fr_1.15fr_0.95fr]">
            <div className="flex flex-col justify-center gap-4 p-6 sm:p-8 lg:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--brand-accent)]">
                Welcome back to {BRAND_NAME}
              </p>
              <h2
                id="member-welcome-heading"
                className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
              >
                Glad you&apos;re home, {name}
              </h2>
              <p className="max-w-md text-sm leading-6 text-slate-600">
                Your personal deals, saved favourites, and smoother checkout are ready whenever you
                are.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/account"
                  className="inline-flex items-center justify-center rounded-full bg-[var(--brand-accent)] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[var(--brand-accent-dark)]"
                >
                  Open your account
                </Link>
                <Link
                  href="/deals"
                  className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-[var(--brand-accent)] hover:text-[var(--brand-blue)]"
                >
                  Continue shopping
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 border-y border-rose-100/80 bg-gradient-to-b from-white/40 to-rose-50/40 p-5 sm:p-6 lg:border-x lg:border-y-0">
              {actions.map((action) => (
                <Link
                  key={action.title}
                  href={action.href}
                  className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ring-1 ${action.accent}`}
                    aria-hidden
                  >
                    {action.glyph}
                  </span>
                  <p className="mt-3 text-sm font-bold text-slate-900">{action.title}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">{action.detail}</p>
                </Link>
              ))}
            </div>

            <div className="relative min-h-[220px] overflow-hidden bg-gradient-to-br from-rose-100/50 via-amber-50 to-teal-100/60 p-4 sm:min-h-[260px] lg:p-5">
              <div className="relative h-full min-h-[200px] w-full overflow-hidden rounded-2xl ring-1 ring-white/80">
                <MediaImage
                  src={resolveMediaUrl('/assets/home/occasions/members-welcome.svg')}
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>
              <p className="pointer-events-none absolute bottom-6 left-1/2 z-10 w-[85%] -translate-x-1/2 rounded-full bg-white/90 px-3 py-2 text-center text-xs font-semibold text-slate-700 shadow-sm backdrop-blur-sm">
                {badge}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Emotional brand story — sits below member band, above footer */
export function EythalStoryBand() {
  const promises = [
    {
      title: 'Curated for real homes',
      detail:
        'Furniture, kitchen, decor and everyday essentials — chosen for how India actually lives, not just what algorithms push.',
      glyph: '⌂',
      accent: 'bg-rose-100 text-rose-700 ring-rose-200',
    },
    {
      title: 'Trusted sellers, honest prices',
      detail:
        'Every product comes from verified partners. Clear pricing, authentic quality, and support that answers like a neighbour would.',
      glyph: '✦',
      accent: 'bg-teal-100 text-teal-800 ring-teal-200',
    },
    {
      title: 'Shopping with heart',
      detail:
        'From wishlists to delivery — we designed Eythal to feel warm, personal, and delightfully simple at every step.',
      glyph: '♥',
      accent: 'bg-amber-100 text-amber-800 ring-amber-200',
    },
  ] as const;

  return (
    <section aria-labelledby="eythal-story-heading" className="relative overflow-hidden bg-white">
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-rose-50/40 via-white to-white"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(circle at 15% 30%, rgba(251,113,133,0.08) 0 18%, transparent 19%), radial-gradient(circle at 85% 25%, rgba(39,189,187,0.08) 0 16%, transparent 17%), radial-gradient(circle at 50% 90%, rgba(251,191,36,0.1) 0 20%, transparent 21%)',
        }}
        aria-hidden
      />

      <div className="relative z-10 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-accent)]">
            The {BRAND_NAME} promise
          </p>
          <h2
            id="eythal-story-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            A new kind of ecommerce — built to make you fall in love with home again
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            {BRAND_NAME} is not another endless scroll of deals. It is a defining marketplace for
            life at home — where quality meets care, discovery feels inspiring, and every order
            carries the warmth of a brand that genuinely wants you to love what you bring home.
          </p>
          <p className="mx-auto mt-3 max-w-xl text-sm font-medium text-[var(--brand-blue)]">
            Proudly crafted in India by {COMPANY_NAME}.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {promises.map((promise) => (
            <div
              key={promise.title}
              className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <span
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-base font-bold ring-1 ${promise.accent}`}
                aria-hidden
              >
                {promise.glyph}
              </span>
              <h3 className="mt-4 text-base font-bold text-slate-900">{promise.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{promise.detail}</p>
            </div>
          ))}
        </div>

        <blockquote className="mx-auto mt-10 max-w-3xl rounded-2xl border border-slate-100 bg-gradient-to-r from-rose-50/80 via-white to-teal-50/80 px-6 py-5 text-center shadow-sm">
          <p className="text-base font-medium italic leading-7 text-slate-700 sm:text-lg">
            &ldquo;We believe shopping should feel like walking into a home you already love —
            familiar, beautiful, and full of little joys waiting to be discovered.&rdquo;
          </p>
          <footer className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-accent)]">
            — The {BRAND_NAME} team
          </footer>
        </blockquote>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/categories"
            className="inline-flex items-center justify-center rounded-full bg-[var(--brand-blue)] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[var(--brand-blue-dark)]"
          >
            Explore {BRAND_NAME}
          </Link>
          <Link
            href="/deals"
            className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-[var(--brand-accent)] hover:text-[var(--brand-blue)]"
          >
            See today&apos;s picks
          </Link>
        </div>
      </div>
    </section>
  );
}
