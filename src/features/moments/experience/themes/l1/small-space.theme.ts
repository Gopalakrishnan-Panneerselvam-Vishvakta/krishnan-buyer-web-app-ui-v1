import { getMomentTheme } from '../registry';
import type { MomentL1ExperienceTheme } from '../l1ThemeTypes';

const base = getMomentTheme('small-space');

/** Experience Phase 12 — Small space, big calm */
export const smallSpaceL1ExperienceTheme: MomentL1ExperienceTheme = {
  ...base,
  signatureMood: {
    label: 'Compact calm',
    title: 'Every centimetre working a little harder',
    blurb: 'Slim storage, multipurpose pieces, and layouts that keep small rooms feeling airy.',
    query: 'storage',
    ctaLabel: 'Shop small-space picks',
  },
};
