import { getMomentTheme } from '../registry';
import type { MomentL1ExperienceTheme } from '../l1ThemeTypes';

const base = getMomentTheme('housewarming-gifts');

/** Experience Phase 14 — Housewarming gifts to bring */
export const housewarmingGiftsL1ExperienceTheme: MomentL1ExperienceTheme = {
  ...base,
  signatureMood: {
    label: 'On the doorstep',
    title: 'Gifts that feel at home the moment they unwrap',
    blurb: 'Thoughtful picks to carry to a new address — useful, beautiful, and easy to love.',
    query: 'vase',
    ctaLabel: 'Shop housewarming gifts',
  },
};
