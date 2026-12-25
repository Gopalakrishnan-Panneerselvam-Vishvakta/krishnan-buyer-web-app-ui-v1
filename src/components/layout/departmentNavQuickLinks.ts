import { departmentL1Label } from '@/features/catalogue/department-experience/departmentLabels';
import { getDepartmentTheme } from '@/features/catalogue/department-experience/themes/registry';
import type { CategoryTreeNodeView } from '@/lib/bff/catalogue/types';
import { getAssetUrl } from '@/lib/assets';

/** Static nav icons — gray chip + glyph lock (`generate-department-nav-icons.mjs`, style: circle-chip-lock). */
export const DEPARTMENT_NAV_ICON_BASE = '/assets/icons/department-nav';

export function departmentNavIconAssetPath(l1Code: string): string {
  return `${DEPARTMENT_NAV_ICON_BASE}/${l1Code}.svg`;
}

/** Short labels for secondary nav quick links (Phase 0 lock). */
export const DEPARTMENT_NAV_SHORT_LABELS: Record<string, string> = {
  'furniture-home-and-office': 'Furniture',
  'kids-exclusive': 'Kids',
  'beds-and-mattresses': 'Beds',
  'home-and-living-furnishings': 'Living',
  'kitchen-and-dining': 'Kitchen',
  lighting: 'Lighting',
  'home-decor': 'Décor',
  'sports-and-fitness': 'Sports',
  'home-appliances': 'Appliances',
  'spiritual-divine': 'Spiritual',
  electronics: 'Electronics',
};

export type DepartmentNavQuickLink = {
  id: string;
  l1Code: string;
  href: string;
  shortLabel: string;
  ariaLabel: string;
  accent: string;
  accentSoft: string;
  iconGlyph: string;
  iconUrl: string;
};

export function departmentNavShortLabel(l1Code: string): string {
  return DEPARTMENT_NAV_SHORT_LABELS[l1Code] ?? departmentL1Label(l1Code).split(/[-|]/)[0]?.trim() ?? l1Code;
}

/** L1 hub shortcuts for the secondary nav bar — link only, no L2 flyouts. */
export function buildDepartmentNavQuickLinks(categoryTree: CategoryTreeNodeView[]): DepartmentNavQuickLink[] {
  return categoryTree.map((node) => {
    const l1Code = node.code;
    const theme = getDepartmentTheme(l1Code);
    return {
      id: node.id,
      l1Code,
      href: node.path,
      shortLabel: departmentNavShortLabel(l1Code),
      ariaLabel: departmentL1Label(l1Code),
      accent: theme.accent,
      accentSoft: theme.accentSoft,
      iconGlyph: theme.iconGlyph,
      iconUrl: getAssetUrl(departmentNavIconAssetPath(l1Code)),
    };
  });
}
