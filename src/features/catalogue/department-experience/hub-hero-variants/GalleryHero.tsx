import Link from 'next/link';
import {
  DECOR_L1_CODE,
  DECOR_PREMIUM_DESIGN,
  decorFeelGoodHubEnabled,
} from '../decor/decorPremiumLock';
import { SHOP_BY_CATEGORIES_INDEX_PATH } from '../departmentLabels';
import type { HeroVariantProps } from './types';

const ctaPrimaryClass =
  'department-hub-hero__cta-primary department-hub-hero__cta-primary--gallery inline-flex min-h-11 items-center rounded-md px-6 text-sm font-bold text-white transition hover:opacity-95';
const ctaSecondaryClass =
  'department-hub-hero__cta-secondary department-hub-hero__cta-secondary--gallery inline-flex min-h-11 items-center rounded-md border border-rose-200 bg-white px-5 text-sm font-semibold text-rose-900 transition hover:bg-rose-50';

const ctaPrimaryFeelGoodClass =
  'department-hub-hero__cta-primary department-hub-hero__cta-primary--gallery-feel-good inline-flex min-h-9 items-center rounded-full px-5 text-xs font-bold text-white transition hover:bg-[var(--brand-accent-dark)] sm:text-sm sm:min-h-10 sm:px-6';
const ctaSecondaryFeelGoodClass =
  'department-hub-hero__cta-secondary department-hub-hero__cta-secondary--gallery-feel-good inline-flex min-h-9 items-center rounded-full border border-slate-200 bg-white px-5 text-xs font-semibold text-slate-700 transition hover:border-[var(--brand-accent)] hover:bg-rose-50/90 sm:text-sm sm:min-h-10 sm:px-5';

/** Home-aligned style shelf panorama — curated console vignette, bottom-left copy (feel-good v2). */
function StyleShelfPanoramaFeelGoodHero({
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
      className="department-hub-hero__style-shelf-panorama"
      data-decor-style-shelf-hero
      data-decor-feel-good-section="style-shelf-hero"
    >
      <article className="department-hub-hero__panorama-main relative min-h-[300px] overflow-hidden rounded-lg bg-rose-50/80 shadow-sm ring-1 ring-black/5 sm:min-h-[340px] lg:min-h-[400px]">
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
          <p className="department-hub-hero__panorama-feeling mt-2 text-sm italic text-rose-900/80">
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

/** Home Décor gallery wall — copy inside a matted frame + framed-art wall (legacy). */
function GalleryLegacyHero({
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
    <div className="department-hub-hero__gallery relative isolate overflow-hidden">
      <div className="department-hub-hero__gallery-split grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="department-hub-hero__gallery-mat relative z-10 flex flex-col justify-center px-6 py-5 sm:px-10 sm:py-6">
          <div className="department-hub-hero__gallery-frame flex flex-col p-6 sm:p-8">
            <p className="department-hub-hero__gallery-eyebrow">{eyebrow}</p>
            <p className="department-hub-hero__gallery-tagline mt-3">{theme.tagline}</p>
            <h1 id="department-hero-heading" className="department-hub-hero__title department-hub-hero__title--gallery mt-3">
              {title}
            </h1>
            <p className="department-hub-hero__subtitle department-hub-hero__subtitle--gallery mt-4 max-w-md">{subtitle}</p>
            <p className="department-hub-hero__gallery-feeling mt-3">{theme.departmentFeeling}</p>
            {trustLine ? (
              <p className="department-hub-hero__trust department-hub-hero__trust--gallery mt-4">{trustLine}</p>
            ) : null}
            <p className="department-hub-hero__gallery-plaque mt-3" aria-hidden>
              {title} · Permanent collection
            </p>
          </div>
          <div className="department-hub-hero__actions mt-4 flex flex-wrap gap-3">
            <Link href={exploreHref} className={ctaPrimaryClass}>
              {ctaLabel}
            </Link>
            <Link href={SHOP_BY_CATEGORIES_INDEX_PATH} className={ctaSecondaryClass}>
              All departments
            </Link>
          </div>
        </div>
        <div className="department-hub-hero__gallery-wall relative min-h-[110px] lg:min-h-full" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={hubHeroBg}
            alt=""
            className="department-hub-hero__gallery-art absolute inset-0 h-full w-full object-cover object-center"
            decoding="async"
          />
        </div>
      </div>
    </div>
  );
}

/** Home Décor gallery — feel-good v2 style shelf panorama when lock enabled. */
export function GalleryHero(props: HeroVariantProps) {
  if (decorFeelGoodHubEnabled(props.l1Code ?? DECOR_L1_CODE) && DECOR_PREMIUM_DESIGN.feelGoodHub) {
    return <StyleShelfPanoramaFeelGoodHero {...props} />;
  }
  return <GalleryLegacyHero {...props} />;
}
