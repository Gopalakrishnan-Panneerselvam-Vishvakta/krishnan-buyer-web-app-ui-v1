import { getMomentTheme } from '../registry';
import type { MomentL1ExperienceTheme } from '../l1ThemeTypes';

const base = getMomentTheme('balcony-outdoor');

/** Experience Phase 15 — Balcony & outdoor moments (final L1 hub) */
export const balconyOutdoorL1ExperienceTheme: MomentL1ExperienceTheme = {
  ...base,
  signatureMood: {
    label: 'Open air',
    title: 'Balconies that breathe with you',
    blurb: 'Planters, seating, and shade for the outdoor corners you actually use.',
    query: 'planter',
    ctaLabel: 'Shop outdoor picks',
  },
};
