import Link from 'next/link';
import { ceTokens } from '@/features/catalogue/category-experience/tokens';
import type { OfferSubsectionLinkView } from '@/lib/bff/catalogue/types';
import { layeredOfferBackground, offerSubsectionTileBgUrl } from './offerAssets';
import { offerKindLabel, offerKindTone } from './subsectionTone';
import type { OfferThemeTokens } from './themes/tokens';

const CARD_VEIL =
  '90deg, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.45) 55%, rgba(255,255,255,0.04) 100%';

type OfferRelatedSubsectionsProps = {
  l1Code: string;
  currentSlug: string;
  subsections: OfferSubsectionLinkView[];
  theme: OfferThemeTokens;
};

export function OfferRelatedSubsections({
  l1Code,
  currentSlug,
  subsections,
  theme,
}: OfferRelatedSubsectionsProps) {
  const items = subsections.filter((row) => row.slug !== currentSlug && row.slug !== 'explore').slice(0, 8);
  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby="offer-related-subsections-heading"
      className="offer-related-subsections space-y-4"
      data-offer-related-subsections={l1Code}
    >
      <div className="offer-themes-lead">
        <h2 id="offer-related-subsections-heading" className={ceTokens.sectionHeading}>
          More in this offer rail
        </h2>
        <p className={ceTokens.sectionSubtitle}>Other subsections you might shop next.</p>
      </div>
      <ul className="flex gap-3 overflow-x-auto pb-1">
        {items.map((subsection) => {
          const tone = offerKindTone(subsection.kind);
          const artBg = offerSubsectionTileBgUrl(l1Code, subsection.slug);
          return (
            <li key={subsection.slug} className="min-w-[210px] max-w-[250px] shrink-0">
              <Link
                href={`/deals/${l1Code}/${subsection.slug}`}
                className="offer-postcard flex h-full flex-col rounded-2xl border border-slate-200/80 p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                style={{
                  ['--offer-accent' as string]: theme.accent,
                  backgroundImage: layeredOfferBackground(artBg, CARD_VEIL),
                }}
              >
                <span
                  className={`inline-flex w-fit rounded-full px-2 py-0.5 text-[9px] font-bold uppercase ${tone.badgeBg} ${tone.badgeText}`}
                >
                  {offerKindLabel(subsection.kind)}
                </span>
                <p className="mt-2 line-clamp-2 text-sm font-bold leading-snug text-slate-900">
                  {subsection.name}
                </p>
                <span className="mt-auto pt-3 text-sm font-semibold text-[var(--brand-link)]" aria-hidden>
                  →
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
