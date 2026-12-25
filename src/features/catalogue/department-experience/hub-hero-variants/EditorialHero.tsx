import Link from 'next/link';
import { ceTokens } from '@/features/catalogue/category-experience/tokens';
import {
  FURNITURE_L1_CODE,
  FURNITURE_PREMIUM_DESIGN,
  furnitureFeelGoodHubEnabled,
} from '../furniture/furniturePremiumLock';
import { SHOP_BY_CATEGORIES_INDEX_PATH } from '../departmentLabels';
import { collectionTileBgUrl } from '../departmentAssets';
import type { HeroVariantProps } from './types';

const ctaPrimaryFeelGoodClass =
  'department-hub-hero__cta-primary department-hub-hero__cta-primary--editorial-feel-good inline-flex min-h-9 items-center rounded-full bg-[var(--brand-accent)] px-5 text-xs font-bold text-white transition hover:bg-[var(--brand-accent-dark)] sm:text-sm sm:min-h-10 sm:px-6';
const ctaSecondaryFeelGoodClass =
  'department-hub-hero__cta-secondary department-hub-hero__cta-secondary--editorial-feel-good inline-flex min-h-9 items-center rounded-full border border-slate-200 bg-white px-5 text-xs font-semibold text-slate-700 transition hover:border-[var(--brand-accent)] hover:bg-amber-50/90 sm:text-sm sm:min-h-10 sm:px-5';

