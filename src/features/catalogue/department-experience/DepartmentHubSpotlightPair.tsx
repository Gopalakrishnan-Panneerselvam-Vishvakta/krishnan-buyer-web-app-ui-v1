import Link from 'next/link';
import {
  KITCHEN_GATHER_EDITORIAL_PAIR,
  kitchenFeelGoodHubEnabled,
  kitchenPremiumCollection,
} from './kitchen/kitchenPremiumLock';
import {
  BEDS_REST_EDITORIAL_PAIR,
  bedsFeelGoodHubEnabled,
  bedsPremiumCollection,
} from './beds/bedsPremiumLock';
import {
  LIVING_LAYER_EDITORIAL_PAIR,
  livingFeelGoodHubEnabled,
  livingPremiumCollection,
} from './living/livingPremiumLock';
import {
  DECOR_CURATED_EDITORIAL_PAIR,
  decorFeelGoodHubEnabled,
  decorPremiumCollection,
} from './decor/decorPremiumLock';
import {
  LIGHTING_AMBIENT_EDITORIAL_PAIR,
  lightingFeelGoodHubEnabled,
  lightingPremiumCollection,
} from './lighting/lightingPremiumLock';
import {
  SPORTS_MATCH_DAY_EDITORIAL_PAIR,
  sportsFeelGoodHubEnabled,
  sportsPremiumCollection,
} from './sports/sportsPremiumLock';
import {
  APPLIANCES_UTILITY_EDITORIAL_PAIR,
  appliancesFeelGoodHubEnabled,
  appliancesPremiumCollection,
} from './appliances/appliancesPremiumLock';
import {
  SPIRITUAL_SACRED_MOMENTS_EDITORIAL_PAIR,
  spiritualFeelGoodHubEnabled,
  spiritualPremiumCollection,
} from './spiritual/spiritualPremiumLock';
import {
  ELECTRONICS_SCREEN_MOMENTS_EDITORIAL_PAIR,
  electronicsFeelGoodHubEnabled,
  electronicsPremiumCollection,
} from './electronics/electronicsPremiumLock';
import {
  FURNITURE_ROOM_MOMENTS_EDITORIAL_PAIR,
  furnitureFeelGoodHubEnabled,
  furniturePremiumCollection,
} from './furniture/furniturePremiumLock';
import {
  KIDS_LITTLE_MOMENTS_EDITORIAL_PAIR,
  kidsFeelGoodHubEnabled,
  kidsPremiumCollection,
} from './kids/kidsPremiumLock';
import { collectionHeroArtUrl, collectionTileBgUrl } from './departmentAssets';
import type { CollectionTileInput } from './SubsectionMosaic';

type DepartmentHubSpotlightPairProps = {
  l1Code: string;
  collections: CollectionTileInput[];
  accent: string;
};

type SpotlightBanner = {
  slug: string;
  name: string;
  eyebrow: string;
  subtitle: string;
  href: string;
  imageSrc: string;
  tone: 'sky' | 'rest' | 'spa' | 'layer' | 'bake' | 'gather' | 'table' | 'sparkle' | 'wall' | 'vessel' | 'mat' | 'court' | 'fridge' | 'purifier' | 'temple' | 'stillness' | 'cinema' | 'desk' | 'dining' | 'storage' | 'snuggle' | 'play';
};

/**
 * Two large overlay banners (home `CategorySpotlightPair` feel) featuring
 * mid-list collections so they don't echo the hero's spotlight side cards.
 */
