import Link from 'next/link';
import {
  LIGHTING_L1_CODE,
  LIGHTING_PREMIUM_DESIGN,
  lightingFeelGoodHubEnabled,
} from '../lighting/lightingPremiumLock';
import { SHOP_BY_CATEGORIES_INDEX_PATH } from '../departmentLabels';
import type { HeroVariantProps } from './types';

const ctaPrimaryClass =
  'department-hub-hero__cta-primary department-hub-hero__cta-primary--glow inline-flex min-h-11 items-center rounded-full px-7 text-sm font-bold text-sky-950 transition hover:opacity-95';
const ctaSecondaryClass =
  'department-hub-hero__cta-secondary department-hub-hero__cta-secondary--glow inline-flex min-h-11 items-center rounded-full border border-sky-300/70 bg-white/70 px-6 text-sm font-semibold text-sky-900 transition hover:bg-white';

const ctaPrimaryFeelGoodClass =
  'department-hub-hero__cta-primary department-hub-hero__cta-primary--glow-feel-good inline-flex min-h-9 items-center rounded-full px-5 text-xs font-bold text-white transition hover:bg-[var(--brand-accent-dark)] sm:text-sm sm:min-h-10 sm:px-6';
const ctaSecondaryFeelGoodClass =
  'department-hub-hero__cta-secondary department-hub-hero__cta-secondary--glow-feel-good inline-flex min-h-9 items-center rounded-full border border-slate-200 bg-white px-5 text-xs font-semibold text-slate-700 transition hover:border-[var(--brand-accent)] hover:bg-amber-50/90 sm:text-sm sm:min-h-10 sm:px-5';

/** Home-aligned switch-on panorama — twilight room art, bottom-left copy (feel-good v2). */
function SwitchOnPanoramaFeelGoodHero({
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
      className="department-hub-hero__switch-on-panorama"
      data-lighting-switch-on-hero
      data-lighting-feel-good-section="switch-on-hero"
    >
      <article className="department-hub-hero__panorama-main relative min-h-[300px] overflow-hidden rounded-lg bg-amber-50/80 shadow-sm ring-1 ring-black/5 sm:min-h-[340px] lg:min-h-[400px]">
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
          <p className="department-hub-hero__panorama-feeling mt-2 text-sm italic text-amber-900/80">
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

/** Lighting fluorescent daylight — luminous ice glow art with right-aligned copy (legacy). */
function GlowLegacyHero({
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
    <div className="department-hub-hero__glow relative isolate overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={hubHeroBg}
        alt=""
        className="department-hub-hero__glow-art absolute inset-0 h-full w-full object-cover object-center"
        decoding="async"
        aria-hidden
      />
      <div className="department-hub-hero__glow-veil absolute inset-0" aria-hidden />
      <div className="department-hub-hero__glow-copy relative z-10 ml-auto flex max-w-2xl flex-col items-end px-6 py-7 text-right sm:px-12 sm:py-10">
        <p className="department-hub-hero__glow-eyebrow">{eyebrow}</p>
        <p className="department-hub-hero__glow-tagline mt-4">{theme.tagline}</p>
        <h1 id="department-hero-heading" className="department-hub-hero__title department-hub-hero__title--glow mt-3">
          {title}
        </h1>
        <p className="department-hub-hero__subtitle department-hub-hero__subtitle--glow mt-4 max-w-xl">{subtitle}</p>
        <p className="department-hub-hero__glow-feeling mt-3">{theme.departmentFeeling}</p>
        {trustLine ? <p className="department-hub-hero__trust department-hub-hero__trust--glow mt-3">{trustLine}</p> : null}
        <div className="department-hub-hero__actions mt-4 flex flex-wrap justify-end gap-3">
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

/** Lighting glow — feel-good v2 panorama when lock enabled. */
export function GlowHero(props: HeroVariantProps) {
  if (
    lightingFeelGoodHubEnabled(props.l1Code ?? LIGHTING_L1_CODE) &&
    LIGHTING_PREMIUM_DESIGN.feelGoodHub
  ) {
    return <SwitchOnPanoramaFeelGoodHero {...props} />;
  }
  return <GlowLegacyHero {...props} />;
}
