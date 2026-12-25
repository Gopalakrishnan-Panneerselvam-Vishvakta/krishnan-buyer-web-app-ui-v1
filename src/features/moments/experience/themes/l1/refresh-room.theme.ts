import { getMomentTheme } from '../registry';
import type { MomentL1ExperienceTheme } from '../l1ThemeTypes';

const base = getMomentTheme('refresh-room');

/** Experience Phase 6 — Refresh a room */
export const refreshRoomL1ExperienceTheme: MomentL1ExperienceTheme = {
  ...base,
  signatureMood: {
    label: 'Room reset',
    title: 'Small swaps, noticeably better energy',
    blurb: 'Textiles, lighting, and accents that refresh a room without a full renovation.',
    query: 'cushion',
    ctaLabel: 'Shop refresh picks',
  },
};
