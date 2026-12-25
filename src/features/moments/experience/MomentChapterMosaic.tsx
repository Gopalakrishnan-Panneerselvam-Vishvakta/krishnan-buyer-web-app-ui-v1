import Link from 'next/link';
import { ceTokens } from '@/features/catalogue/category-experience/tokens';
import { chapterKindLabel, chapterKindTone } from './chapterTone';
import { momentChapterTileBgUrl } from './momentAssets';
import type { MomentThemeTokens } from './themes/tokens';

type ChapterTile = { slug: string; name: string; kind?: string };

type MomentChapterMosaicProps = {
  theme: MomentThemeTokens;
  l1Code: string;
  chapters: ChapterTile[];
};

export function MomentChapterMosaic({ theme, l1Code, chapters }: MomentChapterMosaicProps) {
  const items = chapters.filter((chapter) => chapter.slug !== 'explore');
  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby="moment-chapter-mosaic-heading"
      className="moment-chapter-mosaic space-y-5"
      data-moment-chapter-mosaic={l1Code}
      style={{ ['--moment-accent' as string]: theme.accent }}
    >
      <div className="moment-themes-bento__lead">
        <h2 id="moment-chapter-mosaic-heading" className={ceTokens.sectionHeading}>
          Shop by chapter
        </h2>
        <p className={ceTokens.sectionSubtitle}>
          Nine curated paths through this life moment — each with its own mood and product picks.
        </p>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((chapter, index) => {
          const featured = index === 0;
          const tone = chapterKindTone(chapter.kind ?? 'category');
          const tileBg = momentChapterTileBgUrl(l1Code, chapter.slug);
          return (
            <li key={chapter.slug} className={featured ? 'sm:col-span-2 lg:col-span-2' : ''}>
              <Link
                href={`/moments/${l1Code}/${chapter.slug}`}
                className={`moment-postcard group ${featured ? 'moment-postcard--featured' : ''}`}
              >
                <div className="moment-postcard__art-frame" aria-hidden>
                  <div
                    className="moment-postcard__art"
                    style={{ backgroundImage: `url("${tileBg}")` }}
                  />
                </div>
                <div className="moment-postcard__body">
                  <div className="min-w-0">
                    <p className="moment-postcard__index">
                      {String(index + 1).padStart(2, '0')}
                      <span
                        className={`ml-2 inline-flex rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide ${tone.badgeBg} ${tone.badgeText}`}
                      >
                        {chapterKindLabel(chapter.kind ?? 'category')}
                      </span>
                    </p>
                    <p className="moment-postcard__name">{chapter.name}</p>
                  </div>
                  <span className="moment-postcard__arrow" aria-hidden>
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
