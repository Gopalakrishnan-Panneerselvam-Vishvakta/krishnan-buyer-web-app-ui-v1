import { getMomentTheme } from '../registry';
import type { MomentL1ExperienceTheme } from '../l1ThemeTypes';

const base = getMomentTheme('gifting');

/** Experience Phase 5 — Gifting someone you love */
export const giftingL1ExperienceTheme: MomentL1ExperienceTheme = {
  ...base,
  signatureMood: {
    label: 'Thoughtful giving',
    title: 'Presents that feel personal, not rushed',
    blurb: 'Curated ideas for birthdays, milestones, and the people who deserve something special.',
    query: 'gift set',
    ctaLabel: 'Shop gift ideas',
  },
};
