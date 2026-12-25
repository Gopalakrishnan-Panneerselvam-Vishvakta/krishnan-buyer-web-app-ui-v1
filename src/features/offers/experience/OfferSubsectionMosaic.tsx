import Link from 'next/link';
import { ceTokens } from '@/features/catalogue/category-experience/tokens';
import { offerSubsectionTileBgUrl } from './offerAssets';
import { offerKindLabel, offerKindTone } from './subsectionTone';
import type { OfferKind } from './mood/types';
import type { OfferThemeTokens } from './themes/tokens';

export type OfferSubsectionTileInput = {
  slug: string;
  name: string;
  kind: OfferKind;
};

type OfferSubsectionMosaicProps = {
  theme: OfferThemeTokens;
  l1Code: string;
  subsections: OfferSubsectionTileInput[];
  headingId?: string;
  heading?: string;
  subtitle?: string;
};

export function OfferSubsectionMosaic({
  theme,
  l1Code,
  subsections,
  headingId = 'offer-subsection-mosaic-heading',
  heading = 'Shop this offer rail',
  subtitle = 'Ten curated paths — each with its own mood and product picks.',
}: OfferSubsectionMosaicProps) {
  const items = subsections.filter((row) => row.slug !== 'explore');
  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby={headingId}
      className="offer-subsection-mosaic space-y-5"
      data-offer-subsection-mosaic={l1Code}
      style={{ ['--offer-accent' as string]: theme.accent }}
    >
      <div className="offer-themes-lead">
        <h2 id={headingId} className={ceTokens.sectionHeading}>
          {heading}
        </h2>
        <p className={ceTokens.sectionSubtitle}>{subtitle}</p>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((subsection, index) => {
          const featured = index === 0;
          const tone = offerKindTone(subsection.kind);
          const tileBg = offerSubsectionTileBgUrl(l1Code, subsection.slug);
          const href = `/deals/${l1Code}/${subsection.slug}`;
          return (
            <li key={subsection.slug} className={featured ? 'sm:col-span-2 lg:col-span-2' : ''}>
              <Link
                href={href}
                className={`offer-postcard group ${featured ? 'offer-postcard--featured' : ''}`}
              >
                <div className="offer-postcard__art-frame" aria-hidden>
                  <div
                    className="offer-postcard__art"
                    style={{ backgroundImage: `url("${tileBg}")` }}
                  />
                </div>
                <div className="offer-postcard__body">
                  <div className="min-w-0">
                    <p className="offer-postcard__index">
                      {String(index + 1).padStart(2, '0')}
                      <span
                        className={`ml-2 inline-flex rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide ${tone.badgeBg} ${tone.badgeText}`}
                      >
                        {offerKindLabel(subsection.kind)}
                      </span>
                    </p>
                    <p className="offer-postcard__name">{subsection.name}</p>
                  </div>
                  <span className="offer-postcard__arrow" aria-hidden>
                    →
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
