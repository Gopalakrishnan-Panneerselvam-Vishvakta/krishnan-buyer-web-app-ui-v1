import { getMomentTheme } from '../registry';
import type { MomentL1ExperienceTheme } from '../l1ThemeTypes';

const base = getMomentTheme('kids-play-study');

/** Experience Phase 4 — Kids' play & study */
export const kidsPlayStudyL1ExperienceTheme: MomentL1ExperienceTheme = {
  ...base,
  signatureMood: {
    label: 'Play & focus',
    title: 'Rooms that grow from crayons to homework',
    blurb: 'Study nooks, storage, and playful pieces that stay safe and cheerful as they grow.',
    query: 'study table',
    ctaLabel: 'Shop kids room picks',
  },
};
