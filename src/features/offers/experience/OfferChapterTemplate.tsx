import type { OfferPageResponse } from '@/lib/bff/catalogue/types';
import { OfferBreadcrumbs } from './OfferBreadcrumbs';
import { OfferChapterHero } from './OfferChapterHero';
import { OfferExperienceShell } from './OfferExperienceShell';
import { OfferMoodRail } from './OfferMoodRail';
import { OfferProductRail } from './OfferProductRail';
import { OfferRelatedSubsections } from './OfferRelatedSubsections';
import { getL1ExperienceTheme } from './l1Hubs';
import {
  applyMoodDesignToTheme,
  deriveOfferMood,
  moodProfileToMood,
} from './mood/deriveOfferMood';
import type { OfferKind } from './mood/types';
import { getOfferTheme } from './themes/registry';

export type OfferChapterTemplateProps = {
  page: OfferPageResponse;
};

export function OfferChapterTemplate({ page }: OfferChapterTemplateProps) {
  const { context, hero, subsections, rails, moodProfile } = page;
  const baseTheme = getL1ExperienceTheme(context.l1Code) ?? getOfferTheme(context.l1Code);
  const theme = applyMoodDesignToTheme(baseTheme, moodProfile);
  const subsectionSlug = context.l2Slug ?? context.slug;
  const mood = moodProfile
    ? moodProfileToMood(moodProfile, context.name)
    : deriveOfferMood({
        l1Code: context.l1Code,
        offerCode: context.code,
        slug: subsectionSlug,
        name: context.name,
        kind: context.kind as OfferKind,
      });
  const l1Href = `/deals/${context.l1Code}`;
  const l1Name = context.l1Name;
  const eyebrow = hero.eyebrow ?? moodProfile?.design?.eyebrow;

  return (
    <OfferExperienceShell variant="chapter" l1Code={context.l1Code} subsectionSlug={subsectionSlug}>
      <OfferBreadcrumbs l1Name={l1Name} l1Href={l1Href} subsectionName={context.name} />
      <OfferChapterHero
        theme={theme}
        mood={mood}
        eyebrow={eyebrow}
        title={hero.title || context.name}
        subtitle={hero.subtitle}
        kind={context.kind}
        l1Code={context.l1Code}
        subsectionSlug={subsectionSlug}
        l1Name={l1Name}
        l1Href={l1Href}
        imageUrl={hero.imageUrl}
      />
      <div className="space-y-12">
        {rails.map((rail, index) =>
          index === 0 ? (
            <OfferMoodRail
              key={rail.id}
              theme={theme}
              mood={mood}
              title={moodProfile?.railLabels?.primary ?? rail.title}
              querySummary={moodProfile?.primaryQuerySummary}
            >
              <OfferProductRail
                rail={rail}
                embedded
                dataMarker={rail.products.items.length > 0 ? 'primary' : 'empty'}
              />
            </OfferMoodRail>
          ) : (
            <OfferProductRail key={rail.id} rail={rail} />
          ),
        )}
        {rails.length === 0 ? (
          <OfferMoodRail theme={theme} mood={mood} title={mood.headline}>
            <p className="text-sm text-slate-600">Product rails will appear when catalogue data is seeded.</p>
          </OfferMoodRail>
        ) : null}
      </div>
      <OfferRelatedSubsections
        l1Code={context.l1Code}
        currentSlug={subsectionSlug}
        subsections={subsections}
        theme={theme}
      />
    </OfferExperienceShell>
  );
}
