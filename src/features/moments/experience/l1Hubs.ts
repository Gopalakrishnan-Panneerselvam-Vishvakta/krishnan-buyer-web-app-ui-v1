import type { MomentL1ExperienceTheme } from './themes/l1ThemeTypes';
import { balconyOutdoorL1ExperienceTheme } from './themes/l1/balcony-outdoor.theme';
import { newHomeL1ExperienceTheme } from './themes/l1/new-home.theme';
import { festiveSpiritualL1ExperienceTheme } from './themes/l1/festive-spiritual.theme';
import { giftingL1ExperienceTheme } from './themes/l1/gifting.theme';
import { homeGymL1ExperienceTheme } from './themes/l1/home-gym.theme';
import { hostingL1ExperienceTheme } from './themes/l1/hosting.theme';
import { housewarmingGiftsL1ExperienceTheme } from './themes/l1/housewarming-gifts.theme';
import { kidsPlayStudyL1ExperienceTheme } from './themes/l1/kids-play-study.theme';
import { kitchenUpgradeL1ExperienceTheme } from './themes/l1/kitchen-upgrade.theme';
import { newBabyL1ExperienceTheme } from './themes/l1/new-baby.theme';
import { refreshRoomL1ExperienceTheme } from './themes/l1/refresh-room.theme';
import { sleepBetterL1ExperienceTheme } from './themes/l1/sleep-better.theme';
import { smallSpaceL1ExperienceTheme } from './themes/l1/small-space.theme';
import { smarterAppliancesL1ExperienceTheme } from './themes/l1/smarter-appliances.theme';
import { wfhL1ExperienceTheme } from './themes/l1/wfh.theme';

const EXPERIENCE_L1_THEMES = new Map<string, MomentL1ExperienceTheme>([
  ['new-home', newHomeL1ExperienceTheme],
  ['wfh', wfhL1ExperienceTheme],
  ['festive-spiritual', festiveSpiritualL1ExperienceTheme],
  ['kids-play-study', kidsPlayStudyL1ExperienceTheme],
  ['gifting', giftingL1ExperienceTheme],
  ['refresh-room', refreshRoomL1ExperienceTheme],
  ['hosting', hostingL1ExperienceTheme],
  ['sleep-better', sleepBetterL1ExperienceTheme],
  ['home-gym', homeGymL1ExperienceTheme],
  ['smarter-appliances', smarterAppliancesL1ExperienceTheme],
  ['kitchen-upgrade', kitchenUpgradeL1ExperienceTheme],
  ['small-space', smallSpaceL1ExperienceTheme],
  ['new-baby', newBabyL1ExperienceTheme],
  ['housewarming-gifts', housewarmingGiftsL1ExperienceTheme],
  ['balcony-outdoor', balconyOutdoorL1ExperienceTheme],
]);

export function getL1ExperienceTheme(l1Code: string): MomentL1ExperienceTheme | null {
  return EXPERIENCE_L1_THEMES.get(l1Code) ?? null;
}

export function isExperienceL1Hub(l1Code: string): boolean {
  return EXPERIENCE_L1_THEMES.has(l1Code);
}

export function listExperienceL1HubCodes(): string[] {
  return [...EXPERIENCE_L1_THEMES.keys()];
}