export function DepartmentHubSpotlightPair({ l1Code, collections, accent }: DepartmentHubSpotlightPairProps) {
  const feelGoodBeds = bedsFeelGoodHubEnabled(l1Code);
  const feelGoodLiving = livingFeelGoodHubEnabled(l1Code);
  const feelGoodKitchen = kitchenFeelGoodHubEnabled(l1Code);
  const feelGoodLighting = lightingFeelGoodHubEnabled(l1Code);
  const feelGoodDecor = decorFeelGoodHubEnabled(l1Code);
  const feelGoodSports = sportsFeelGoodHubEnabled(l1Code);
  const feelGoodAppliances = appliancesFeelGoodHubEnabled(l1Code);
  const feelGoodSpiritual = spiritualFeelGoodHubEnabled(l1Code);
  const feelGoodElectronics = electronicsFeelGoodHubEnabled(l1Code);
  const feelGoodFurniture = furnitureFeelGoodHubEnabled(l1Code);
  const feelGoodKids = kidsFeelGoodHubEnabled(l1Code);
  const feelGoodHub =
    feelGoodBeds || feelGoodLiving || feelGoodKitchen || feelGoodLighting || feelGoodDecor || feelGoodSports || feelGoodAppliances || feelGoodSpiritual || feelGoodElectronics || feelGoodFurniture || feelGoodKids;
  const banners = feelGoodBeds
    ? buildFeelGoodBedsBanners(l1Code, collections)
    : feelGoodLiving
      ? buildFeelGoodLivingBanners(l1Code, collections)
      : feelGoodKitchen
        ? buildFeelGoodKitchenBanners(l1Code, collections)
        : feelGoodLighting
          ? buildFeelGoodLightingBanners(l1Code, collections)
          : feelGoodDecor
            ? buildFeelGoodDecorBanners(l1Code, collections)
            : feelGoodSports
              ? buildFeelGoodSportsBanners(l1Code, collections)
              : feelGoodAppliances
                ? buildFeelGoodAppliancesBanners(l1Code, collections)
                : feelGoodSpiritual
                  ? buildFeelGoodSpiritualBanners(l1Code, collections)
                  : feelGoodElectronics
                    ? buildFeelGoodElectronicsBanners(l1Code, collections)
                    : feelGoodFurniture
                      ? buildFeelGoodFurnitureBanners(l1Code, collections)
                      : feelGoodKids
                        ? buildFeelGoodKidsBanners(l1Code, collections)
                        : buildLegacyBanners(l1Code, collections);
  if (banners.length < 2) return null;

  const feelGoodSpotlightAttrs = feelGoodLiving
    ? {
        'data-living-feel-good-spotlight': true,
        'data-living-feel-good-section': 'layer-editorial-pair',
      }
    : feelGoodBeds
      ? {
          'data-beds-feel-good-spotlight': true,
          'data-beds-feel-good-section': 'rest-editorial-pair',
        }
      : feelGoodKitchen
        ? {
            'data-kitchen-feel-good-spotlight': true,
            'data-kitchen-feel-good-section': 'gather-editorial-pair',
          }
        : feelGoodLighting
          ? {
              'data-lighting-feel-good-spotlight': true,
              'data-lighting-feel-good-section': 'ambient-editorial-pair',
            }
          : feelGoodDecor
            ? {
                'data-decor-feel-good-spotlight': true,
                'data-decor-feel-good-section': 'curated-editorial-pair',
              }
            : feelGoodSports
              ? {
                  'data-sports-feel-good-spotlight': true,
                  'data-sports-feel-good-section': 'match-day-editorial-pair',
                }
              : feelGoodAppliances
                ? {
                    'data-appliances-feel-good-spotlight': true,
                    'data-appliances-feel-good-section': 'utility-editorial-pair',
                  }
                : feelGoodSpiritual
                  ? {
                      'data-spiritual-feel-good-spotlight': true,
                      'data-spiritual-feel-good-section': 'sacred-moments-editorial-pair',
                    }
                  : feelGoodElectronics
                    ? {
                        'data-electronics-feel-good-spotlight': true,
                        'data-electronics-feel-good-section': 'screen-moments-editorial-pair',
                      }
                    : feelGoodFurniture
                      ? {
                          'data-furniture-feel-good-spotlight': true,
                          'data-furniture-feel-good-section': 'room-moments-editorial-pair',
                        }
                      : feelGoodKids
                        ? {
                            'data-kids-feel-good-spotlight': true,
                            'data-kids-feel-good-section': 'little-moments-editorial-pair',
                          }
                        : {};

  return (
    <section
      className={`department-hub-spotlight grid gap-4 lg:grid-cols-2${feelGoodHub ? ' department-hub-spotlight--feel-good bg-white py-8' : ''}`}
      data-department-hub-spotlight={l1Code}
      {...feelGoodSpotlightAttrs}
      aria-label="Featured collections"
    >
      {banners.map((banner) => (
        <Link
          key={banner.slug}
          href={banner.href}
          className={`department-hub-spotlight__tile group relative flex min-h-[200px] items-end overflow-hidden sm:min-h-[240px]${feelGoodHub ? ' department-hub-spotlight__tile--feel-good min-h-[220px] rounded-sm shadow-sm ring-1 ring-black/5 sm:min-h-[260px]' : ' rounded-2xl ring-1 ring-slate-200/70 shadow-sm'}`}
          data-department-hub-spotlight-slug={banner.slug}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={banner.imageSrc}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            aria-hidden
          />
          <div
            className={`absolute inset-0 ${
              feelGoodHub
                ? feelGoodSpotlightOverlayClass(banner.tone)
                : ''
            }`}
            style={
              feelGoodHub
                ? undefined
                : {
                    backgroundImage: `linear-gradient(105deg, color-mix(in srgb, ${accent} 88%, #0f172a) 0%, color-mix(in srgb, ${accent} 55%, transparent) 42%, transparent 78%)`,
                  }
            }
          />
          <div className="relative z-10 max-w-md p-6 sm:p-8">
            <p
              className={`text-xs font-bold uppercase tracking-[0.16em]${feelGoodHub ? ' text-[var(--brand-accent)]' : ' text-white/85'}`}
            >
              {banner.eyebrow}
            </p>
            <h3 className="mt-2 text-2xl font-bold leading-tight tracking-tight text-white drop-shadow-sm sm:text-3xl">
              {banner.name}
            </h3>
            {banner.subtitle ? (
              <p className={`mt-2 text-sm leading-6${feelGoodHub ? ' text-white/85' : ' text-white/90'}`}>
                {banner.subtitle}
              </p>
            ) : null}
            <span
              className={`mt-4 inline-flex min-h-10 items-center rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-900 shadow-sm transition${feelGoodHub ? ' group-hover:bg-slate-100' : ' group-hover:bg-white/90'}`}
            >
              {feelGoodHub ? 'Shop now' : `Shop ${banner.name}`}
            </span>
          </div>
        </Link>
      ))}
    </section>
  );
}

