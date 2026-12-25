import Link from 'next/link';
import { chapterKindLabel, chapterKindTone } from './chapterTone';
import { layeredBackground, momentChapterTileBgUrl } from './momentAssets';
import type { ChapterPreview } from './programBento';

type MomentChapterMiniTileProps = {
  href: string;
  chapter: ChapterPreview;
  l1Code: string;
  accent: string;
  accentSoft: string;
  /** Hide third preview on narrow viewports (P2 mobile disclosure). */
  hideOnMobile?: boolean;
};

export function MomentChapterMiniTile({
  href,
  chapter,
  l1Code,
  accent,
  accentSoft,
  hideOnMobile = false,
}: MomentChapterMiniTileProps) {
  const tone = chapterKindTone(chapter.kind);
  const tileBg = momentChapterTileBgUrl(l1Code, chapter.slug);
  // Light left-heavy veil: label stays readable, per-chapter motif shows on the right.
  const tileOverlay = `90deg, rgba(255,255,255,0.92) 0%, ${accentSoft}66 55%, rgba(255,255,255,0.08) 100%`;

  return (
    <Link
      href={href}
      className={`moment-chapter-mini moment-chapter-mini__art ring-1 ${tone.tileRing} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--moment-accent)] ${hideOnMobile ? 'moment-chapter-mini--hidden-mobile' : ''}`}
      style={{
        ['--moment-accent' as string]: accent,
        borderTop: `2px solid ${accent}`,
        backgroundImage: layeredBackground(tileBg, tileOverlay),
      }}
    >
      <div className="px-2.5 py-2">
        <span
          className={`mb-1 inline-block rounded-full px-1.5 py-0.5 text-[0.625rem] font-bold uppercase tracking-wide ${tone.badgeBg} ${tone.badgeText}`}
        >
          {chapterKindLabel(chapter.kind)}
        </span>
        <span className="moment-chapter-mini__label">{chapter.name}</span>
      </div>
    </Link>
  );
}
