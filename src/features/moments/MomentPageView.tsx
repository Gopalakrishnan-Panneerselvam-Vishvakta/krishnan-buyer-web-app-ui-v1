import Link from 'next/link';
import { MomentChapterTemplate } from '@/features/moments/experience/MomentChapterTemplate';
import { MomentL1HubView } from '@/features/moments/experience/MomentL1HubView';
import { isExperienceL1Hub } from '@/features/moments/experience/l1Hubs';
import { MomentBreadcrumbs } from './MomentBreadcrumbs';
import { MomentChapterGrid } from './MomentChapterGrid';
import { MomentProductRail } from './MomentProductRail';
import { ceTokens } from '@/features/catalogue/category-experience/tokens';
import type { MomentPageResponse } from '@/lib/bff/catalogue/types';

type MomentPageViewProps = {
  page: MomentPageResponse;
};

export async function MomentPageView({ page }: MomentPageViewProps) {
  const { context } = page;
  if (context.level === 1 && isExperienceL1Hub(context.l1Code)) {
    return <MomentL1HubView page={page} />;
  }

  if (context.level === 2) {
    return <MomentChapterTemplate page={page} />;
  }

  const { hero, chapters, rails } = page;
  const isHub = context.level === 1;
  const exploreChapter = chapters.find((chapter) => chapter.slug === 'explore');
  const exploreHref =
    exploreChapter != null
      ? `/moments/${context.l1Code}/${exploreChapter.slug}`
      : context.canonicalPath;

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-10">
      <MomentBreadcrumbs
        l1Code={context.l1Code}
        l1Name={context.l1Name}
        chapterName={isHub ? undefined : context.name}
      />

      <header className="rounded-2xl border border-slate-200/80 bg-gradient-to-br from-slate-50 via-white to-sky-50/40 px-6 py-8 sm:px-10">
        {hero.eyebrow ? <p className={ceTokens.eyebrow}>{hero.eyebrow}</p> : null}
        <h1 className={`${ceTokens.pageTitle} mt-2`}>{hero.title}</h1>
        {hero.subtitle ? <p className={`${ceTokens.introText} mt-3`}>{hero.subtitle}</p> : null}
        {hero.ctaLabel ? (
          <Link
            href={exploreHref}
            className="mt-5 inline-flex rounded-md bg-[var(--brand-blue)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--brand-blue-dark)]"
          >
            {hero.ctaLabel}
          </Link>
        ) : null}
      </header>

      {isHub && chapters.length > 0 ? (
        <MomentChapterGrid l1Code={context.l1Code} chapters={chapters} />
      ) : null}

      <div className="space-y-12">
        {rails.map((rail) => (
          <MomentProductRail key={rail.id} rail={rail} />
        ))}
      </div>
    </div>
  );
}
