import { getOfferTheme } from '../registry.ts';
import type { OfferL1ExperienceTheme } from '../l1ThemeTypes.ts';

const base = getOfferTheme('new-on-eythal');

/** OP5 — New on Eythal L1 hub */
export const newOnEythalL1ExperienceTheme: OfferL1ExperienceTheme = {
  ...base,
  hubEyebrow: 'New on Eythal',
  hubSubtitle:
    'Fresh listings and just-launched styles — be early to the pieces landing on marketplace this week.',
  exploreCtaLabel: 'Explore new arrivals',
  signatureMood: {
    label: 'Fresh drop mood',
    title: 'First look at what just landed',
    blurb: 'New colours, new makers, and first-week discovery energy.',
    query: 'table',
    ctaLabel: 'Browse new arrivals',
  },
};
