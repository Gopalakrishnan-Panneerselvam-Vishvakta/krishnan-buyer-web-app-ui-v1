/** Display names aligned with CATEGORIES-EXPERIENCE-CATALOG.md (CX0). */
export const DEPARTMENT_L1_LABELS: Record<string, string> = {
  'furniture-home-and-office': 'Furniture - Home & Office',
  'kids-exclusive': 'Kids Exclusive',
  'beds-and-mattresses': 'Beds & Mattresses',
  'home-and-living-furnishings': 'Home & Living - Furnishings',
  'kitchen-and-dining': 'Kitchen & Dining',
  lighting: 'Lighting',
  'home-decor': 'Home Décor',
  'sports-and-fitness': 'Sports & Fitness',
  'home-appliances': 'Home Appliances',
  'spiritual-divine': 'Spiritual | Divine',
  electronics: 'Electronics',
};

export const SHOP_BY_CATEGORIES_INDEX_PATH = '/categories';

export function departmentL1Label(l1Code: string): string {
  return DEPARTMENT_L1_LABELS[l1Code] ?? l1Code.replace(/-/g, ' ');
}
