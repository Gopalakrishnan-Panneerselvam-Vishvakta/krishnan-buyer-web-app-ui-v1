import Link from 'next/link';
import { ceTokens } from '@/features/catalogue/category-experience/tokens';
import { FIND_YOUR_OFFERS_HUB_PATH } from '@/features/offers/labels';
import { layeredOfferBackground, offerL1HubHeroBgUrl } from './offerAssets';
import type { OfferThemeTokens } from './themes/tokens';

type OfferL1HeroProps = {
  theme: OfferThemeTokens;
  title: string;
  subtitle: string;
  exploreHref: string;
  eyebrow?: string;
  ctaLabel?: string;
};

export function OfferL1Hero({
  theme,
  title,
  subtitle,
  exploreHref,
  eyebrow = 'Offers',
  ctaLabel = 'Explore this rail',
}: OfferL1HeroProps) {
  const hubHeroBg = offerL1HubHeroBgUrl(theme.l1Code);
  const overlay = `to bottom right, rgba(255,255,255,0.9) 0%, ${theme.accentSoft} 100%`;

  return (
    <section
      aria-labelledby="offer-l1-hero-heading"
      className="offer-l1-hero relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50"
      data-offer-l1-hero={theme.l1Code}
      style={{
        backgroundImage: layeredOfferBackground(hubHeroBg, overlay),
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="relative grid gap-8 px-6 py-8 sm:px-10 sm:py-10 lg:grid-cols-[1fr_min(320px,38%)] lg:items-center">
        <div>
          <p className={ceTokens.eyebrow}>{eyebrow}</p>
          <p className="mt-2 text-sm font-semibold" style={{ color: theme.accent }}>
            {theme.tagline}
          </p>
          <h1 id="offer-l1-hero-heading" className={`${ceTokens.pageTitle} mt-3 max-w-2xl`}>
            {title}
          </h1>
          <p className={`${ceTokens.introText} mt-3 max-w-xl`}>{subtitle}</p>
          <p className="mt-2 text-sm font-medium text-slate-600">{theme.offerFeeling}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={exploreHref}
              className="inline-flex min-h-11 items-center rounded-md bg-[var(--brand-blue)] px-5 text-sm font-bold text-white transition hover:bg-[var(--brand-blue-dark)]"
            >
              {ctaLabel}
            </Link>
            <Link
              href={FIND_YOUR_OFFERS_HUB_PATH}
              className="inline-flex min-h-11 items-center rounded-md border border-slate-200/90 bg-white/80 px-5 text-sm font-semibold text-slate-800 transition hover:bg-white"
            >
              All offers
            </Link>
          </div>
        </div>
        <div
          className={`flex min-h-[200px] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${theme.cardGradient} shadow-inner ring-1 ring-slate-200/60`}
          aria-hidden
        >
          <span className="select-none text-7xl sm:text-8xl">{theme.iconGlyph}</span>
        </div>
      </div>
    </section>
  );
}
