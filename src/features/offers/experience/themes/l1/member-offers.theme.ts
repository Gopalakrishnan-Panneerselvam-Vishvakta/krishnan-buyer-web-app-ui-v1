import { getOfferTheme } from '../registry.ts';
import type { OfferL1ExperienceTheme } from '../l1ThemeTypes.ts';

const base = getOfferTheme('member-offers');

/** OP6 — Member-only offers L1 hub */
export const memberOffersL1ExperienceTheme: OfferL1ExperienceTheme = {
  ...base,
  hubEyebrow: 'Member offers',
  hubSubtitle:
    'Extra savings and perks reserved for signed-in shoppers — unlock member pricing on select picks.',
  exploreCtaLabel: 'Explore member perks',
  signatureMood: {
    label: 'Member perk mood',
    title: 'Rewards that feel personal',
    blurb: 'Member-only pricing on home essentials and upgrade-worthy splurges.',
    query: 'chair',
    ctaLabel: 'Shop member picks',
  },
};
