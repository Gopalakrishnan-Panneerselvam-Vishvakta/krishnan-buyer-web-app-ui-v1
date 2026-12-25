import { getOfferTheme } from '../registry.ts';
import type { OfferL1ExperienceTheme } from '../l1ThemeTypes.ts';

const base = getOfferTheme('best-sellers');

/** OP4 — Best Sellers L1 hub */
export const bestSellersL1ExperienceTheme: OfferL1ExperienceTheme = {
  ...base,
  hubEyebrow: 'Best Sellers',
  hubSubtitle:
    'Crowd-tested favourites across departments — follow the picks other shoppers keep adding to cart.',
  exploreCtaLabel: 'Explore best sellers',
  signatureMood: {
    label: 'Top-rated mood',
    title: 'The pieces people come back for',
    blurb: 'Proven comfort, strong reviews, and steady demand week after week.',
    query: 'bed',
    ctaLabel: 'Shop crowd favourites',
  },
};
