import { getOfferTheme } from '../registry.ts';
import type { OfferL1ExperienceTheme } from '../l1ThemeTypes.ts';

const base = getOfferTheme('clearance');

/** OP7 — Clearance L1 hub */
export const clearanceL1ExperienceTheme: OfferL1ExperienceTheme = {
  ...base,
  hubEyebrow: 'Clearance',
  hubSubtitle:
    'Markdowns, open-box finds, and last-chance inventory — smart saves without the hunt.',
  exploreCtaLabel: 'Explore clearance',
  signatureMood: {
    label: 'Markdown mood',
    title: 'Last-chance prices on great pieces',
    blurb: 'Deep cuts on overstock and seasonal closeouts while stock lasts.',
    query: 'lamp',
    ctaLabel: 'Shop markdowns',
  },
};
