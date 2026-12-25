import { getMomentTheme } from '../registry';
import type { MomentL1ExperienceTheme } from '../l1ThemeTypes';

const base = getMomentTheme('sleep-better');

/** Experience Phase 8 — Sleep better tonight */
export const sleepBetterL1ExperienceTheme: MomentL1ExperienceTheme = {
  ...base,
  signatureMood: {
    label: 'Rest mood',
    title: 'Layers that invite an earlier lights-out',
    blurb: 'Mattresses, pillows, and bedding picks for cooler, calmer nights.',
    query: 'pillow',
    ctaLabel: 'Shop sleep essentials',
  },
};
