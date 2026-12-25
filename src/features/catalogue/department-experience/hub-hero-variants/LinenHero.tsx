import Link from 'next/link';
import {
  LIVING_L1_CODE,
  LIVING_PREMIUM_DESIGN,
  LIVING_SPA_HERO_SIDE_TILES,
  livingFeelGoodHubEnabled,
} from '../living/livingPremiumLock';
import { livingHubHeroSideUrl } from '../departmentAssets';
import { SHOP_BY_CATEGORIES_INDEX_PATH } from '../departmentLabels';
import type { HeroVariantProps } from './types';

const ctaPrimaryClass =
  'department-hub-hero__cta-primary department-hub-hero__cta-primary--linen-feel-good inline-flex min-h-9 items-center rounded-full px-5 text-xs font-bold text-white transition hover:bg-[var(--brand-accent-dark)] sm:text-sm sm:min-h-10 sm:px-6';
const ctaSecondaryClass =
  'department-hub-hero__cta-secondary department-hub-hero__cta-secondary--linen-feel-good inline-flex min-h-9 items-center rounded-full border border-slate-200 bg-white px-5 text-xs font-semibold text-slate-700 transition hover:border-[var(--brand-accent)] hover:bg-teal-50/90 sm:text-sm sm:min-h-10 sm:px-5';

/** Home-aligned spa hero grid — large daylight banner + two side collection promos. */
function LinenFeelGoodHero({
  theme,
  title,
  subtitle,
  eyebrow,
  ctaLabel,
  exploreHref,
  trustLine,
  hubHeroBg,
  l1Code = LIVING_L1_CODE,
}: HeroVariantProps) {
  return (
    <div
      className="department-hub-hero__spa-grid"
      data-living-spa-hero-grid
      data-living-feel-good-section="spa-hero-grid"
    >
      <div className="grid gap-3 lg:grid-cols-[1.55fr_1fr] lg:gap-4">
        <article className="department-hub-hero__spa-main relative min-h-[280px] overflow-hidden rounded-lg bg-teal-50 shadow-sm ring-1 ring-black/5 sm:min-h-[320px] lg:min-h-[380px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={hubHeroBg}
            alt=""
            className="department-hub-hero__spa-main-img absolute inset-0 h-full w-full object-cover object-center"
            decoding="async"
            aria-hidden
          />
          <div className="department-hub-hero__spa-main-veil absolute inset-0" aria-hidden />
          <div className="relative z-10 flex h-full min-h-[280px] flex-col justify-end p-5 sm:min-h-[320px] sm:p-7 lg:min-h-[380px] lg:p-8">
            <p className="department-hub-hero__spa-eyebrow text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-accent)]">
              {eyebrow}
            </p>
            <p className="department-hub-hero__spa-tagline mt-2 text-sm font-semibold text-slate-600">{theme.tagline}</p>
            <h1
              id="department-hero-heading"
              className="department-hub-hero__title department-hub-hero__title--spa mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
            >
              {title}
            </h1>
            <p className="department-hub-hero__subtitle department-hub-hero__subtitle--spa mt-2 max-w-lg text-sm leading-6 text-slate-600 sm:text-base">
              {subtitle}
            </p>
            <p className="department-hub-hero__spa-feeling mt-2 text-sm italic text-teal-700">{theme.departmentFeeling}</p>
            {trustLine ? (
              <p className="department-hub-hero__trust department-hub-hero__trust--spa mt-2 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
                {trustLine}
              </p>
            ) : null}
            <div className="department-hub-hero__actions mt-4 flex flex-wrap gap-2">
              <Link href={exploreHref} className={ctaPrimaryClass}>
                {ctaLabel}
              </Link>
              <Link href={SHOP_BY_CATEGORIES_INDEX_PATH} className={ctaSecondaryClass}>
                All departments
              </Link>
            </div>
          </div>
        </article>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:gap-4">
          {LIVING_SPA_HERO_SIDE_TILES.map((tile) => {
            const href = `/categories/${l1Code}/${tile.slug}`;
            const artSrc = livingHubHeroSideUrl(tile.artAsset);
            return (
              <Link
                key={tile.slug}
                href={href}
                className="department-hub-hero__spa-side group relative min-h-[160px] overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md motion-reduce:transform-none sm:min-h-[170px]"
                data-living-spa-hero-side={tile.slug}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={artSrc}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:transform-none"
                />
                <div className="department-hub-hero__spa-side-veil absolute inset-0" aria-hidden />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <span className="inline-flex rounded-full bg-[var(--brand-accent)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                    Spa pick
                  </span>
                  <h2 className="mt-2 text-lg font-bold leading-tight text-white">{tile.title}</h2>
                  <p className="mt-1 line-clamp-2 text-sm text-white/90">{tile.blurb}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/** Legacy floating linen card hero — kept for non–feel-good linen fallback. */
function LinenLegacyHero({
  theme,
  title,
  subtitle,
  eyebrow,
  ctaLabel,
  exploreHref,
  trustLine,
  hubHeroBg,
}: HeroVariantProps) {
  const ctaPrimaryLegacyClass =
    'department-hub-hero__cta-primary department-hub-hero__cta-primary--linen inline-flex min-h-11 items-center rounded-full px-7 text-sm font-bold text-white transition hover:opacity-95';
  const ctaSecondaryLegacyClass =
    'department-hub-hero__cta-secondary department-hub-hero__cta-secondary--linen inline-flex min-h-11 items-center rounded-full border border-teal-200/80 bg-white/70 px-6 text-sm font-semibold text-teal-900 transition hover:bg-white';

  return (
    <div className="department-hub-hero__linen relative isolate overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={hubHeroBg}
        alt=""
        className="department-hub-hero__linen-art absolute inset-0 h-full w-full object-cover object-center"
        decoding="async"
        aria-hidden
      />
      <div className="department-hub-hero__linen-wash absolute inset-0" aria-hidden />
      <div className="relative z-10 flex px-5 py-5 sm:px-10 sm:py-7 lg:px-14">
        <div className="department-hub-hero__linen-card max-w-xl rounded-3xl px-7 py-4 sm:px-9 sm:py-5">
          <p className="department-hub-hero__linen-eyebrow">{eyebrow}</p>
          <p className="department-hub-hero__linen-tagline mt-3" style={{ color: theme.accent }}>
            {theme.tagline}
          </p>
          <h1 id="department-hero-heading" className="department-hub-hero__title department-hub-hero__title--linen mt-3">
            {title}
          </h1>
          <p className="department-hub-hero__subtitle department-hub-hero__subtitle--linen mt-4">{subtitle}</p>
          <p className="department-hub-hero__linen-feeling mt-3">{theme.departmentFeeling}</p>
          {trustLine ? <p className="department-hub-hero__trust department-hub-hero__trust--linen mt-4">{trustLine}</p> : null}
          <div className="department-hub-hero__actions mt-4 flex flex-wrap gap-3">
            <Link href={exploreHref} className={ctaPrimaryLegacyClass} style={{ backgroundColor: theme.accent }}>
              {ctaLabel}
            </Link>
            <Link href={SHOP_BY_CATEGORIES_INDEX_PATH} className={ctaSecondaryLegacyClass}>
              All departments
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Living linen spa — feel-good v2 grid when lock enabled. */
export function LinenHero(props: HeroVariantProps) {
  if (livingFeelGoodHubEnabled(props.l1Code ?? '') && LIVING_PREMIUM_DESIGN.feelGoodHub) {
    return <LinenFeelGoodHero {...props} />;
  }
  return <LinenLegacyHero {...props} />;
}