function buildFeelGoodBedsBanners(l1Code: string, collections: CollectionTileInput[]): SpotlightBanner[] {
  const bySlug = new Map(collections.map((collection) => [collection.slug, collection]));
  return BEDS_REST_EDITORIAL_PAIR.flatMap((spotlight) => {
    const collection = bySlug.get(spotlight.slug);
    if (!collection) return [];
    const lock = bedsPremiumCollection(spotlight.slug);
    return [
      {
        slug: spotlight.slug,
        name: collection.name,
        eyebrow: spotlight.eyebrow,
        subtitle: lock?.mosaicTeaser ?? collection.name,
        href: `/categories/${l1Code}/${spotlight.slug}`,
        imageSrc: collectionHeroArtUrl(l1Code, spotlight.slug),
        tone: spotlight.tone,
      },
    ];
  });
}

function buildFeelGoodLivingBanners(l1Code: string, collections: CollectionTileInput[]): SpotlightBanner[] {
  const bySlug = new Map(collections.map((collection) => [collection.slug, collection]));
  return LIVING_LAYER_EDITORIAL_PAIR.flatMap((spotlight) => {
    const collection = bySlug.get(spotlight.slug);
    if (!collection) return [];
    const lock = livingPremiumCollection(spotlight.slug);
    return [
      {
        slug: spotlight.slug,
        name: collection.name,
        eyebrow: spotlight.eyebrow,
        subtitle: lock?.mosaicTeaser ?? collection.name,
        href: `/categories/${l1Code}/${spotlight.slug}`,
        imageSrc: collectionHeroArtUrl(l1Code, spotlight.slug),
        tone: spotlight.tone,
      },
    ];
  });
}

