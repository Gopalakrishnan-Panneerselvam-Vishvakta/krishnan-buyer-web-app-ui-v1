import { getMomentTheme } from '../registry';
import type { MomentL1ExperienceTheme } from '../l1ThemeTypes';

const base = getMomentTheme('kitchen-upgrade');

/** Experience Phase 11 — Kitchen upgrade week */
export const kitchenUpgradeL1ExperienceTheme: MomentL1ExperienceTheme = {
  ...base,
  signatureMood: {
    label: 'Cook & serve',
    title: 'A kitchen that makes weeknights feel like a treat',
    blurb: 'Pans, storage, and serveware that turn everyday cooking into something you look forward to.',
    query: 'cookware',
    ctaLabel: 'Shop kitchen upgrades',
  },
};
