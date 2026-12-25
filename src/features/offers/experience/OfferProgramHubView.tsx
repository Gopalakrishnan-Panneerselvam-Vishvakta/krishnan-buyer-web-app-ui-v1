import { offerProgramHubStats, offerSubsectionsForL1 } from '@/features/offers/navFromManifest';
import { OfferExperienceShell } from './OfferExperienceShell';
import { OfferProgramHero, OfferProgramPillars, type OfferPillarCard } from './OfferProgramHub';
import { OfferSubsectionMosaic } from './OfferSubsectionMosaic';
import { offerL1Label } from './offerLabels';
import { listOfferThemes } from './themes/registry';

export function OfferProgramHubView() {
  const stats = offerProgramHubStats();
  const pillars: OfferPillarCard[] = listOfferThemes().map((theme) => ({
    theme,
    l1Name: offerL1Label(theme.l1Code),
    href: `/deals/${theme.l1Code}`,
    subsectionCount: stats.l2Count / stats.l1Count,
  }));

  return (
    <OfferExperienceShell variant="program">
      <OfferProgramHero
        stats={[
          { label: 'Offer rails', value: String(stats.l1Count) },
          { label: 'Subsections', value: String(stats.l2Count) },
        ]}
      />
      <OfferProgramPillars pillars={pillars} />
      <div className="page-shell space-y-14 pb-6">
        {listOfferThemes().map((theme) => (
          <section
            key={theme.l1Code}
            id={`offer-rail-${theme.l1Code}`}
            data-offer-program-rail={theme.l1Code}
            className="scroll-mt-24"
          >
            <OfferSubsectionMosaic
              theme={theme}
              l1Code={theme.l1Code}
              subsections={offerSubsectionsForL1(theme.l1Code)}
              headingId={`offer-rail-${theme.l1Code}-heading`}
              heading={offerL1Label(theme.l1Code)}
              subtitle={theme.tagline}
            />
          </section>
        ))}
      </div>
    </OfferExperienceShell>
  );
}
