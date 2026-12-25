import { MomentBreadcrumbs } from '@/features/moments/MomentBreadcrumbs';
import { MomentProductRail } from '@/features/moments/MomentProductRail';
import type { MomentPageResponse } from '@/lib/bff/catalogue/types';
import { getL1ExperienceTheme } from './l1Hubs';
import {
  applyMoodDesignToTheme,
  deriveChapterMood,
  moodProfileToMood,
} from './mood/deriveChapterMood';
import { MomentChapterHero } from './MomentChapterHero';
import { MomentExperienceShell } from './MomentExperienceShell';
import { MomentMoodRail } from './MomentMoodRail';
import { MomentRelatedChapters } from './MomentRelatedChapters';
import { getMomentTheme } from './themes/registry';

type MomentChapterTemplateProps = {
  page: MomentPageResponse;
};

export function MomentChapterTemplate({ page }: MomentChapterTemplateProps) {
  const { context, hero, chapters, rails, moodProfile } = page;
  const baseTheme = getL1ExperienceTheme(context.l1Code) ?? getMomentTheme(context.l1Code);
  const theme = applyMoodDesignToTheme(baseTheme, moodProfile);
  const chapterSlug = context.l2Slug ?? context.slug;
  const mood = moodProfile
    ? moodProfileToMood(moodProfile, context.name)
    : deriveChapterMood({
        code: context.code,
        kind: context.kind,
        l1Code: context.l1Code,
        name: context.name,
      });
  const l1Href = `/moments/${context.l1Code}`;

  return (
    <MomentExperienceShell variant="chapter" l1Code={context.l1Code} chapterSlug={chapterSlug}>
      <MomentBreadcrumbs
        l1Code={context.l1Code}
        l1Name={context.l1Name}
        chapterName={context.name}
      />
      <MomentChapterHero
        theme={theme}
        mood={mood}
        eyebrow={hero.eyebrow}
        title={hero.title}
        subtitle={hero.subtitle}
        kind={context.kind}
        l1Code={context.l1Code}
        chapterSlug={chapterSlug}
        l1Name={context.l1Name}
        l1Href={l1Href}
        imageUrl={hero.imageUrl}
      />
      <div className="space-y-12">
        {rails.map((rail, index) =>
          index === 0 ? (
            <MomentMoodRail key={rail.id} rail={rail} theme={theme} mood={mood} />
          ) : (
            <MomentProductRail key={rail.id} rail={rail} />
          ),
        )}
      </div>
      <MomentRelatedChapters
        l1Code={context.l1Code}
        currentSlug={chapterSlug}
        chapters={chapters}
        theme={theme}
      />
    </MomentExperienceShell>
  );
}
