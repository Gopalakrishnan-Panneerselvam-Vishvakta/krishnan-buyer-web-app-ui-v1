import { getMomentTheme } from '../registry';
import type { MomentL1ExperienceTheme } from '../l1ThemeTypes';

const base = getMomentTheme('smarter-appliances');

/** Experience Phase 10 — Smarter everyday appliances */
export const smarterAppliancesL1ExperienceTheme: MomentL1ExperienceTheme = {
  ...base,
  signatureMood: {
    label: 'Everyday ease',
    title: 'Chores that take less of your evening',
    blurb: 'Appliances and small upgrades that lighten cooking, cleaning, and daily routines.',
    query: 'mixer',
    ctaLabel: 'Shop smart appliances',
  },
};
