import Link from 'next/link';
import {
  SPIRITUAL_L1_CODE,
  SPIRITUAL_PREMIUM_DESIGN,
  spiritualFeelGoodHubEnabled,
} from '../spiritual/spiritualPremiumLock';
import { SHOP_BY_CATEGORIES_INDEX_PATH } from '../departmentLabels';
import type { HeroVariantProps } from './types';

const DIYA_COUNT = 7;

const ctaPrimaryClass =
  'department-hub-hero__cta-primary department-hub-hero__cta-primary--sanctum inline-flex min-h-11 items-center rounded-full px-7 text-sm font-bold text-white transition hover:opacity-95';
const ctaSecondaryClass =
  'department-hub-hero__cta-secondary department-hub-hero__cta-secondary--sanctum inline-flex min-h-11 items-center rounded-full border border-orange-200 bg-white/80 px-6 text-sm font-semibold text-orange-900 transition hover:bg-orange-50';

const ctaPrimaryFeelGoodClass =
  'department-hub-hero__cta-primary department-hub-hero__cta-primary--sanctum-feel-good inline-flex min-h-9 items-center rounded-full px-5 text-xs font-bold text-white transition hover:bg-[var(--brand-accent-dark)] sm:text-sm sm:min-h-10 sm:px-6';
const ctaSecondaryFeelGoodClass =
  'department-hub-hero__cta-secondary department-hub-hero__cta-secondary--sanctum-feel-good inline-flex min-h-9 items-center rounded-full border border-slate-200 bg-white px-5 text-xs font-semibold text-slate-700 transition hover:border-[var(--brand-accent)] hover:bg-orange-50/90 sm:text-sm sm:min-h-10 sm:px-5';

/** Home-aligned morning altar panorama — ivory altar shelf art, bottom-left copy (feel-good v2). */
function MorningAltarPanoramaFeelGoodHero({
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
      className="department-hub-hero__morning-altar-panorama"
      data-spiritual-morning-altar-hero
      data-spiritual-feel-good-section="morning-altar-hero"
    >
      <article className="department-hub-hero__altar-main relative min-h-[300px] overflow-hidden rounded-lg bg-orange-50/80 shadow-sm ring-1 ring-black/5 sm:min-h-[340px] lg:min-h-[400px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hubHeroBg}
          alt=""
          className="department-hub-hero__altar-main-img absolute inset-0 h-full w-full object-cover object-center"
          decoding="async"
          aria-hidden
        />
        <div className="department-hub-hero__altar-main-veil absolute inset-0" aria-hidden />
        <div className="relative z-10 flex h-full min-h-[300px] flex-col items-start justify-end p-5 text-left sm:min-h-[340px] sm:p-7 lg:min-h-[400px] lg:p-8">
          <p className="department-hub-hero__altar-eyebrow text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-accent)]">
            {eyebrow}
          </p>
          <p className="department-hub-hero__altar-tagline mt-2 text-sm font-semibold text-slate-600">
            {theme.tagline}
          </p>
          <h1
            id="department-hero-heading"
            className="department-hub-hero__title department-hub-hero__title--altar mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
          >
            {title}
          </h1>
          <p className="department-hub-hero__subtitle department-hub-hero__subtitle--altar mt-2 max-w-lg text-sm leading-6 text-slate-600 sm:text-base">
            {subtitle}
          </p>
          <p className="department-hub-hero__altar-feeling mt-2 text-sm italic text-orange-900/80">
            {theme.departmentFeeling}
          </p>
          {trustLine ? (
            <p className="department-hub-hero__trust department-hub-hero__trust--altar mt-2 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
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

/** Spiritual temple dawn — symmetric ivory arch panel over saffron art, diya row (legacy). */
function SanctumLegacyHero({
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
    <div className="department-hub-hero__sanctum relative isolate overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={hubHeroBg}
        alt=""
        className="department-hub-hero__sanctum-dawn absolute inset-0 h-full w-full object-cover object-center"
        decoding="async"
        aria-hidden
      />
      <div className="department-hub-hero__sanctum-veil absolute inset-0" aria-hidden />
      <div className="relative z-10 mx-auto max-w-2xl px-6 py-5 sm:py-7">
        <div className="department-hub-hero__sanctum-arch mx-auto flex flex-col items-center px-6 pb-4 pt-6 text-center sm:px-10">
          <p className="department-hub-hero__sanctum-eyebrow">{eyebrow}</p>
          <p className="department-hub-hero__sanctum-tagline mt-4">{theme.tagline}</p>
          <h1 id="department-hero-heading" className="department-hub-hero__title department-hub-hero__title--sanctum mt-3">
            {title}
          </h1>
          <p className="department-hub-hero__subtitle department-hub-hero__subtitle--sanctum mt-4 max-w-lg">{subtitle}</p>
          <p className="department-hub-hero__sanctum-feeling mt-3">{theme.departmentFeeling}</p>
          <div className="department-hub-hero__diya-row mt-3 flex items-center justify-center gap-3" aria-hidden>
            {Array.from({ length: DIYA_COUNT }, (_, i) => (
              <span key={i} className="department-hub-hero__diya" />
            ))}
          </div>
          {trustLine ? (
            <p className="department-hub-hero__trust department-hub-hero__trust--sanctum mt-3">{trustLine}</p>
          ) : null}
          <div className="department-hub-hero__actions mt-4 flex flex-wrap justify-center gap-3">
            <Link href={exploreHref} className={ctaPrimaryClass}>
              {ctaLabel}
            </Link>
            <Link href={SHOP_BY_CATEGORIES_INDEX_PATH} className={ctaSecondaryClass}>
              All departments
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Spiritual sanctum — feel-good v2 morning altar panorama when lock enabled. */
export function SanctumHero(props: HeroVariantProps) {
  if (spiritualFeelGoodHubEnabled(props.l1Code ?? SPIRITUAL_L1_CODE) && SPIRITUAL_PREMIUM_DESIGN.feelGoodHub) {
    return <MorningAltarPanoramaFeelGoodHero {...props} />;
  }
  return <SanctumLegacyHero {...props} />;
}
