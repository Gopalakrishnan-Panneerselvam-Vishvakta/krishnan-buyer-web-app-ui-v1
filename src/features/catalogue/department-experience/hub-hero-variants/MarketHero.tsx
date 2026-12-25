import Link from 'next/link';
import {
  KITCHEN_L1_CODE,
  KITCHEN_PREMIUM_DESIGN,
  kitchenFeelGoodHubEnabled,
} from '../kitchen/kitchenPremiumLock';
import { SHOP_BY_CATEGORIES_INDEX_PATH } from '../departmentLabels';
import type { HeroVariantProps } from './types';

const ctaPrimaryClass =
  'department-hub-hero__cta-primary department-hub-hero__cta-primary--market inline-flex min-h-11 items-center rounded-md px-6 text-sm font-bold text-green-950 transition hover:opacity-95';
const ctaSecondaryClass =
  'department-hub-hero__cta-secondary department-hub-hero__cta-secondary--market inline-flex min-h-11 items-center rounded-md border border-green-200/40 bg-white/10 px-5 text-sm font-semibold text-green-50 transition hover:bg-white/20';

const ctaPrimaryFeelGoodClass =
  'department-hub-hero__cta-primary department-hub-hero__cta-primary--market-feel-good inline-flex min-h-9 items-center rounded-full px-5 text-xs font-bold text-white transition hover:bg-[var(--brand-accent-dark)] sm:text-sm sm:min-h-10 sm:px-6';
const ctaSecondaryFeelGoodClass =
  'department-hub-hero__cta-secondary department-hub-hero__cta-secondary--market-feel-good inline-flex min-h-9 items-center rounded-full border border-slate-200 bg-white px-5 text-xs font-semibold text-slate-700 transition hover:border-[var(--brand-accent)] hover:bg-green-50/90 sm:text-sm sm:min-h-10 sm:px-5';

/** Home-aligned gather table banner — bright counter art, brand CTAs (feel-good v2). */
function GatherTableFeelGoodHero({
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
      className="department-hub-hero__gather-table"
      data-kitchen-gather-table-hero
      data-kitchen-feel-good-section="gather-table-hero"
    >
      <article className="department-hub-hero__gather-main relative min-h-[300px] overflow-hidden rounded-lg bg-amber-50/80 shadow-sm ring-1 ring-black/5 sm:min-h-[340px] lg:min-h-[400px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hubHeroBg}
          alt=""
          className="department-hub-hero__gather-main-img absolute inset-0 h-full w-full object-cover object-center"
          decoding="async"
          aria-hidden
        />
        <div className="department-hub-hero__gather-main-veil absolute inset-0" aria-hidden />
        <div className="relative z-10 flex h-full min-h-[300px] flex-col justify-end p-5 sm:min-h-[340px] sm:p-7 lg:min-h-[400px] lg:p-8">
          <p className="department-hub-hero__gather-eyebrow text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-accent)]">
            {eyebrow}
          </p>
          <p className="department-hub-hero__gather-tagline mt-2 text-sm font-semibold text-slate-600">
            {theme.tagline}
          </p>
          <h1
            id="department-hero-heading"
            className="department-hub-hero__title department-hub-hero__title--gather mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
          >
            {title}
          </h1>
          <p className="department-hub-hero__subtitle department-hub-hero__subtitle--gather mt-2 max-w-lg text-sm leading-6 text-slate-600 sm:text-base">
            {subtitle}
          </p>
          <p className="department-hub-hero__gather-feeling mt-2 text-sm italic text-green-800">
            {theme.departmentFeeling}
          </p>
          {trustLine ? (
            <p className="department-hub-hero__trust department-hub-hero__trust--gather mt-2 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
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

/** Kitchen fresh market — dark-green chalkboard menu panel + produce still-life art. */
function MarketLegacyHero({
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
    <div className="department-hub-hero__market relative isolate overflow-hidden">
      <div className="department-hub-hero__market-split grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <div className="department-hub-hero__market-board relative z-10 flex flex-col justify-center px-6 py-5 sm:px-10 sm:py-6">
          <p className="department-hub-hero__market-eyebrow">{eyebrow}</p>
          <p className="department-hub-hero__market-tagline mt-3">{theme.tagline}</p>
          <h1 id="department-hero-heading" className="department-hub-hero__title department-hub-hero__title--market mt-3">
            {title}
          </h1>
          <div className="department-hub-hero__market-rule mt-4" aria-hidden />
          <p className="department-hub-hero__subtitle department-hub-hero__subtitle--market mt-4 max-w-md">{subtitle}</p>
          <p className="department-hub-hero__market-feeling mt-3">{theme.departmentFeeling}</p>
          {trustLine ? (
            <p className="department-hub-hero__trust department-hub-hero__trust--market mt-4">{trustLine}</p>
          ) : null}
          <div className="department-hub-hero__actions mt-4 flex flex-wrap gap-3">
            <Link href={exploreHref} className={ctaPrimaryClass}>
              {ctaLabel}
            </Link>
            <Link href={SHOP_BY_CATEGORIES_INDEX_PATH} className={ctaSecondaryClass}>
              All departments
            </Link>
          </div>
        </div>
        <div className="department-hub-hero__market-produce relative min-h-[110px] lg:min-h-full" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={hubHeroBg}
            alt=""
            className="department-hub-hero__market-art absolute inset-0 h-full w-full object-cover object-center"
            decoding="async"
          />
          <div className="department-hub-hero__market-veil absolute inset-0" />
        </div>
      </div>
    </div>
  );
}

/** Kitchen market — feel-good v2 gather banner when lock enabled. */
export function MarketHero(props: HeroVariantProps) {
  if (
    kitchenFeelGoodHubEnabled(props.l1Code ?? '') &&
    KITCHEN_PREMIUM_DESIGN.feelGoodHub
  ) {
    return <GatherTableFeelGoodHero {...props} />;
  }
  return <MarketLegacyHero {...props} />;
}
