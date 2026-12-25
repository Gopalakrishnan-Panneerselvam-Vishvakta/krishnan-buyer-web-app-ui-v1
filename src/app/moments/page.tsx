import { notFound } from 'next/navigation';
import { DependencyErrorState } from '@/components/common/DependencyErrorState';
import {
  MomentExperienceShell,
  MomentProgramHero,
  MomentProgramHub,
} from '@/features/moments/experience';
import { FIND_YOUR_MOMENTS_HUB_PATH, FIND_YOUR_MOMENTS_LABEL } from '@/features/moments/labels';
import { getMomentTree } from '@/lib/bff/catalogue/client';
import { BffError } from '@/lib/bff/errors';
import { buildPageMetadata } from '@/lib/seo/metadata';

export const metadata = buildPageMetadata({
  title: FIND_YOUR_MOMENTS_LABEL,
  description:
    'Fifteen life themes and 150 curated chapters — shop Find Your Moments on Eythal with home-quality curation.',
  path: FIND_YOUR_MOMENTS_HUB_PATH,
});

export default async function FindYourMomentsIndexPage() {
  try {
    const tree = await getMomentTree();
    const hubs = tree.items ?? [];
    if (hubs.length === 0) {
      notFound();
    }

    const chapterCount = hubs.reduce((sum, hub) => sum + (hub.children?.length ?? 0), 0);

    return (
      <MomentExperienceShell variant="program">
        <MomentProgramHero l1Count={hubs.length} chapterCount={chapterCount} />
        <MomentProgramHub hubs={hubs} />
      </MomentExperienceShell>
    );
  } catch (error) {
    if (error instanceof BffError && error.status === 404) {
      notFound();
    }
    return (
      <div className="mx-auto w-full max-w-[1600px] px-4 py-10">
        <DependencyErrorState
          title={`${FIND_YOUR_MOMENTS_LABEL} isn&apos;t loading right now`}
          detail="Please refresh in a moment while we reconnect to the catalogue."
          retryHref={FIND_YOUR_MOMENTS_HUB_PATH}
        />
      </div>
    );
  }
}
