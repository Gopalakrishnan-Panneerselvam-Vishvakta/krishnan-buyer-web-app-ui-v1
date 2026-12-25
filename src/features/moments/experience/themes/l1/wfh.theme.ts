import { getMomentTheme } from '../registry';
import type { MomentL1ExperienceTheme } from '../l1ThemeTypes';

const base = getMomentTheme('wfh');

/** Experience Phase 2 — Work-from-home setup */
export const wfhL1ExperienceTheme: MomentL1ExperienceTheme = {
  ...base,
  signatureMood: {
    label: 'Focus mood',
    title: 'A desk that earns its corner',
    blurb: 'Chairs, surfaces, and lighting that keep video calls crisp and deep work calm.',
    query: 'office chair',
    ctaLabel: 'Shop WFH essentials',
  },
};
