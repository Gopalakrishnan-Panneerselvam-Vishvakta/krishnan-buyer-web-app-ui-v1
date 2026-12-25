import Link from 'next/link';
import { ScrollCarousel } from '@/components/commerce/ScrollCarousel';
import { ceTokens } from '@/features/catalogue/category-experience/tokens';
import type { CollectionLinkView } from './chapterTypes';
import { collectionTileBgUrl, layeredDepartmentBackground } from './departmentAssets';
import { collectionKindLabel, collectionKindTone } from './collectionTone';
import type { DepartmentThemeTokens } from './themes/tokens';

const CARD_VEIL =
  '90deg, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.45) 55%, rgba(255,255,255,0.04) 100%';

type CategoryRelatedSubsectionsProps = {
  l1Code: string;
  currentSlug: string;
  subsections: CollectionLinkView[];
  theme: DepartmentThemeTokens;
  premium?: boolean;
  tileFeelingLines?: Record<string, string>;
};

export function CategoryRelatedSubsections({
  l1Code,
  currentSlug,
  subsections,
  theme,
  premium = false,
  tileFeelingLines,
}: CategoryRelatedSubsectionsProps) {
  const items = subsections.filter((row) => row.slug !== currentSlug).slice(0, 8);
  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby="department-related-collections-heading"
      className={`department-related-collections space-y-4${premium ? ' department-related-collections--premium' : ''}`}
      data-department-related-collections={l1Code}
    >
      <div className="department-themes-lead">
        <h2 id="department-related-collections-heading" className={ceTokens.sectionHeading}>
          More in this department
        </h2>
        <p className={ceTokens.sectionSubtitle}>Other collections you might shop next.</p>
      </div>
      <ScrollCarousel ariaLabel="More in this department">
        {items.map((collection) => {
          const tone = collectionKindTone(collection.kind);
          const artBg = collectionTileBgUrl(l1Code, collection.slug);
          const feelingLine = tileFeelingLines?.[collection.slug];
          const href = `/categories/${l1Code}/${collection.slug}`;

          if (premium) {
            return (
              <div key={collection.slug} className="w-[165px] shrink-0 sm:w-[195px]">
                <Link
                  href={href}
                  className="department-postcard department-postcard--premium department-related-postcard group h-full"
                  style={{ ['--department-accent' as string]: theme.accent }}
                >
                  <div className="department-postcard__art-frame" aria-hidden>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={artBg}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="department-postcard__art-img"
                    />
                  </div>
                  <div className="department-postcard__body">
                    <div className="min-w-0">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-[9px] font-bold uppercase ${tone.badgeBg} ${tone.badgeText}`}
                      >
                        {collectionKindLabel(collection.kind)}
                      </span>
                      <p className="department-postcard__name mt-1">{collection.name}</p>
                      {feelingLine ? <p className="department-postcard__feeling">{feelingLine}</p> : null}
                    </div>
                    <span className="department-postcard__arrow" aria-hidden>
                      →
                    </span>
                  </div>
                </Link>
              </div>
            );
          }

          return (
            <div key={collection.slug} className="w-[160px] shrink-0 sm:w-[185px]">
              <Link
                href={href}
                className="department-postcard flex h-full flex-col rounded-2xl border border-slate-200/80 p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                style={{
                  ['--department-accent' as string]: theme.accent,
                  backgroundImage: layeredDepartmentBackground(artBg, CARD_VEIL),
                }}
              >
                <span
                  className={`inline-flex w-fit rounded-full px-2 py-0.5 text-[9px] font-bold uppercase ${tone.badgeBg} ${tone.badgeText}`}
                >
                  {collectionKindLabel(collection.kind)}
                </span>
                <p className="mt-2 line-clamp-2 text-sm font-bold leading-snug text-slate-900">
                  {collection.name}
                </p>
                <span className="mt-auto pt-3 text-sm font-semibold text-[var(--brand-link)]" aria-hidden>
                  →
                </span>
              </Link>
            </div>
          );
        })}
      </ScrollCarousel>
    </section>
  );
}
