import { getOfferTheme } from '../registry.ts';
import type { OfferL1ExperienceTheme } from '../l1ThemeTypes.ts';

const base = getOfferTheme('bundle-save');

/** OP8 — Bundle & save L1 hub */
export const bundleSaveL1ExperienceTheme: OfferL1ExperienceTheme = {
  ...base,
  hubEyebrow: 'Bundle & save',
  hubSubtitle:
    'Complete sets and multi-piece kits with bundle pricing — furnish a room in one thoughtful pass.',
  exploreCtaLabel: 'Explore bundles',
  signatureMood: {
    label: 'Set savings mood',
    title: 'Better together, priced as a set',
    blurb: 'Coordinated bundles for dining, sleep, and workspace refresh projects.',
    query: 'dining',
    ctaLabel: 'Shop bundle sets',
  },
};
