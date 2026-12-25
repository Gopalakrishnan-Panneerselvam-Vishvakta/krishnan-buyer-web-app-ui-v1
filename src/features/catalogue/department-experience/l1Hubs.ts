import type { DepartmentL1ExperienceTheme } from './themes/l1ThemeTypes';
import { furnitureHomeAndOfficeL1ExperienceTheme } from './themes/l1/furniture-home-and-office.theme.ts';
import { kidsExclusiveL1ExperienceTheme } from './themes/l1/kids-exclusive.theme.ts';
import { bedsAndMattressesL1ExperienceTheme } from './themes/l1/beds-and-mattresses.theme.ts';
import { homeAndLivingFurnishingsL1ExperienceTheme } from './themes/l1/home-and-living-furnishings.theme.ts';
import { kitchenAndDiningL1ExperienceTheme } from './themes/l1/kitchen-and-dining.theme.ts';
import { lightingL1ExperienceTheme } from './themes/l1/lighting.theme.ts';
import { homeDecorL1ExperienceTheme } from './themes/l1/home-decor.theme.ts';
import { sportsAndFitnessL1ExperienceTheme } from './themes/l1/sports-and-fitness.theme.ts';
import { homeAppliancesL1ExperienceTheme } from './themes/l1/home-appliances.theme.ts';
import { spiritualDivineL1ExperienceTheme } from './themes/l1/spiritual-divine.theme.ts';
import { electronicsL1ExperienceTheme } from './themes/l1/electronics.theme.ts';

/**
 * Full experience themes land one per phase (CX3–CX12) under themes/l1/
 * and get registered here. Until then, callers fall back to
 * getDepartmentTheme() baseline tokens from themes/registry.
 */
const EXPERIENCE_L1_THEMES = new Map<string, DepartmentL1ExperienceTheme>([
  ['furniture-home-and-office', furnitureHomeAndOfficeL1ExperienceTheme],
  ['kids-exclusive', kidsExclusiveL1ExperienceTheme],
  ['beds-and-mattresses', bedsAndMattressesL1ExperienceTheme],
  ['home-and-living-furnishings', homeAndLivingFurnishingsL1ExperienceTheme],
  ['kitchen-and-dining', kitchenAndDiningL1ExperienceTheme],
  ['lighting', lightingL1ExperienceTheme],
  ['home-decor', homeDecorL1ExperienceTheme],
  ['sports-and-fitness', sportsAndFitnessL1ExperienceTheme],
  ['home-appliances', homeAppliancesL1ExperienceTheme],
  ['spiritual-divine', spiritualDivineL1ExperienceTheme],
  ['electronics', electronicsL1ExperienceTheme],
]);

export function getDepartmentExperienceTheme(l1Code: string): DepartmentL1ExperienceTheme | null {
  return EXPERIENCE_L1_THEMES.get(l1Code) ?? null;
}

export function isExperienceDepartmentHub(l1Code: string): boolean {
  return EXPERIENCE_L1_THEMES.has(l1Code);
}

export function listExperienceDepartmentHubCodes(): string[] {
  return [...EXPERIENCE_L1_THEMES.keys()];
}
