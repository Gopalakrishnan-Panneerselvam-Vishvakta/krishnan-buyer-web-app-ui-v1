import { getMomentTheme } from '../registry';
import type { MomentL1ExperienceTheme } from '../l1ThemeTypes';

const base = getMomentTheme('new-baby');

/** Experience Phase 13 — Welcoming a new baby */
export const newBabyL1ExperienceTheme: MomentL1ExperienceTheme = {
  ...base,
  signatureMood: {
    label: 'Gentle start',
    title: 'A nursery that feels soft from day one',
    blurb: 'Feeding, sleep, and care essentials for the first weeks at home together.',
    query: 'baby',
    ctaLabel: 'Shop nursery picks',
  },
};