function buildFeelGoodKitchenBanners(l1Code: string, collections: CollectionTileInput[]): SpotlightBanner[] {
  const bySlug = new Map(collections.map((collection) => [collection.slug, collection]));
  return KITCHEN_GATHER_EDITORIAL_PAIR.flatMap((spotlight) => {
    const collection = bySlug.get(spotlight.slug);
    if (!collection) return [];
    const lock = kitchenPremiumCollection(spotlight.slug);
    return [
      {
        slug: spotlight.slug,
        name: collection.name,
        eyebrow: spotlight.eyebrow,
        subtitle: lock?.mosaicTeaser ?? collection.name,
        href: `/categories/${l1Code}/${spotlight.slug}`,
        imageSrc: collectionHeroArtUrl(l1Code, spotlight.slug),
        tone: spotlight.tone,
      },
    ];
  });
}

function buildFeelGoodDecorBanners(l1Code: string, collections: CollectionTileInput[]): SpotlightBanner[] {
  const bySlug = new Map(collections.map((collection) => [collection.slug, collection]));
  return DECOR_CURATED_EDITORIAL_PAIR.flatMap((spotlight) => {
    const collection = bySlug.get(spotlight.slug);
    if (!collection) return [];
    const lock = decorPremiumCollection(spotlight.slug);
    return [
      {
        slug: spotlight.slug,
        name: collection.name,
        eyebrow: spotlight.eyebrow,
        subtitle: lock?.mosaicTeaser ?? collection.name,
        href: `/categories/${l1Code}/${spotlight.slug}`,
        imageSrc: collectionHeroArtUrl(l1Code, spotlight.slug),
        tone: spotlight.tone,
      },
    ];
  });
}

function buildFeelGoodLightingBanners(l1Code: string, collections: CollectionTileInput[]): SpotlightBanner[] {
  const bySlug = new Map(collections.map((collection) => [collection.slug, collection]));
  return LIGHTING_AMBIENT_EDITORIAL_PAIR.flatMap((spotlight) => {
    const collection = bySlug.get(spotlight.slug);
    if (!collection) return [];
    const lock = lightingPremiumCollection(spotlight.slug);
    return [
      {
        slug: spotlight.slug,
        name: collection.name,
        eyebrow: spotlight.eyebrow,
        subtitle: lock?.mosaicTeaser ?? collection.name,
        href: `/categories/${l1Code}/${spotlight.slug}`,
        imageSrc: collectionHeroArtUrl(l1Code, spotlight.slug),
        tone: spotlight.tone,
      },
    ];
  });
}

function buildFeelGoodSportsBanners(l1Code: string, collections: CollectionTileInput[]): SpotlightBanner[] {
  const bySlug = new Map(collections.map((collection) => [collection.slug, collection]));
  return SPORTS_MATCH_DAY_EDITORIAL_PAIR.flatMap((spotlight) => {
    const collection = bySlug.get(spotlight.slug);
    if (!collection) return [];
    const lock = sportsPremiumCollection(spotlight.slug);
    return [
      {
        slug: spotlight.slug,
        name: collection.name,
        eyebrow: spotlight.eyebrow,
        subtitle: lock?.mosaicTeaser ?? collection.name,
        href: `/categories/${l1Code}/${spotlight.slug}`,
        imageSrc: collectionHeroArtUrl(l1Code, spotlight.slug),
        tone: spotlight.tone,
      },
    ];
  });
}

