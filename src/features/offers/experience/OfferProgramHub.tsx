import Link from 'next/link';
import { ceTokens } from '@/features/catalogue/category-experience/tokens';
import { layeredOfferBackground, offerProgramHeroBgUrl } from './offerAssets';
import type { OfferThemeTokens } from './themes/tokens';

type OfferProgramHeroProps = {
  title?: string;
  subtitle?: string;
  stats?: { label: string; value: string }[];
};

export function OfferProgramHero({
  title = 'Offers worth opening',
  subtitle = 'Six curated rails — today’s deals, best sellers, new arrivals, member perks, clearance, and bundles — each with ten feel-good paths to save.',
  stats = [
    { label: 'Offer rails', value: '6' },
    { label: 'Subsections', value: '60' },
  ],
}: OfferProgramHeroProps) {
  const bg = offerProgramHeroBgUrl();
  const overlay = '160deg, rgba(7, 29, 56, 0.92) 0%, rgba(10, 61, 112, 0.78) 55%, rgba(10, 90, 168, 0.65) 100%';

  return (
    <section
      aria-labelledby="offer-program-hero-heading"
      className="offer-program-hero offer-program-hero--premium"
      data-offer-program-hero
    >
      <div
        className="offer-program-hero__bg"
        style={{
          backgroundImage: layeredOfferBackground(bg, overlay),
        }}
        aria-hidden
      />
      <div className="offer-program-hero__content page-shell py-10 sm:py-14">
        <div className="offer-program-hero__copy">
          <p className="offer-program-hero__eyebrow">Eythal marketplace</p>
          <h1 id="offer-program-hero-heading" className="offer-program-hero__title">
            {title}
          </h1>
          <p className="offer-program-hero__sub">{subtitle}</p>
          <ul className="offer-program-hero__stat-list mt-6">
            {stats.map((stat) => (
              <li key={stat.label} className="offer-program-hero__stat-pill">
                <strong>{stat.value}</strong>
                {stat.label}
              </li>
            ))}
          </ul>
          <div className="offer-program-hero__actions">
            <Link href="/deals/todays-deals" className="offer-program-hero__cta-primary">
              Today&apos;s deals
            </Link>
            <a href="#offer-program-pillars" className="offer-program-hero__cta-secondary">
              Browse all rails
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export type OfferPillarCard = {
  theme: OfferThemeTokens;
  l1Name: string;
  href: string;
  subsectionCount?: number;
};

type OfferProgramPillarsProps = {
  pillars: OfferPillarCard[];
};

export function OfferProgramPillars({ pillars }: OfferProgramPillarsProps) {
  return (
    <section
      id="offer-program-pillars"
      aria-labelledby="offer-program-pillars-heading"
      className="page-shell space-y-8 py-10"
    >
      <div className="offer-themes-lead">
        <h2 id="offer-program-pillars-heading" className={ceTokens.sectionHeading}>
          Six offer rails
        </h2>
        <p className={ceTokens.sectionSubtitle}>
          Each rail has its own look — open one to see ten subsections curated for that mood.
        </p>
      </div>
      <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {pillars.map((pillar, index) => (
          <li key={pillar.theme.l1Code}>
            <Link
              href={pillar.href}
              className="offer-pillar-card group"
              style={{ ['--offer-accent' as string]: pillar.theme.accent }}
              data-offer-pillar={pillar.theme.l1Code}
            >
              <span className="offer-pillar-card__index">{String(index + 1).padStart(2, '0')}</span>
              <span className="offer-pillar-card__glyph" aria-hidden>
                {pillar.theme.iconGlyph}
              </span>
              <span className="offer-pillar-card__title">{pillar.l1Name}</span>
              <span className="offer-pillar-card__tagline">{pillar.theme.tagline}</span>
              <span className="offer-pillar-card__feeling">{pillar.theme.offerFeeling}</span>
              <span className="offer-pillar-card__cta">
                {pillar.subsectionCount ?? 10} ways to shop →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