/** Home-aligned open-plan room panorama — bright room-flow art, bottom-left copy (feel-good v2). */
function OpenPlanRoomPanoramaFeelGoodHero({
  theme,
  title,
  subtitle,
  eyebrow,
  ctaLabel,
  exploreHref,
  trustLine,
  hubHeroBg,
  heroImageUrl,
}: HeroVariantProps) {
  const featureArt = heroImageUrl ?? hubHeroBg;

  return (
    <div
      className="department-hub-hero__open-plan-panorama"
      data-furniture-open-plan-room-hero
      data-furniture-feel-good-section="open-plan-room-hero"
    >
      <article className="department-hub-hero__room-main relative min-h-[300px] overflow-hidden rounded-lg bg-amber-50/80 shadow-sm ring-1 ring-black/5 sm:min-h-[340px] lg:min-h-[400px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={featureArt}
          alt=""
          className="department-hub-hero__room-main-img absolute inset-0 h-full w-full object-cover object-center"
          decoding="async"
          aria-hidden
        />
        <div className="department-hub-hero__room-main-veil absolute inset-0" aria-hidden />
        <div className="relative z-10 flex h-full min-h-[300px] flex-col items-start justify-end p-5 text-left sm:min-h-[340px] sm:p-7 lg:min-h-[400px] lg:p-8">
          <p className="department-hub-hero__room-eyebrow text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-accent)]">
            {eyebrow}
          </p>
          <p className="department-hub-hero__room-tagline mt-2 text-sm font-semibold text-slate-600">
            {theme.tagline}
          </p>
          <h1
            id="department-hero-heading"
            className="department-hub-hero__title department-hub-hero__title--room mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
          >
            {title}
          </h1>
          <p className="department-hub-hero__subtitle department-hub-hero__subtitle--room mt-2 max-w-lg text-sm leading-6 text-slate-600 sm:text-base">
            {subtitle}
          </p>
          <p className="department-hub-hero__room-feeling mt-2 text-sm italic text-amber-900/80">
            {theme.departmentFeeling}
          </p>
          {trustLine ? (
            <p className="department-hub-hero__trust department-hub-hero__trust--room mt-2 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
              {trustLine}
            </p>
          ) : null}
          <div className="department-hub-hero__actions mt-4 flex flex-wrap gap-2">
            <Link href={exploreHref} className={ctaPrimaryFeelGoodClass}>
              {ctaLabel}
            </Link>
            <Link href={SHOP_BY_CATEGORIES_INDEX_PATH} className={ctaSecondaryFeelGoodClass}>
              All departments
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}

/** Furniture flagship + all non-premium hubs — editorial copy paired with a media spotlight stack. */
function EditorialLegacyHero({
  theme,
  title,
  subtitle,
  eyebrow,
  ctaLabel,
  exploreHref,
  trustLine,
  premium,
  hubHeroBg,
  heroImageUrl,
  l1Code,
  collections,
  quickJump,
}: HeroVariantProps) {
  const ctaPrimaryClass = premium
    ? 'department-hub-hero__cta-primary inline-flex min-h-11 items-center rounded-md px-5 text-sm font-bold text-white transition hover:opacity-95'
    : 'inline-flex min-h-11 items-center rounded-md bg-[var(--brand-blue)] px-5 text-sm font-bold text-white transition hover:bg-[var(--brand-blue-dark)]';
  const ctaSecondaryClass =
    'department-hub-hero__cta-secondary inline-flex min-h-11 items-center rounded-md border border-slate-200/90 bg-white/80 px-5 text-sm font-semibold text-slate-800 transition hover:bg-white';

  const featureArt = heroImageUrl ?? hubHeroBg;
  const dept = l1Code ?? theme.l1Code;
  const spotlights = (collections ?? []).slice(0, 2);

  return (
    <div className="department-hub-hero__grid relative grid gap-5 px-6 py-4 sm:gap-6 sm:px-8 sm:py-5 lg:grid-cols-[1fr_min(360px,42%)] lg:items-stretch">
      <div className="department-hub-hero__copy flex flex-col">
        <p className={ceTokens.eyebrow}>{eyebrow}</p>
        <p className="mt-2 text-sm font-semibold" style={{ color: theme.accent }}>
          {theme.tagline}
        </p>
        <h1 id="department-hero-heading" className={`${ceTokens.pageTitle} department-hub-hero__title mt-3 max-w-2xl`}>
          {title}
        </h1>
        <p className={`${ceTokens.introText} department-hub-hero__subtitle mt-3 max-w-xl`}>{subtitle}</p>
        <p className="department-hub-hero__feeling mt-2 text-sm font-medium text-slate-600">{theme.departmentFeeling}</p>
        {trustLine ? (
          <p className="department-hub-hero__trust mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
            {trustLine}
          </p>
        ) : null}
        <div className="department-hub-hero__actions mt-4 flex flex-wrap gap-3">
          <Link
            href={exploreHref}
            className={ctaPrimaryClass}
            style={premium ? { backgroundColor: theme.accent } : undefined}
          >
            {ctaLabel}
          </Link>
          <Link href={SHOP_BY_CATEGORIES_INDEX_PATH} className={ctaSecondaryClass}>
            All departments
          </Link>
        </div>
        {quickJump ? <div className="department-hub-hero__jump mt-auto pt-4">{quickJump}</div> : null}
      </div>

      <div className="department-hub-hero__media grid gap-3" aria-hidden>
        <Link
          href={exploreHref}
          className="department-hub-hero__media-feature group relative block min-h-[168px] overflow-hidden rounded-2xl ring-1 ring-slate-200/70 shadow-sm sm:min-h-[200px]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={featureArt}
            alt=""
            loading="eager"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(to top, color-mix(in srgb, ${theme.accent} 78%, #0f172a) 0%, color-mix(in srgb, ${theme.accent} 20%, transparent) 46%, transparent 78%)`,
            }}
          />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
            <span className="text-sm font-bold text-white drop-shadow-sm">{theme.tagline}</span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-base font-bold text-slate-900 transition group-hover:bg-white">
              →
            </span>
          </div>
        </Link>

        {spotlights.length > 0 ? (
          <div className="grid grid-cols-2 gap-3">
            {spotlights.map((collection) => (
              <Link
                key={collection.slug}
                href={`/categories/${dept}/${collection.slug}`}
                className="department-hub-hero__media-tile group relative flex min-h-[104px] flex-col justify-end overflow-hidden rounded-xl ring-1 ring-slate-200/70"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={collectionTileBgUrl(dept, collection.slug)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent" />
                <span className="relative z-10 p-2.5 text-xs font-bold leading-tight text-white drop-shadow-sm">
                  {collection.name}
                </span>
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/** Furniture editorial layout — open-plan room panorama when feel-good lock enabled. */
export function EditorialHero(props: HeroVariantProps) {
  if (furnitureFeelGoodHubEnabled(props.l1Code ?? FURNITURE_L1_CODE) && FURNITURE_PREMIUM_DESIGN.feelGoodHub) {
    return <OpenPlanRoomPanoramaFeelGoodHero {...props} />;
  }
  return <EditorialLegacyHero {...props} />;
}
