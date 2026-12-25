import { getMomentTheme } from '../registry';
import type { MomentL1ExperienceTheme } from '../l1ThemeTypes';

const base = getMomentTheme('home-gym');

/** Experience Phase 9 — Home gym & active living */
export const homeGymL1ExperienceTheme: MomentL1ExperienceTheme = {
  ...base,
  signatureMood: {
    label: 'Move mood',
    title: 'Sweat sessions without leaving home',
    blurb: 'Mats, weights, and gear that fit a corner and keep you showing up.',
    query: 'yoga mat',
    ctaLabel: 'Shop home gym picks',
  },
};
