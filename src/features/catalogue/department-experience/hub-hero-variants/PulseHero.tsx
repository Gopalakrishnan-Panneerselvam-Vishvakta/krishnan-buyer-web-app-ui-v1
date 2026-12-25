import Link from 'next/link';
import {
  ELECTRONICS_L1_CODE,
  ELECTRONICS_PREMIUM_DESIGN,
  electronicsFeelGoodHubEnabled,
} from '../electronics/electronicsPremiumLock';
import { SHOP_BY_CATEGORIES_INDEX_PATH } from '../departmentLabels';
import type { HeroVariantProps } from './types';

const ctaPrimaryClass =
  'department-hub-hero__cta-primary department-hub-hero__cta-primary--pulse inline-flex min-h-11 items-center rounded px-6 text-sm font-bold text-slate-950 transition hover:opacity-95';
const ctaSecondaryClass =
  'department-hub-hero__cta-secondary department-hub-hero__cta-secondary--pulse inline-flex min-h-11 items-center rounded border border-cyan-400/40 bg-cyan-400/10 px-5 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-400/20';

const ctaPrimaryFeelGoodClass =
  'department-hub-hero__cta-primary department-hub-hero__cta-primary--pulse-feel-good inline-flex min-h-9 items-center rounded-full px-5 text-xs font-bold text-white transition hover:bg-[var(--brand-accent-dark)] sm:text-sm sm:min-h-10 sm:px-6';
const ctaSecondaryFeelGoodClass =
  'department-hub-hero__cta-secondary department-hub-hero__cta-secondary--pulse-feel-good inline-flex min-h-9 items-center rounded-full border border-slate-200 bg-white px-5 text-xs font-semibold text-slate-700 transition hover:border-[var(--brand-accent)] hover:bg-sky-50/90 sm:text-sm sm:min-h-10 sm:px-5';

/** Home-aligned connected desk panorama — bright flat-lay art, bottom-left copy (feel-good v2). */
function ConnectedDeskPanoramaFeelGoodHero({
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
      className="department-hub-hero__connected-desk-panorama"
      data-electronics-connected-desk-hero
      data-electronics-feel-good-section="connected-desk-hero"
    >
      <article className="department-hub-hero__desk-main relative min-h-[300px] overflow-hidden rounded-lg bg-sky-50/80 shadow-sm ring-1 ring-black/5 sm:min-h-[340px] lg:min-h-[400px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hubHeroBg}
          alt=""
          className="department-hub-hero__desk-main-img absolute inset-0 h-full w-full object-cover object-center"
          decoding="async"
          aria-hidden
        />
        <div className="department-hub-hero__desk-main-veil absolute inset-0" aria-hidden />
        <div className="relative z-10 flex h-full min-h-[300px] flex-col items-start justify-end p-5 text-left sm:min-h-[340px] sm:p-7 lg:min-h-[400px] lg:p-8">
          <p className="department-hub-hero__desk-eyebrow text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-accent)]">
            {eyebrow}
          </p>
          <p className="department-hub-hero__desk-tagline mt-2 text-sm font-semibold text-slate-600">
            {theme.tagline}
          </p>
          <h1
            id="department-hero-heading"
            className="department-hub-hero__title department-hub-hero__title--desk mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
          >
            {title}
          </h1>
          <p className="department-hub-hero__subtitle department-hub-hero__subtitle--desk mt-2 max-w-lg text-sm leading-6 text-slate-600 sm:text-base">
            {subtitle}
          </p>
          <p className="department-hub-hero__desk-feeling mt-2 text-sm italic text-sky-900/80">
            {theme.departmentFeeling}
          </p>
          {trustLine ? (
            <p className="department-hub-hero__trust department-hub-hero__trust--desk mt-2 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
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

/** Electronics midnight circuit — near-black navy with cyan traces, technical type (legacy). */
function PulseLegacyHero({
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
    <div className="department-hub-hero__pulse relative isolate overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={hubHeroBg}
        alt=""
        className="department-hub-hero__pulse-board absolute inset-0 h-full w-full object-cover object-center"
        decoding="async"
        aria-hidden
      />
      <div className="department-hub-hero__pulse-veil absolute inset-0" aria-hidden />
      <div className="department-hub-hero__pulse-copy relative z-10 flex max-w-2xl flex-col px-6 py-7 sm:px-12 sm:py-10">
        <p className="department-hub-hero__pulse-eyebrow">
          <span aria-hidden>[ </span>
          {eyebrow}
          <span aria-hidden> ]</span>
        </p>
        <p className="department-hub-hero__pulse-tagline mt-4">{theme.tagline}</p>
        <h1 id="department-hero-heading" className="department-hub-hero__title department-hub-hero__title--pulse mt-3">
          {title}
        </h1>
        <p className="department-hub-hero__subtitle department-hub-hero__subtitle--pulse mt-4 max-w-xl">{subtitle}</p>
        <p className="department-hub-hero__pulse-feeling mt-3">{theme.departmentFeeling}</p>
        {trustLine ? <p className="department-hub-hero__trust department-hub-hero__trust--pulse mt-3">{trustLine}</p> : null}
        <div className="department-hub-hero__actions mt-4 flex flex-wrap gap-3">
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

/** Electronics pulse layout — feel-good connected desk panorama when lock enabled. */
export function PulseHero(props: HeroVariantProps) {
  if (electronicsFeelGoodHubEnabled(props.l1Code ?? ELECTRONICS_L1_CODE) && ELECTRONICS_PREMIUM_DESIGN.feelGoodHub) {
    return <ConnectedDeskPanoramaFeelGoodHero {...props} />;
  }
  return <PulseLegacyHero {...props} />;
}
