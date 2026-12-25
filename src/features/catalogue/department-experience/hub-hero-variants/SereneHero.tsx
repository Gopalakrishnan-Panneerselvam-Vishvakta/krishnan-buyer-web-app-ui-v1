import Link from 'next/link';
import {
  BEDS_L1_CODE,
  BEDS_PREMIUM_DESIGN,
  BEDS_REST_HERO_SIDE_TILES,
  bedsFeelGoodHubEnabled,
} from '../beds/bedsPremiumLock';
import { bedsHubHeroSideUrl } from '../departmentAssets';
import { SHOP_BY_CATEGORIES_INDEX_PATH } from '../departmentLabels';
import type { HeroVariantProps } from './types';

const ctaPrimaryClass =
  'department-hub-hero__cta-primary department-hub-hero__cta-primary--serene inline-flex min-h-9 items-center rounded-full px-5 text-xs font-bold text-white transition hover:bg-[var(--brand-accent-dark)] sm:text-sm sm:min-h-10 sm:px-6';
const ctaSecondaryClass =
  'department-hub-hero__cta-secondary department-hub-hero__cta-secondary--serene inline-flex min-h-9 items-center rounded-full border border-slate-200 bg-white px-5 text-xs font-semibold text-slate-700 transition hover:border-[var(--brand-accent)] hover:bg-sky-50/90 sm:text-sm sm:min-h-10 sm:px-5';

/** Home-aligned rest hero grid — large daybreak banner + two side collection promos. */
function SereneFeelGoodHero({
  theme,
  title,
  subtitle,
  eyebrow,
  ctaLabel,
  exploreHref,
  trustLine,
  hubHeroBg,
  l1Code = BEDS_L1_CODE,
}: HeroVariantProps) {
  return (
    <div
      className="department-hub-hero__rest-grid"
      data-beds-rest-hero-grid
      data-beds-feel-good-section="rest-hero-grid"
    >
      <div className="grid gap-3 lg:grid-cols-[1.55fr_1fr] lg:gap-4">
        <article className="department-hub-hero__rest-main relative min-h-[280px] overflow-hidden rounded-lg bg-sky-100 shadow-sm ring-1 ring-black/5 sm:min-h-[320px] lg:min-h-[380px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={hubHeroBg}
            alt=""
            className="department-hub-hero__rest-main-img absolute inset-0 h-full w-full object-cover object-center"
            decoding="async"
            aria-hidden
          />
          <div className="department-hub-hero__rest-main-veil absolute inset-0" aria-hidden />
          <div className="relative z-10 flex h-full min-h-[280px] flex-col justify-end p-5 sm:min-h-[320px] sm:p-7 lg:min-h-[380px] lg:p-8">
            <p className="department-hub-hero__rest-eyebrow text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-accent)]">
              {eyebrow}
            </p>
            <p className="department-hub-hero__rest-tagline mt-2 text-sm font-semibold text-slate-600">{theme.tagline}</p>
            <h1
              id="department-hero-heading"
              className="department-hub-hero__title department-hub-hero__title--rest mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
            >
              {title}
            </h1>
            <p className="department-hub-hero__subtitle department-hub-hero__subtitle--rest mt-2 max-w-lg text-sm leading-6 text-slate-600 sm:text-base">
              {subtitle}
            </p>
            <p className="department-hub-hero__rest-feeling mt-2 text-sm italic text-sky-600">{theme.departmentFeeling}</p>
            {trustLine ? (
              <p className="department-hub-hero__trust department-hub-hero__trust--rest mt-2 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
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
          {BEDS_REST_HERO_SIDE_TILES.map((tile) => {
            const href = `/categories/${l1Code}/${tile.slug}`;
            const artSrc = bedsHubHeroSideUrl(tile.artAsset);
            return (
              <Link
                key={tile.slug}
                href={href}
                className="department-hub-hero__rest-side group relative min-h-[160px] overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md motion-reduce:transform-none sm:min-h-[170px]"
                data-beds-rest-hero-side={tile.slug}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={artSrc}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:transform-none"
                />
                <div className="department-hub-hero__rest-side-veil absolute inset-0" aria-hidden />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <span className="inline-flex rounded-full bg-[var(--brand-accent)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                    Rest pick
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

/** Legacy centered daybreak banner — kept for non–feel-good serene fallback. */
function SereneLegacyHero({
  theme,
  title,
  subtitle,
  eyebrow,
  ctaLabel,
  exploreHref,
  trustLine,
  hubHeroBg,
}: HeroVariantProps) {
  return (
    <div className="department-hub-hero__dusk relative isolate overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={hubHeroBg}
        alt=""
        className="department-hub-hero__dusk-sky absolute inset-0 h-full w-full object-cover object-center"
        decoding="async"
        aria-hidden
      />
      <div className="department-hub-hero__dusk-veil absolute inset-0" aria-hidden />
      <div className="department-hub-hero__dusk-copy relative z-10 mx-auto flex max-w-2xl flex-col items-center px-4 py-4 text-center sm:px-5 sm:py-5">
        <p className="department-hub-hero__dusk-eyebrow">{eyebrow}</p>
        <p className="department-hub-hero__dusk-tagline mt-1.5">{theme.tagline}</p>
        <h1 id="department-hero-heading" className="department-hub-hero__title department-hub-hero__title--dusk mt-1">
          {title}
        </h1>
        <p className="department-hub-hero__subtitle department-hub-hero__subtitle--dusk mt-1.5 max-w-lg">{subtitle}</p>
        <p className="department-hub-hero__dusk-feeling mt-1">{theme.departmentFeeling}</p>
        {trustLine ? <p className="department-hub-hero__trust department-hub-hero__trust--dusk mt-1.5">{trustLine}</p> : null}
        <div className="department-hub-hero__actions mt-2.5 flex flex-wrap justify-center gap-2">
          <Link href={exploreHref} className={ctaPrimaryClass}>
            {ctaLabel}
          </Link>
          <Link href={SHOP_BY_CATEGORIES_INDEX_PATH} className={ctaSecondaryClass}>
            All departments
          </Link>
        </div>
      </div>
    </div>
  );
}

/** Beds daybreak hero — feel-good v2 grid when lock enabled. */
export function SereneHero(props: HeroVariantProps) {
  if (bedsFeelGoodHubEnabled(props.l1Code ?? '') && BEDS_PREMIUM_DESIGN.feelGoodHub) {
    return <SereneFeelGoodHero {...props} />;
  }
  return <SereneLegacyHero {...props} />;
}
