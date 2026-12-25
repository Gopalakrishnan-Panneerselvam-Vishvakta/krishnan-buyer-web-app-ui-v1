import { getMomentTheme } from '../registry';
import type { MomentL1ExperienceTheme } from '../l1ThemeTypes';

const base = getMomentTheme('festive-spiritual');

/** Experience Phase 3 — Festive & spiritual corner */
export const festiveSpiritualL1ExperienceTheme: MomentL1ExperienceTheme = {
  ...base,
  signatureMood: {
    label: 'Gathering glow',
    title: 'Light the corner where traditions live',
    blurb: 'Diyas, décor, and calm accents for festivals, prayer, and quiet ritual at home.',
    query: 'diya',
    ctaLabel: 'Shop festive picks',
  },
};
