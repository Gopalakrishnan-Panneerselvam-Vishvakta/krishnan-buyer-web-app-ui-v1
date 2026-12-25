import type { OfferL1ExperienceTheme } from './themes/l1ThemeTypes.ts';
import { bestSellersL1ExperienceTheme } from './themes/l1/best-sellers.theme.ts';
import { bundleSaveL1ExperienceTheme } from './themes/l1/bundle-save.theme.ts';
import { clearanceL1ExperienceTheme } from './themes/l1/clearance.theme.ts';
import { memberOffersL1ExperienceTheme } from './themes/l1/member-offers.theme.ts';
import { newOnEythalL1ExperienceTheme } from './themes/l1/new-on-eythal.theme.ts';
import { todaysDealsL1ExperienceTheme } from './themes/l1/todays-deals.theme.ts';

const EXPERIENCE_L1_THEMES = new Map<string, OfferL1ExperienceTheme>([
  ['todays-deals', todaysDealsL1ExperienceTheme],
  ['best-sellers', bestSellersL1ExperienceTheme],
  ['new-on-eythal', newOnEythalL1ExperienceTheme],
  ['member-offers', memberOffersL1ExperienceTheme],
  ['clearance', clearanceL1ExperienceTheme],
  ['bundle-save', bundleSaveL1ExperienceTheme],
]);

export function getL1ExperienceTheme(l1Code: string): OfferL1ExperienceTheme | null {
  return EXPERIENCE_L1_THEMES.get(l1Code) ?? null;
}

export function isExperienceL1Hub(l1Code: string): boolean {
  return EXPERIENCE_L1_THEMES.has(l1Code);
}

export function listExperienceL1HubCodes(): string[] {
  return [...EXPERIENCE_L1_THEMES.keys()];
}