function buildFeelGoodAppliancesBanners(l1Code: string, collections: CollectionTileInput[]): SpotlightBanner[] {
  const bySlug = new Map(collections.map((collection) => [collection.slug, collection]));
  return APPLIANCES_UTILITY_EDITORIAL_PAIR.flatMap((spotlight) => {
    const collection = bySlug.get(spotlight.slug);
    if (!collection) return [];
    const lock = appliancesPremiumCollection(spotlight.slug);
    return [
      {
        slug: spotlight.slug,
        name: collection.name,
        eyebrow: spotlight.eyebrow,
        subtitle: lock?.mosaicTeaser ?? collection.name,
        href: `/categories/${l1Code}/${spotlight.slug}`,
        imageSrc: collectionHeroArtUrl(l1Code, spotlight.slug),
        tone: spotlight.tone,
      },
    ];
  });
}

function buildFeelGoodSpiritualBanners(l1Code: string, collections: CollectionTileInput[]): SpotlightBanner[] {
  const bySlug = new Map(collections.map((collection) => [collection.slug, collection]));
  return SPIRITUAL_SACRED_MOMENTS_EDITORIAL_PAIR.flatMap((spotlight) => {
    const collection = bySlug.get(spotlight.slug);
    if (!collection) return [];
    const lock = spiritualPremiumCollection(spotlight.slug);
    return [
      {
        slug: spotlight.slug,
        name: collection.name,
        eyebrow: spotlight.eyebrow,
        subtitle: lock?.mosaicTeaser ?? collection.name,
        href: `/categories/${l1Code}/${spotlight.slug}`,
        imageSrc: collectionHeroArtUrl(l1Code, spotlight.slug),
        tone: spotlight.tone,
      },
    ];
  });
}

function buildFeelGoodElectronicsBanners(l1Code: string, collections: CollectionTileInput[]): SpotlightBanner[] {
  const bySlug = new Map(collections.map((collection) => [collection.slug, collection]));
  return ELECTRONICS_SCREEN_MOMENTS_EDITORIAL_PAIR.flatMap((spotlight) => {
    const collection = bySlug.get(spotlight.slug);
    if (!collection) return [];
    const lock = electronicsPremiumCollection(spotlight.slug);
    return [
      {
        slug: spotlight.slug,
        name: collection.name,
        eyebrow: spotlight.eyebrow,
        subtitle: lock?.mosaicTeaser ?? collection.name,
        href: `/categories/${l1Code}/${spotlight.slug}`,
        imageSrc: collectionHeroArtUrl(l1Code, spotlight.slug),
        tone: spotlight.tone,
      },
    ];
  });
}

function buildFeelGoodFurnitureBanners(l1Code: string, collections: CollectionTileInput[]): SpotlightBanner[] {
  const bySlug = new Map(collections.map((collection) => [collection.slug, collection]));
  return FURNITURE_ROOM_MOMENTS_EDITORIAL_PAIR.flatMap((spotlight) => {
    const collection = bySlug.get(spotlight.slug);
    if (!collection) return [];
    const lock = furniturePremiumCollection(spotlight.slug);
    return [
      {
        slug: spotlight.slug,
        name: collection.name,
        eyebrow: spotlight.eyebrow,
        subtitle: lock?.mosaicTeaser ?? collection.name,
        href: `/categories/${l1Code}/${spotlight.slug}`,
        imageSrc: collectionHeroArtUrl(l1Code, spotlight.slug),
        tone: spotlight.tone,
      },
    ];
  });
}

