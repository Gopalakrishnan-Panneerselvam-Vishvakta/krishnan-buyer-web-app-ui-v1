/**
 * Premium department packs — furniture, kids, future flagships.
 * Templates read copy/design from here when `theme.premiumHub === true`.
 */
import {
  FURNITURE_L1_CODE,
  FURNITURE_PREMIUM_COLLECTIONS,
  FURNITURE_PREMIUM_DESIGN,
  furniturePremiumCollection,
  type FurniturePremiumCollectionLock,
} from './furniture/furniturePremiumLock';
import {
  KIDS_L1_CODE,
  KIDS_PREMIUM_COLLECTIONS,
  KIDS_PREMIUM_DESIGN,
  kidsPremiumCollection,
  type KidsPremiumCollectionLock,
} from './kids/kidsPremiumLock';
import {
  BEDS_L1_CODE,
  BEDS_PREMIUM_COLLECTIONS,
  BEDS_PREMIUM_DESIGN,
  bedsPremiumCollection,
  type BedsPremiumCollectionLock,
} from './beds/bedsPremiumLock';
import {
  LIVING_L1_CODE,
  LIVING_PREMIUM_COLLECTIONS,
  LIVING_PREMIUM_DESIGN,
  livingPremiumCollection,
  type LivingPremiumCollectionLock,
} from './living/livingPremiumLock';
import {
  KITCHEN_L1_CODE,
  KITCHEN_PREMIUM_COLLECTIONS,
  KITCHEN_PREMIUM_DESIGN,
  kitchenPremiumCollection,
  type KitchenPremiumCollectionLock,
} from './kitchen/kitchenPremiumLock';
import {
  LIGHTING_L1_CODE,
  LIGHTING_PREMIUM_COLLECTIONS,
  LIGHTING_PREMIUM_DESIGN,
  lightingPremiumCollection,
  type LightingPremiumCollectionLock,
} from './lighting/lightingPremiumLock';
import {
  DECOR_L1_CODE,
  DECOR_PREMIUM_COLLECTIONS,
  DECOR_PREMIUM_DESIGN,
  decorPremiumCollection,
  type DecorPremiumCollectionLock,
} from './decor/decorPremiumLock';
import {
  SPORTS_L1_CODE,
  SPORTS_PREMIUM_COLLECTIONS,
  SPORTS_PREMIUM_DESIGN,
  sportsPremiumCollection,
  type SportsPremiumCollectionLock,
} from './sports/sportsPremiumLock';
import {
  APPLIANCES_L1_CODE,
  APPLIANCES_PREMIUM_COLLECTIONS,
  APPLIANCES_PREMIUM_DESIGN,
  appliancesPremiumCollection,
  type AppliancesPremiumCollectionLock,
} from './appliances/appliancesPremiumLock';
import {
  SPIRITUAL_L1_CODE,
  SPIRITUAL_PREMIUM_COLLECTIONS,
  SPIRITUAL_PREMIUM_DESIGN,
  spiritualPremiumCollection,
  type SpiritualPremiumCollectionLock,
} from './spiritual/spiritualPremiumLock';
import {
  ELECTRONICS_L1_CODE,
  ELECTRONICS_PREMIUM_COLLECTIONS,
  ELECTRONICS_PREMIUM_DESIGN,
  electronicsPremiumCollection,
  type ElectronicsPremiumCollectionLock,
} from './electronics/electronicsPremiumLock';

export type PremiumShelfEmptyCopy = {
  chapterShelfEmptyTitle: string;
  chapterShelfEmptyBody: string;
};

export type PremiumCollectionLock =
  | FurniturePremiumCollectionLock
  | KidsPremiumCollectionLock
  | BedsPremiumCollectionLock
  | LivingPremiumCollectionLock
  | KitchenPremiumCollectionLock
  | LightingPremiumCollectionLock
  | DecorPremiumCollectionLock
  | SportsPremiumCollectionLock
  | AppliancesPremiumCollectionLock
  | SpiritualPremiumCollectionLock
  | ElectronicsPremiumCollectionLock;

