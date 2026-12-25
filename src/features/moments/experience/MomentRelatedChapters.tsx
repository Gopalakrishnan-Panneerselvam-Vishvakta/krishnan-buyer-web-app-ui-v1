import Link from 'next/link';
import { ceTokens } from '@/features/catalogue/category-experience/tokens';
import type { MomentChapterLinkView } from '@/lib/bff/catalogue/types';
import { chapterKindLabel, chapterKindTone } from './chapterTone';
import { layeredBackground, momentChapterTileBgUrl } from './momentAssets';
import type { MomentThemeTokens } from './themes/tokens';

/** Keeps the card copy readable over the chapter line art. */
const CARD_VEIL = '90deg, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.45) 55%, rgba(255,255,255,0.04) 100%';

type MomentRelatedChaptersProps = {
  l1Code: string;
  currentSlug: string;
  chapters: MomentChapterLinkView[];
  theme: MomentThemeTokens;
};

export function MomentRelatedChapters({
  l1Code,
  currentSlug,
  chapters,
  theme,
}: MomentRelatedChaptersProps) {
  const items = chapters.filter((chapter) => chapter.slug !== currentSlug).slice(0, 8);
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="moment-related-chapters-heading" className="moment-related-chapters space-y-4">
      <div className="moment-themes-bento__lead">
        <h2 id="moment-related-chapters-heading" className={ceTokens.sectionHeading}>
          More in this life moment
        </h2>
        <p className={ceTokens.sectionSubtitle}>Other chapters you might shop next.</p>
      </div>
      <ul className="flex gap-3 overflow-x-auto pb-1">
        {items.map((chapter) => {
          const tone = chapterKindTone(chapter.kind);
          const artBg = momentChapterTileBgUrl(l1Code, chapter.slug);
          return (
            <li key={chapter.slug} className="min-w-[210px] max-w-[250px] shrink-0">
              <Link
                href={`/moments/${l1Code}/${chapter.slug}`}
                className="moment-related-card"
                style={{
                  ['--moment-accent' as string]: theme.accent,
                  backgroundImage: layeredBackground(artBg, CARD_VEIL),
                }}
              >
                <span
                  className={`inline-flex rounded-full px-2 py-0.5 text-[9px] font-bold uppercase ${tone.badgeBg} ${tone.badgeText}`}
                >
                  {chapterKindLabel(chapter.kind)}
                </span>
                <p className="mt-2 line-clamp-2 text-sm font-bold leading-snug text-slate-900">
                  {chapter.name}
                </p>
                <span className="moment-related-card__arrow" aria-hidden>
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
