import { getMomentTheme } from '../registry';
import type { MomentL1ExperienceTheme } from '../l1ThemeTypes';

const base = getMomentTheme('hosting');

/** Experience Phase 7 — Hosting friends & family */
export const hostingL1ExperienceTheme: MomentL1ExperienceTheme = {
  ...base,
  signatureMood: {
    label: 'Guest-ready',
    title: 'Tables set, stories shared',
    blurb: 'Serveware, seating, and warm touches for evenings when everyone gathers at yours.',
    query: 'dinner set',
    ctaLabel: 'Shop hosting picks',
  },
};
