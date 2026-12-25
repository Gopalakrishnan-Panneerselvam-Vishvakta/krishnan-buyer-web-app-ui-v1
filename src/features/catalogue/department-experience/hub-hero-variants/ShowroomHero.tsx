import Link from 'next/link';
import {
  APPLIANCES_L1_CODE,
  APPLIANCES_PREMIUM_DESIGN,
  appliancesFeelGoodHubEnabled,
} from '../appliances/appliancesPremiumLock';
import { SHOP_BY_CATEGORIES_INDEX_PATH } from '../departmentLabels';
import type { HeroVariantProps } from './types';

const SPEC_CHIPS = ['Energy smart', 'Quiet run', 'Spec checked'] as const;

const ctaPrimaryClass =
  'department-hub-hero__cta-primary department-hub-hero__cta-primary--showroom inline-flex min-h-11 items-center rounded-md px-6 text-sm font-bold text-white transition hover:opacity-95';
const ctaSecondaryClass =
  'department-hub-hero__cta-secondary department-hub-hero__cta-secondary--showroom inline-flex min-h-11 items-center rounded-md border border-blue-200 bg-white px-5 text-sm font-semibold text-blue-900 transition hover:bg-blue-50';

const ctaPrimaryFeelGoodClass =
  'department-hub-hero__cta-primary department-hub-hero__cta-primary--showroom-feel-good inline-flex min-h-9 items-center rounded-full px-5 text-xs font-bold text-white transition hover:bg-[var(--brand-accent-dark)] sm:text-sm sm:min-h-10 sm:px-6';
const ctaSecondaryFeelGoodClass =
  'department-hub-hero__cta-secondary department-hub-hero__cta-secondary--showroom-feel-good inline-flex min-h-9 items-center rounded-full border border-slate-200 bg-white px-5 text-xs font-semibold text-slate-700 transition hover:border-[var(--brand-accent)] hover:bg-blue-50/90 sm:text-sm sm:min-h-10 sm:px-5';

/** Home-aligned quiet utility panorama — bright shelf art, bottom-left copy (feel-good v2). */
function QuietUtilityPanoramaFeelGoodHero({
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
      className="department-hub-hero__quiet-utility-panorama"
      data-appliances-quiet-utility-hero
      data-appliances-feel-good-section="quiet-utility-hero"
    >
      <article className="department-hub-hero__utility-main relative min-h-[300px] overflow-hidden rounded-lg bg-blue-50/80 shadow-sm ring-1 ring-black/5 sm:min-h-[340px] lg:min-h-[400px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hubHeroBg}
          alt=""
          className="department-hub-hero__utility-main-img absolute inset-0 h-full w-full object-cover object-center"
          decoding="async"
          aria-hidden
        />
        <div className="department-hub-hero__utility-main-veil absolute inset-0" aria-hidden />
        <div className="relative z-10 flex h-full min-h-[300px] flex-col items-start justify-end p-5 text-left sm:min-h-[340px] sm:p-7 lg:min-h-[400px] lg:p-8">
          <p className="department-hub-hero__utility-eyebrow text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-accent)]">
            {eyebrow}
          </p>
          <p className="department-hub-hero__utility-tagline mt-2 text-sm font-semibold text-slate-600">
            {theme.tagline}
          </p>
          <h1
            id="department-hero-heading"
            className="department-hub-hero__title department-hub-hero__title--utility mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
          >
            {title}
          </h1>
          <p className="department-hub-hero__subtitle department-hub-hero__subtitle--utility mt-2 max-w-lg text-sm leading-6 text-slate-600 sm:text-base">
            {subtitle}
          </p>
          <p className="department-hub-hero__utility-feeling mt-2 text-sm italic text-blue-900/80">
            {theme.departmentFeeling}
          </p>
          {trustLine ? (
            <p className="department-hub-hero__trust department-hub-hero__trust--utility mt-2 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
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

/** Home Appliances showroom — white/steel centered copy over a product podium (legacy). */
function ShowroomLegacyHero({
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
    <div className="department-hub-hero__showroom relative isolate overflow-hidden">
      <div className="department-hub-hero__showroom-grid absolute inset-0" aria-hidden />
      <div className="department-hub-hero__showroom-copy relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 pt-6 text-center sm:pt-8">
        <p className="department-hub-hero__showroom-eyebrow">{eyebrow}</p>
        <p className="department-hub-hero__showroom-tagline mt-3">{theme.tagline}</p>
        <h1 id="department-hero-heading" className="department-hub-hero__title department-hub-hero__title--showroom mt-3">
          {title}
        </h1>
        <p className="department-hub-hero__subtitle department-hub-hero__subtitle--showroom mt-4 max-w-xl">{subtitle}</p>
        <p className="department-hub-hero__showroom-feeling mt-3">{theme.departmentFeeling}</p>
        <ul className="department-hub-hero__spec-chips mt-3 flex flex-wrap justify-center gap-2" aria-label="Showroom promises">
          {SPEC_CHIPS.map((chip) => (
            <li key={chip} className="department-hub-hero__spec-chip inline-flex items-center rounded-md px-3 py-1 text-xs font-semibold">
              {chip}
            </li>
          ))}
        </ul>
        {trustLine ? (
          <p className="department-hub-hero__trust department-hub-hero__trust--showroom mt-4">{trustLine}</p>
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
      <div className="department-hub-hero__showroom-podium relative mx-auto mt-4 max-w-4xl px-6" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hubHeroBg}
          alt=""
          className="department-hub-hero__showroom-art h-24 w-full rounded-t-xl object-cover object-center sm:h-28"
          decoding="async"
        />
        <div className="department-hub-hero__showroom-plinth" />
      </div>
    </div>
  );
}

/** Home Appliances showroom — feel-good v2 quiet utility panorama when lock enabled. */
export function ShowroomHero(props: HeroVariantProps) {
  if (appliancesFeelGoodHubEnabled(props.l1Code ?? APPLIANCES_L1_CODE) && APPLIANCES_PREMIUM_DESIGN.feelGoodHub) {
    return <QuietUtilityPanoramaFeelGoodHero {...props} />;
  }
  return <ShowroomLegacyHero {...props} />;
}
