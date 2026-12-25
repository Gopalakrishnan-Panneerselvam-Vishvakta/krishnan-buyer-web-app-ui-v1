import { MomentBreadcrumbs } from '@/features/moments/MomentBreadcrumbs';
import { MomentProductRail } from '@/features/moments/MomentProductRail';
import type { MomentPageResponse } from '@/lib/bff/catalogue/types';
import { getL1ExperienceTheme } from './l1Hubs';
import { MomentChapterMosaic } from './MomentChapterMosaic';
import { MomentExperienceShell } from './MomentExperienceShell';
import { MomentL1Hero } from './MomentL1Hero';
import { MomentSignatureRail } from './MomentSignatureRail';

type MomentL1HubViewProps = {
  page: MomentPageResponse;
};

export async function MomentL1HubView({ page }: MomentL1HubViewProps) {
  const { context, hero, chapters, rails } = page;
  const theme = getL1ExperienceTheme(context.l1Code);
  if (!theme) return null;

  const exploreChapter = chapters.find((chapter) => chapter.slug === 'explore');
  const exploreHref =
    exploreChapter != null
      ? `/moments/${context.l1Code}/${exploreChapter.slug}`
      : context.canonicalPath;

  return (
    <MomentExperienceShell variant="l1Hub" l1Code={context.l1Code}>
      <MomentBreadcrumbs l1Code={context.l1Code} l1Name={context.l1Name} />
      <MomentL1Hero
        theme={theme}
        eyebrow={hero.eyebrow}
        title={hero.title}
        subtitle={hero.subtitle}
        exploreHref={exploreHref}
        ctaLabel={hero.ctaLabel}
        imageUrl={hero.imageUrl}
      />
      <MomentChapterMosaic
        theme={theme}
        l1Code={context.l1Code}
        chapters={chapters.map((chapter) => ({
          slug: chapter.slug,
          name: chapter.name,
          kind: chapter.kind,
        }))}
      />
      <MomentSignatureRail theme={theme} />
      <div className="space-y-12">
        {rails.map((rail) => (
          <MomentProductRail key={rail.id} rail={rail} />
        ))}
      </div>
    </MomentExperienceShell>
  );
}
