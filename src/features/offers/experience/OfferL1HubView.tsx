import { offerL1Label } from '@/features/offers/experience/offerLabels';
import { OfferBreadcrumbs } from './OfferBreadcrumbs';
import { OfferExperienceShell } from './OfferExperienceShell';
import { OfferL1Hero } from './OfferL1Hero';
import { OfferSignatureRail } from './OfferSignatureRail';
import { OfferSubsectionMosaic, type OfferSubsectionTileInput } from './OfferSubsectionMosaic';
import type { OfferL1ExperienceTheme } from './themes/l1ThemeTypes';

export type OfferL1HubPageProps = {
  theme: OfferL1ExperienceTheme;
  subsections: OfferSubsectionTileInput[];
};

export async function OfferL1HubView({ theme, subsections }: OfferL1HubPageProps) {
  const l1Code = theme.l1Code;
  const l1Name = offerL1Label(l1Code);
  const explore = subsections.find((s) => s.slug === 'explore');
  const exploreHref = explore ? `/deals/${l1Code}/explore` : `/deals/${l1Code}`;

  return (
    <OfferExperienceShell variant="l1Hub" l1Code={l1Code}>
      <OfferBreadcrumbs l1Name={l1Name} l1Href={`/deals/${l1Code}`} />
      <OfferL1Hero
        theme={theme}
        title={l1Name}
        subtitle={theme.hubSubtitle ?? 'Pick a subsection — each opens a mood-matched collection.'}
        exploreHref={exploreHref}
        eyebrow={theme.hubEyebrow ?? 'Offers'}
        ctaLabel={theme.exploreCtaLabel ?? `Explore ${l1Name.toLowerCase()}`}
      />
      <OfferSubsectionMosaic theme={theme} l1Code={l1Code} subsections={subsections} />
      <OfferSignatureRail theme={theme} />
    </OfferExperienceShell>
  );
}
