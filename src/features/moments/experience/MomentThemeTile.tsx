import Link from 'next/link';
import type { CategoryTreeNodeView } from '@/lib/bff/catalogue/types';
import { MomentChapterMiniTile } from './MomentChapterMiniTile';
import { layeredBackground, momentL1ProgramCardBgUrl } from './momentAssets';
import {
  chapterPath,
  hubPath,
  isProgramBentoFeatured,
  isProgramBentoSpotlight,
  pickChapterPreviews,
} from './programBento';
import type { MomentThemeTokens } from './themes/tokens';

type MomentThemeTileProps = {
  hub: CategoryTreeNodeView;
  theme: MomentThemeTokens;
  index: number;
};

export function MomentThemeTile({ hub, theme, index }: MomentThemeTileProps) {
  const featured = isProgramBentoFeatured(index);
  const spotlight = isProgramBentoSpotlight(index);
  const cardBg = momentL1ProgramCardBgUrl(hub.code);
  // Fade left-to-right so copy stays readable while the right-side line art shows through.
  const cardGradientOverlay = `90deg, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.72) 48%, rgba(255,255,255,0.06) 100%`;
  const { previews, moreCount, total } = pickChapterPreviews(hub);
  const explore = hub.children?.find((c) => c.slug === 'explore');

  const tileClass = [
    'moment-theme-tile h-full',
    featured ? 'moment-theme-tile--featured' : '',
    spotlight ? 'moment-theme-tile--spotlight' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article
      className={tileClass}
      data-moment-theme-tile={hub.code}
      style={{
        ['--moment-accent' as string]: theme.accent,
        ['--moment-accent-soft' as string]: theme.accentSoft,
      }}
    >
      <div className="moment-theme-tile__atmosphere">
        <span className="moment-theme-tile__ambient moment-theme-tile__ambient--tr" aria-hidden />
        <span className="moment-theme-tile__ambient moment-theme-tile__ambient--bl" aria-hidden />
        <span className="moment-theme-tile__texture" aria-hidden />
        <div
          className={`moment-theme-tile__header-bg px-4 py-4 sm:px-5 ${featured ? 'sm:py-5' : ''}`}
          style={{
            backgroundImage: layeredBackground(cardBg, cardGradientOverlay),
          }}
        >
          <div className="moment-theme-tile__header-inner">
            <div className="min-w-0 max-w-[62%] sm:max-w-[58%]">
              <p className="moment-theme-tile__index">
                {String(index + 1).padStart(2, '0')}
                {featured ? ' — Featured life theme' : ''}
              </p>
              <Link
                href={hubPath(hub)}
                className="text-lg font-bold leading-snug text-slate-900 hover:text-[var(--brand-link)] hover:underline sm:text-xl"
              >
                {hub.name}
              </Link>
              <p className="mt-1 text-sm font-medium italic leading-snug text-slate-700">
                {theme.momentFeeling}
              </p>
              <p className="mt-1 text-sm leading-snug text-slate-600">{theme.tagline}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="moment-theme-tile__body">
        <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
          {total} chapters
        </p>
        <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {previews.map((chapter, previewIndex) => (
            <li key={chapter.slug}>
              <MomentChapterMiniTile
                href={chapterPath(hub, chapter.slug)}
                chapter={chapter}
                l1Code={hub.code}
                accent={theme.accent}
                accentSoft={theme.accentSoft}
                hideOnMobile={previewIndex === 2}
              />
            </li>
          ))}
        </ul>
        {moreCount > 0 ? (
          <Link href={hubPath(hub)} className="moment-theme-tile__more-link">
            +{moreCount} more chapters
          </Link>
        ) : null}
        {total > 2 ? (
          <Link href={hubPath(hub)} className="moment-theme-tile__view-all-mobile">
            View all {total} chapters →
          </Link>
        ) : null}
        <div className="moment-theme-tile__cta-row">
          <Link href={hubPath(hub)} className="moment-theme-tile__cta-primary">
            Enter {hub.name}
          </Link>
          {explore ? (
            <Link href={chapterPath(hub, explore.slug)} className="moment-theme-tile__cta-ghost">
              Start with {explore.name}
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}