export type DepartmentPremiumPack = {
  l1Code: string;
  design: PremiumShelfEmptyCopy;
  collections: readonly PremiumCollectionLock[];
  collection(slug: string): PremiumCollectionLock | undefined;
};

const PACKS: Record<string, DepartmentPremiumPack> = {
  [FURNITURE_L1_CODE]: {
    l1Code: FURNITURE_L1_CODE,
    design: FURNITURE_PREMIUM_DESIGN,
    collections: FURNITURE_PREMIUM_COLLECTIONS,
    collection: furniturePremiumCollection,
  },
  [KIDS_L1_CODE]: {
    l1Code: KIDS_L1_CODE,
    design: KIDS_PREMIUM_DESIGN,
    collections: KIDS_PREMIUM_COLLECTIONS,
    collection: kidsPremiumCollection,
  },
  [BEDS_L1_CODE]: {
    l1Code: BEDS_L1_CODE,
    design: BEDS_PREMIUM_DESIGN,
    collections: BEDS_PREMIUM_COLLECTIONS,
    collection: bedsPremiumCollection,
  },
  [LIVING_L1_CODE]: {
    l1Code: LIVING_L1_CODE,
    design: LIVING_PREMIUM_DESIGN,
    collections: LIVING_PREMIUM_COLLECTIONS,
    collection: livingPremiumCollection,
  },
  [KITCHEN_L1_CODE]: {
    l1Code: KITCHEN_L1_CODE,
    design: KITCHEN_PREMIUM_DESIGN,
    collections: KITCHEN_PREMIUM_COLLECTIONS,
    collection: kitchenPremiumCollection,
  },
  [LIGHTING_L1_CODE]: {
    l1Code: LIGHTING_L1_CODE,
    design: LIGHTING_PREMIUM_DESIGN,
    collections: LIGHTING_PREMIUM_COLLECTIONS,
    collection: lightingPremiumCollection,
  },
  [DECOR_L1_CODE]: {
    l1Code: DECOR_L1_CODE,
    design: DECOR_PREMIUM_DESIGN,
    collections: DECOR_PREMIUM_COLLECTIONS,
    collection: decorPremiumCollection,
  },
  [SPORTS_L1_CODE]: {
    l1Code: SPORTS_L1_CODE,
    design: SPORTS_PREMIUM_DESIGN,
    collections: SPORTS_PREMIUM_COLLECTIONS,
    collection: sportsPremiumCollection,
  },
  [APPLIANCES_L1_CODE]: {
    l1Code: APPLIANCES_L1_CODE,
    design: APPLIANCES_PREMIUM_DESIGN,
    collections: APPLIANCES_PREMIUM_COLLECTIONS,
    collection: appliancesPremiumCollection,
  },
  [SPIRITUAL_L1_CODE]: {
    l1Code: SPIRITUAL_L1_CODE,
    design: SPIRITUAL_PREMIUM_DESIGN,
    collections: SPIRITUAL_PREMIUM_COLLECTIONS,
    collection: spiritualPremiumCollection,
  },
  [ELECTRONICS_L1_CODE]: {
    l1Code: ELECTRONICS_L1_CODE,
    design: ELECTRONICS_PREMIUM_DESIGN,
    collections: ELECTRONICS_PREMIUM_COLLECTIONS,
    collection: electronicsPremiumCollection,
  },
};

export function getDepartmentPremiumPack(l1Code: string): DepartmentPremiumPack | undefined {
  return PACKS[l1Code];
}

export function premiumTileFeelingLines(l1Code: string): Record<string, string> | undefined {
  const pack = getDepartmentPremiumPack(l1Code);
  if (!pack) return undefined;
  return Object.fromEntries(pack.collections.map((c) => [c.slug, c.feelingLine]));
}