function buildFeelGoodKidsBanners(l1Code: string, collections: CollectionTileInput[]): SpotlightBanner[] {
  const bySlug = new Map(collections.map((collection) => [collection.slug, collection]));
  return KIDS_LITTLE_MOMENTS_EDITORIAL_PAIR.flatMap((spotlight) => {
    const collection = bySlug.get(spotlight.slug);
    if (!collection) return [];
    const lock = kidsPremiumCollection(spotlight.slug);
    return [
      {
        slug: spotlight.slug,
        name: collection.name,
        eyebrow: spotlight.eyebrow,
        subtitle: lock?.mosaicTeaser ?? collection.name,
        href: `/categories/${l1Code}/${spotlight.slug}`,
        imageSrc: collectionHeroArtUrl(l1Code, spotlight.slug),
        tone: spotlight.tone,
      },
    ];
  });
}

function feelGoodSpotlightOverlayClass(tone: SpotlightBanner['tone']): string {
  switch (tone) {
    case 'sky':
      return 'bg-gradient-to-r from-[var(--brand-blue)] via-[var(--brand-blue)]/85 to-transparent';
    case 'spa':
      return 'bg-gradient-to-r from-[#0f766e] via-[#0f766e]/85 to-transparent';
    case 'mat':
      return 'bg-gradient-to-r from-[#0f766e] via-[#0f766e]/85 to-transparent';
    case 'court':
      return 'bg-gradient-to-r from-[#0d9488] via-[#65a30d]/85 to-transparent';
    case 'fridge':
      return 'bg-gradient-to-r from-[#1d4ed8] via-[#1d4ed8]/82 to-transparent';
    case 'purifier':
      return 'bg-gradient-to-r from-[#0369a1] via-[#0284c7]/85 to-transparent';
    case 'temple':
      return 'bg-gradient-to-r from-[#c2410c] via-[#c2410c]/85 to-transparent';
    case 'stillness':
      return 'bg-gradient-to-r from-[#78350f] via-[#92400e]/85 to-transparent';
    case 'cinema':
      return 'bg-gradient-to-r from-[#0c4a6e] via-[#0284c7]/85 to-transparent';
    case 'desk':
      return 'bg-gradient-to-r from-slate-900 via-slate-800/85 to-transparent';
    case 'dining':
      return 'bg-gradient-to-r from-amber-900 via-amber-800/85 to-transparent';
    case 'storage':
      return 'bg-gradient-to-r from-[#78350f] via-[#92400e]/85 to-transparent';
    case 'snuggle':
      return 'bg-gradient-to-r from-[#ea580c] via-[#fb923c]/85 to-transparent';
    case 'play':
      return 'bg-gradient-to-r from-[#0284c7] via-[#38bdf8]/85 to-transparent';
    case 'bake':
      return 'bg-gradient-to-r from-amber-800 via-amber-800/85 to-transparent';
    case 'gather':
      return 'bg-gradient-to-r from-[#15803d] via-[#15803d]/85 to-transparent';
    case 'table':
      return 'bg-gradient-to-r from-[#92400e] via-[#92400e]/85 to-transparent';
    case 'sparkle':
      return 'bg-gradient-to-r from-[#6d28d9] via-[#7c3aed]/85 to-transparent';
    case 'wall':
      return 'bg-gradient-to-r from-[#be123c] via-[#be123c]/85 to-transparent';
    case 'vessel':
      return 'bg-gradient-to-r from-[#7c4a3a] via-[#7c4a3a]/85 to-transparent';
    default:
      return 'bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent';
  }
}

function buildLegacyBanners(l1Code: string, collections: CollectionTileInput[]): SpotlightBanner[] {
  return pickFeatured(collections).map((collection) => ({
    slug: collection.slug,
    name: collection.name,
    eyebrow: 'Featured collection',
    subtitle: '',
    href: `/categories/${l1Code}/${collection.slug}`,
    imageSrc: collectionTileBgUrl(l1Code, collection.slug),
    tone: 'sky' as const,
  }));
}

/** Prefer mid-list collections (indices 2–3); fall back to the first two. */
function pickFeatured(collections: CollectionTileInput[]): CollectionTileInput[] {
  if (collections.length >= 4) return collections.slice(2, 4);
  return collections.slice(0, 2);
}
