/**
 * Eight-department premium art configs — consumed by the shared
 * validate-department-premium-art.mjs (DEPT=<key>) and by each
 * generate-<dept>-premium-art.mjs generator.
 */
export const DEPARTMENT_PREMIUM_ART_CONFIGS = {
  living: {
    l1: 'home-and-living-furnishings',
    marker: 'living-premium-linen',
    slugs: [
      'bedding',
      'bath-linen',
      'curtains-and-window',
      'cushions-and-covers',
      'rugs-and-carpets',
      'bathroom-accessories',
      'storage-and-organization',
      'hardware-and-fittings',
      'table-linen',
      'laundry-and-utility',
    ],
  },
  kitchen: {
    l1: 'kitchen-and-dining',
    marker: 'kitchen-premium-market',
    slugs: [
      'cookware',
      'dinnerware',
      'teaware-and-drinkware',
      'baking',
      'containers-and-carriers',
      'bar-glasses',
      'kitchen-cleaning',
      'kitchen-tools',
      'serveware',
      'kitchen-linen',
    ],
  },
  lighting: {
    l1: 'lighting',
    marker: 'lighting-premium-glow',
    slugs: [
      'chandeliers',
      'pendant-lights',
      'ceiling-lights',
      'wall-lights',
      'table-lamps',
      'floor-lamps',
      'bulbs-and-tubes',
      'strip-and-cabinet-lighting',
      'outdoor-and-solar-lighting',
      'decorative-lighting',
    ],
  },
  decor: {
    l1: 'home-decor',
    marker: 'decor-premium-gallery',
    slugs: [
      'wall-decor',
      'clocks-and-mirrors',
      'candles-and-fragrance',
      'artificial-plants-and-flowers',
      'vases-and-planters',
      'tabletop-decor',
      'festive-decor',
      'soft-decor-accents',
      'decorative-storage',
      'garden-decor',
    ],
  },
  sports: {
    l1: 'sports-and-fitness',
    marker: 'sports-premium-stadium',
    slugs: [
      'outdoor-and-adventure',
      'fitness-and-yoga',
      'team-sports',
      'racket-sports',
      'indoor-games',
      'water-sports',
      'cycling',
      'sports-shoes',
      'sports-apparel',
      'sports-accessories',
    ],
  },
  appliances: {
    l1: 'home-appliances',
    marker: 'appliances-premium-showroom',
    slugs: [
      'large-appliances',
      'kitchen-appliances',
      'small-appliances',
      'home-care',
      'cooling-and-air-treatment',
      'laundry-and-garment-care',
      'water-solutions',
      'dishwashers',
      'personal-care-appliances',
      'appliance-accessories',
    ],
  },
  spiritual: {
    l1: 'spiritual-divine',
    marker: 'spiritual-premium-sanctum',
    slugs: [
      'pooja-articles',
      'idols-and-figurines',
      'mandirs-and-temple-decor',
      'incense-and-fragrance',
      'prayer-accessories',
      'religious-books-and-media',
      'vastu-and-feng-shui',
      'festive-and-ritual-essentials',
      'spiritual-jewellery',
      'meditation-and-wellness',
    ],
  },
  electronics: {
    l1: 'electronics',
    marker: 'electronics-premium-pulse',
    slugs: [
      'televisions',
      'home-theatre',
      'monitors',
      'mobile-phones',
      'tablets',
      'headphones-and-earphones',
      'speakers',
      'cameras',
      'wearables',
      'computer-accessories',
    ],
  },
};

export function getDepartmentPremiumArtConfig(key) {
  const cfg = DEPARTMENT_PREMIUM_ART_CONFIGS[key];
  if (!cfg) {
    throw new Error(
      `Unknown DEPT "${key}". Known: ${Object.keys(DEPARTMENT_PREMIUM_ART_CONFIGS).join(', ')}`,
    );
  }
  return cfg;
}
