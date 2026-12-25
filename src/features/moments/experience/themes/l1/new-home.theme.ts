import { getMomentTheme } from '../registry';
import type { MomentL1ExperienceTheme } from '../l1ThemeTypes';

const base = getMomentTheme('new-home');

/** Experience Phase 1 — Moving into a new home */
export const newHomeL1ExperienceTheme: MomentL1ExperienceTheme = {
  ...base,
  signatureMood: {
    label: 'Move-in mood',
    title: 'First keys, first corners that feel like yours',
    blurb: 'Soft essentials and small upgrades that make empty rooms feel lived-in.',
    query: 'home decor',
    ctaLabel: 'Shop move-in picks',
  },
};
