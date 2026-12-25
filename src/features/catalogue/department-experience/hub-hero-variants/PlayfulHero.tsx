import Link from 'next/link';
import {
  KIDS_L1_CODE,
  KIDS_PREMIUM_DESIGN,
  kidsFeelGoodHubEnabled,
} from '../kids/kidsPremiumLock';
import { departmentHubHeroArtUrl } from '../departmentAssets';
import { SHOP_BY_CATEGORIES_INDEX_PATH } from '../departmentLabels';
import type { HeroVariantProps } from './types';

const ctaPrimaryFeelGoodClass =
  'department-hub-hero__cta-primary department-hub-hero__cta-primary--playful-feel-good inline-flex min-h-9 items-center rounded-full bg-[var(--brand-accent)] px-5 text-xs font-bold text-white transition hover:bg-[var(--brand-accent-dark)] sm:text-sm sm:min-h-10 sm:px-6';
const ctaSecondaryFeelGoodClass =
  'department-hub-hero__cta-secondary department-hub-hero__cta-secondary--playful-feel-good inline-flex min-h-9 items-center rounded-full border border-slate-200 bg-white px-5 text-xs font-semibold text-slate-700 transition hover:border-[var(--brand-accent)] hover:bg-sky-50/90 sm:text-sm sm:min-h-10 sm:px-5';

/** Home-aligned playroom panorama — bright nursery→playroom sweep, bottom-left copy (feel-good v2). */
function PlayroomPanoramaFeelGoodHero({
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
      className="department-hub-hero__playroom-panorama"
      data-kids-playroom-panorama-hero
      data-kids-feel-good-section="playroom-panorama-hero"
    >
      <article className="department-hub-hero__playroom-main relative min-h-[300px] overflow-hidden rounded-lg bg-sky-50/80 shadow-sm ring-1 ring-black/5 sm:min-h-[340px] lg:min-h-[400px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hubHeroBg}
          alt=""
          className="department-hub-hero__playroom-main-img absolute inset-0 h-full w-full object-cover object-center"
          decoding="async"
          aria-hidden
        />
        <div className="department-hub-hero__playroom-main-veil absolute inset-0" aria-hidden />
        <div className="relative z-10 flex h-full min-h-[300px] flex-col items-start justify-end p-5 text-left sm:min-h-[340px] sm:p-7 lg:min-h-[400px] lg:p-8">
          <p className="department-hub-hero__playroom-eyebrow text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-accent)]">
            {eyebrow}
          </p>
          <p className="department-hub-hero__playroom-tagline mt-2 text-sm font-semibold text-slate-600">
            {theme.tagline}
          </p>
          <h1
            id="department-hero-heading"
            className="department-hub-hero__title department-hub-hero__title--playroom mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
          >
            {title}
          </h1>
          <p className="department-hub-hero__subtitle department-hub-hero__subtitle--playroom mt-2 max-w-lg text-sm leading-6 text-slate-600 sm:text-base">
            {subtitle}
          </p>
          <p className="department-hub-hero__playroom-feeling mt-2 text-sm italic text-sky-900/80">
            {theme.departmentFeeling}
          </p>
          {trustLine ? (
            <p className="department-hub-hero__trust department-hub-hero__trust--playroom mt-2 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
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

/** Kids premium storybook hero — SVG banner background image + contained art + chapter chips (legacy). */
function PlayfulLegacyHero({
  theme,
  title,
  subtitle,
  eyebrow,
  ctaLabel,
  exploreHref,
  hubHeroBg,
  l1Code,
  quickJump,
}: HeroVariantProps) {
  const heroArt = l1Code ? departmentHubHeroArtUrl(l1Code) : hubHeroBg;
  const ctaPrimaryClass =
    'department-hub-hero__cta-primary inline-flex min-h-11 items-center rounded-full px-6 text-sm font-bold text-white shadow-sm transition hover:opacity-95';
  const ctaSecondaryClass =
    'department-hub-hero__cta-secondary inline-flex min-h-11 items-center rounded-full border border-sky-300 bg-white px-5 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-sky-50';

  return (
    <div className="department-hub-hero__storybook department-hub-hero__storybook-premium relative isolate overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={hubHeroBg}
        alt=""
        aria-hidden
        loading="eager"
        decoding="async"
        className="department-hub-hero__storybook-banner absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="department-hub-hero__storybook-grid grid gap-5 px-6 py-5 sm:gap-6 sm:px-8 sm:py-6 lg:grid-cols-[1fr_min(280px,36%)] lg:items-stretch">
        <div className="department-hub-hero__storybook-page relative z-10 flex min-w-0 flex-col">
          <p className="department-hub-hero__storybook-eyebrow">{eyebrow}</p>
          <p className="department-hub-hero__storybook-tagline mt-2" style={{ color: theme.accent }}>
            {theme.tagline}
          </p>
          <h1
            id="department-hero-heading"
            className="department-hub-hero__title department-hub-hero__title--storybook mt-3"
          >
            {title}
          </h1>
          <p className="department-hub-hero__subtitle department-hub-hero__subtitle--storybook mt-3 max-w-lg">
            {subtitle}
          </p>
          <p className="department-hub-hero__storybook-feeling mt-3">{theme.departmentFeeling}</p>
          <div className="department-hub-hero__actions mt-4 flex flex-wrap gap-3">
            <Link href={exploreHref} className={ctaPrimaryClass} style={{ backgroundColor: theme.accent }}>
              {ctaLabel}
            </Link>
            <Link href={SHOP_BY_CATEGORIES_INDEX_PATH} className={ctaSecondaryClass}>
              All departments
            </Link>
          </div>
          {quickJump ? (
            <div className="department-hub-hero__storybook-chapters mt-auto pt-4">{quickJump}</div>
          ) : null}
        </div>

        <div className="department-hub-hero__storybook-art-slot flex items-center justify-center lg:justify-end" aria-hidden>
          <div className="department-hub-hero__storybook-art-frame w-full max-w-[280px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={heroArt}
              alt=""
              loading="eager"
              decoding="async"
              className="department-hub-hero__storybook-art-single mx-auto h-auto w-full max-h-[220px] object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Kids playful layout — playroom panorama when feel-good lock enabled. */
export function PlayfulHero(props: HeroVariantProps) {
  if (kidsFeelGoodHubEnabled(props.l1Code ?? KIDS_L1_CODE) && KIDS_PREMIUM_DESIGN.feelGoodHub) {
    return <PlayroomPanoramaFeelGoodHero {...props} />;
  }
  return <PlayfulLegacyHero {...props} />;
}
