import Link from 'next/link';
import { ceTokens } from '@/features/catalogue/category-experience/tokens';
import { collectionTileBgUrl } from './departmentAssets';
import { collectionKindLabel, collectionKindTone } from './collectionTone';
import { hubLayoutConfig } from './hubLayoutConfig';
import { kidsChapterGlyph } from './kids/kidsChapterGlyphs';
import { KIDS_L1_CODE, KIDS_PREMIUM_DESIGN } from './kids/kidsPremiumLock';
import type { CatxKind } from './mood/types';
import type { DepartmentThemeTokens } from './themes/tokens';
import type { PremiumHubLayout } from './themes/l1ThemeTypes';

export type CollectionTileInput = {
  slug: string;
  name: string;
  kind: CatxKind;
};

type SubsectionMosaicProps = {
  theme: DepartmentThemeTokens;
  l1Code: string;
  collections: CollectionTileInput[];
  headingId?: string;
  heading?: string;
  subtitle?: string;
  premium?: boolean;
  /** Premium hub layout — drives grid geometry, tile label language and card styling via hubLayoutConfig. */
  hubLayout?: PremiumHubLayout;
  /** slug → one-line feeling under tile title (premium hub). */
  tileFeelingLines?: Record<string, string>;
};

export function SubsectionMosaic({
  theme,
  l1Code,
  collections,
  headingId = 'department-collection-mosaic-heading',
  heading = 'Shop this department',
  subtitle = 'Ten curated collections — each opens a mood-matched shelf of products.',
  premium = false,
  hubLayout = 'editorial',
  tileFeelingLines,
}: SubsectionMosaicProps) {
  if (collections.length === 0) return null;

  const layout: PremiumHubLayout = premium ? hubLayout : 'editorial';
  const config = hubLayoutConfig(layout).mosaic;
  const playfulStorybook = premium && layout === 'playful';

  return (
    <section
      aria-labelledby={headingId}
      className={`department-collection-mosaic space-y-1${premium ? ` department-collection-mosaic--premium${config.sectionModifier}` : ''}`}
      data-department-collection-mosaic={l1Code}
      data-department-mosaic-layout={premium ? layout : 'standard'}
      style={{ ['--department-accent' as string]: theme.accent }}
    >
      <div className={`department-themes-lead${premium ? config.leadModifier : ''}`}>
        <h2 id={headingId} className={ceTokens.sectionHeading}>
          {heading}
        </h2>
        {subtitle ? <p className={ceTokens.sectionSubtitle}>{subtitle}</p> : null}
      </div>
      <ul className={config.gridClass}>
        {collections.map((collection, index) => {
          const featured = config.featuredFirstTile && index === 0;
          const tone = collectionKindTone(collection.kind);
          const tileBg = collectionTileBgUrl(l1Code, collection.slug);
          const href = `/categories/${l1Code}/${collection.slug}`;
          const feelingLine = tileFeelingLines?.[collection.slug];
          const indexLabel = String(index + 1).padStart(2, '0');
          const glyph = playfulStorybook ? kidsChapterGlyph(collection.slug) : null;
          const bentoEnabled =
            playfulStorybook &&
            l1Code === KIDS_L1_CODE &&
            KIDS_PREMIUM_DESIGN.mosaicBentoAnchors;
          const isBentoAnchor =
            bentoEnabled &&
            (KIDS_PREMIUM_DESIGN.mosaicBentoSlugs as readonly string[]).includes(collection.slug);
          const liClassName = [
            featured ? 'sm:col-span-2 lg:col-span-2' : config.liClass,
            isBentoAnchor ? KIDS_PREMIUM_DESIGN.mosaicBentoSpanClass : '',
          ]
            .filter(Boolean)
            .join(' ');
          return (
            <li
              key={collection.slug}
              className={liClassName}
              {...(playfulStorybook ? { 'data-collection-slug': collection.slug } : {})}
              {...(isBentoAnchor ? { 'data-mosaic-bento': collection.slug } : {})}
            >
              <Link
                href={href}
                className={`department-postcard group ${featured ? 'department-postcard--featured' : ''}${premium ? ` department-postcard--premium${config.postcardModifier}` : ''}${playfulStorybook ? ' department-postcard--storybook-luxe' : ''}`}
              >
                <div className="department-postcard__art-frame" aria-hidden>
                  {playfulStorybook && glyph ? (
                    <span className="department-postcard__storybook-glyph">{glyph}</span>
                  ) : null}
                  {playfulStorybook && config.labelPrefix ? (
                    <span className="department-postcard__storybook-chapter-badge">
                      {config.labelPrefix} {indexLabel}
                    </span>
                  ) : null}
                  {premium ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={tileBg}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="department-postcard__art-img"
                    />
                  ) : (
                    <div
                      className="department-postcard__art"
                      style={{ backgroundImage: `url("${tileBg}")` }}
                    />
                  )}
                </div>
                <div className="department-postcard__body">
                  <div className="min-w-0">
                    {premium && config.labelPrefix && !playfulStorybook ? (
                      <p className={config.labelClass}>
                        {config.labelPrefix} {indexLabel}
                      </p>
                    ) : !playfulStorybook ? (
                      <p className="department-postcard__index">
                        {indexLabel}
                        <span
                          className={`ml-2 inline-flex rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide ${tone.badgeBg} ${tone.badgeText}`}
                        >
                          {collectionKindLabel(collection.kind)}
                        </span>
                      </p>
                    ) : null}
                    <p className="department-postcard__name">{collection.name}</p>
                    {feelingLine ? (
                      <p className="department-postcard__feeling">{feelingLine}</p>
                    ) : null}
                  </div>
                  <span
                    className={`department-postcard__arrow${premium ? config.arrowModifier : ''}`}
                    aria-hidden
                  >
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
