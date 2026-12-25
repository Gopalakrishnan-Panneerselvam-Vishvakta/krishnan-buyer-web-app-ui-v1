import Link from 'next/link';
import {
  SPORTS_L1_CODE,
  SPORTS_PREMIUM_DESIGN,
  sportsFeelGoodHubEnabled,
} from '../sports/sportsPremiumLock';
import { SHOP_BY_CATEGORIES_INDEX_PATH } from '../departmentLabels';
import type { HeroVariantProps } from './types';

const ctaPrimaryClass =
  'department-hub-hero__cta-primary department-hub-hero__cta-primary--stadium inline-flex min-h-11 skew-x-[-6deg] items-center px-7 text-sm font-black uppercase tracking-wide text-teal-950 transition hover:opacity-95';
const ctaSecondaryClass =
  'department-hub-hero__cta-secondary department-hub-hero__cta-secondary--stadium inline-flex min-h-11 skew-x-[-6deg] items-center border-2 border-white/40 bg-white/10 px-6 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white/20';

const ctaPrimaryFeelGoodClass =
  'department-hub-hero__cta-primary department-hub-hero__cta-primary--stadium-feel-good inline-flex min-h-9 items-center rounded-full px-5 text-xs font-bold text-white transition hover:bg-[var(--brand-accent-dark)] sm:text-sm sm:min-h-10 sm:px-6';
const ctaSecondaryFeelGoodClass =
  'department-hub-hero__cta-secondary department-hub-hero__cta-secondary--stadium-feel-good inline-flex min-h-9 items-center rounded-full border border-slate-200 bg-white px-5 text-xs font-semibold text-slate-700 transition hover:border-[var(--brand-accent)] hover:bg-teal-50/90 sm:text-sm sm:min-h-10 sm:px-5';

/** Home-aligned warm-up track panorama — bright court art, bottom-left copy (feel-good v2). */
function WarmUpTrackPanoramaFeelGoodHero({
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
    <div
      className="department-hub-hero__warm-up-track-panorama"
      data-sports-warm-up-track-hero
      data-sports-feel-good-section="warm-up-track-hero"
    >
      <article className="department-hub-hero__panorama-main relative min-h-[300px] overflow-hidden rounded-lg bg-teal-50/80 shadow-sm ring-1 ring-black/5 sm:min-h-[340px] lg:min-h-[400px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hubHeroBg}
          alt=""
          className="department-hub-hero__panorama-main-img absolute inset-0 h-full w-full object-cover object-center"
          decoding="async"
          aria-hidden
        />
        <div className="department-hub-hero__panorama-main-veil absolute inset-0" aria-hidden />
        <div className="relative z-10 flex h-full min-h-[300px] flex-col items-start justify-end p-5 text-left sm:min-h-[340px] sm:p-7 lg:min-h-[400px] lg:p-8">
          <p className="department-hub-hero__panorama-eyebrow text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-accent)]">
            {eyebrow}
          </p>
          <p className="department-hub-hero__panorama-tagline mt-2 text-sm font-semibold text-slate-600">
            {theme.tagline}
          </p>
          <h1
            id="department-hero-heading"
            className="department-hub-hero__title department-hub-hero__title--panorama mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
          >
            {title}
          </h1>
          <p className="department-hub-hero__subtitle department-hub-hero__subtitle--panorama mt-2 max-w-lg text-sm leading-6 text-slate-600 sm:text-base">
            {subtitle}
          </p>
          <p className="department-hub-hero__panorama-feeling mt-2 text-sm italic text-teal-900/80">
            {theme.departmentFeeling}
          </p>
          {trustLine ? (
            <p className="department-hub-hero__trust department-hub-hero__trust--panorama mt-2 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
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

/** Sports stadium — diagonal teal→lime split with motion stripes and italic type (legacy). */
function StadiumLegacyHero({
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
    <div className="department-hub-hero__stadium relative isolate overflow-hidden">
      <div className="department-hub-hero__stadium-stripes absolute inset-0" aria-hidden />
      <div className="department-hub-hero__stadium-split relative grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <div className="department-hub-hero__stadium-copy relative z-10 flex flex-col justify-center px-6 py-6 sm:px-10 sm:py-7">
          <p className="department-hub-hero__stadium-eyebrow">{eyebrow}</p>
          <p className="department-hub-hero__stadium-tagline mt-3">{theme.tagline}</p>
          <h1 id="department-hero-heading" className="department-hub-hero__title department-hub-hero__title--stadium mt-3">
            {title}
          </h1>
          <p className="department-hub-hero__subtitle department-hub-hero__subtitle--stadium mt-4 max-w-md">{subtitle}</p>
          <p className="department-hub-hero__stadium-feeling mt-3">{theme.departmentFeeling}</p>
          {trustLine ? (
            <p className="department-hub-hero__trust department-hub-hero__trust--stadium mt-4">{trustLine}</p>
          ) : null}
          <div className="department-hub-hero__actions mt-4 flex flex-wrap gap-3">
            <Link href={exploreHref} className={ctaPrimaryClass}>
              <span className="skew-x-[6deg]">{ctaLabel}</span>
            </Link>
            <Link href={SHOP_BY_CATEGORIES_INDEX_PATH} className={ctaSecondaryClass}>
              <span className="skew-x-[6deg]">All departments</span>
            </Link>
          </div>
        </div>
        <div className="department-hub-hero__stadium-arena relative min-h-[110px] lg:min-h-full" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={hubHeroBg}
            alt=""
            className="department-hub-hero__stadium-art absolute inset-0 h-full w-full object-cover object-center"
            decoding="async"
          />
          <div className="department-hub-hero__stadium-veil absolute inset-0" />
        </div>
      </div>
    </div>
  );
}

/** Sports stadium — feel-good v2 warm-up track panorama when lock enabled. */
export function StadiumHero(props: HeroVariantProps) {
  if (sportsFeelGoodHubEnabled(props.l1Code ?? SPORTS_L1_CODE) && SPORTS_PREMIUM_DESIGN.feelGoodHub) {
    return <WarmUpTrackPanoramaFeelGoodHero {...props} />;
  }
  return <StadiumLegacyHero {...props} />;
}
