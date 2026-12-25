import type { DepartmentThemeTokens } from './tokens';

/**
 * Locked CX0 department codes — baseline tokens per department.
 * CX3–CX12 add full experience themes (signature mood, hub copy) per file
 * under themes/l1/; this registry is the always-available fallback layer.
 * Palette lock: CATEGORIES-EXPERIENCE-CATALOG.md § Theme lock.
 */
const L1_THEMES: DepartmentThemeTokens[] = [
  {
    l1Code: 'furniture-home-and-office',
    tagline: 'Rooms that work as hard as you do',
    departmentFeeling: 'Warm wood, honest comfort.',
    heroGradient: 'from-amber-100 via-white to-orange-50',
    cardGradient: 'from-amber-50/90 to-white',
    accent: '#b45309',
    accentSoft: '#fef3c7',
    iconGlyph: '🛋',
  },
  {
    l1Code: 'kids-exclusive',
    tagline: 'Everything for their little world',
    departmentFeeling: 'Play first, tidy later.',
    heroGradient: 'from-orange-100 via-white to-sky-50',
    cardGradient: 'from-orange-50/90 to-white',
    accent: '#e8590c',
    accentSoft: '#ffedd5',
    iconGlyph: '🎈',
  },
  {
    l1Code: 'beds-and-mattresses',
    tagline: 'Better nights, brighter mornings',
    departmentFeeling: 'Rest deeply, wake gently.',
    heroGradient: 'from-violet-100 via-white to-indigo-50',
    cardGradient: 'from-violet-50/90 to-white',
    accent: '#6d28d9',
    accentSoft: '#ede9fe',
    iconGlyph: '🌙',
  },
  {
    l1Code: 'home-and-living-furnishings',
    tagline: 'Soft layers for every corner',
    departmentFeeling: 'Comfort you can feel.',
    heroGradient: 'from-teal-50 via-white to-emerald-50',
    cardGradient: 'from-teal-50/90 to-white',
    accent: '#0f766e',
    accentSoft: '#ccfbf1',
    iconGlyph: '🧺',
  },
  {
    l1Code: 'kitchen-and-dining',
    tagline: 'Cook, gather, celebrate',
    departmentFeeling: 'Fresh starts every meal.',
    heroGradient: 'from-green-100 via-white to-lime-50',
    cardGradient: 'from-green-50/90 to-white',
    accent: '#15803d',
    accentSoft: '#dcfce7',
    iconGlyph: '🍽',
  },
  {
    l1Code: 'lighting',
    tagline: 'Set the glow for every hour',
    departmentFeeling: 'Light that lifts the room.',
    heroGradient: 'from-amber-50 via-white to-slate-100',
    cardGradient: 'from-amber-50/80 to-white',
    accent: '#b45309',
    accentSoft: '#fef9c3',
    iconGlyph: '💡',
  },
  {
    l1Code: 'home-decor',
    tagline: 'Your walls, your gallery',
    departmentFeeling: 'Small touches, big character.',
    heroGradient: 'from-rose-100 via-white to-orange-50',
    cardGradient: 'from-rose-50/90 to-white',
    accent: '#be123c',
    accentSoft: '#ffe4e6',
    iconGlyph: '🖼',
  },
  {
    l1Code: 'sports-and-fitness',
    tagline: 'Gear up for your next best',
    departmentFeeling: 'Move more, feel more.',
    heroGradient: 'from-teal-100 via-white to-lime-50',
    cardGradient: 'from-teal-50/90 to-white',
    accent: '#0d9488',
    accentSoft: '#ccfbf1',
    iconGlyph: '🏃',
  },
  {
    l1Code: 'home-appliances',
    tagline: 'Smart helpers for busy homes',
    departmentFeeling: 'More done, less doing.',
    heroGradient: 'from-blue-100 via-white to-slate-50',
    cardGradient: 'from-blue-50/90 to-white',
    accent: '#1d4ed8',
    accentSoft: '#dbeafe',
    iconGlyph: '⚙',
  },
  {
    l1Code: 'spiritual-divine',
    tagline: 'Calm corners, sacred rituals',
    departmentFeeling: 'Peace begins at home.',
    heroGradient: 'from-orange-100 via-white to-yellow-50',
    cardGradient: 'from-orange-50/90 to-white',
    accent: '#c2410c',
    accentSoft: '#ffedd5',
    iconGlyph: '🪔',
  },
  {
    l1Code: 'electronics',
    tagline: 'Screens, sound, and pocket tech',
    departmentFeeling: 'Plug in. Power up.',
    heroGradient: 'from-sky-100 via-white to-slate-50',
    cardGradient: 'from-sky-50/90 to-white',
    accent: '#0284c7',
    accentSoft: '#e0f2fe',
    iconGlyph: '📱',
  },
];

const byCode = new Map(L1_THEMES.map((theme) => [theme.l1Code, theme]));

const FALLBACK: DepartmentThemeTokens = {
  l1Code: 'default',
  tagline: 'Curated picks for your home',
  departmentFeeling: 'Find what fits your space.',
  heroGradient: 'from-slate-50 via-white to-sky-50',
  cardGradient: 'from-slate-50 to-white',
  accent: '#2563eb',
  accentSoft: '#dbeafe',
  iconGlyph: '✦',
};

export function getDepartmentTheme(l1Code: string): DepartmentThemeTokens {
  return byCode.get(l1Code) ?? { ...FALLBACK, l1Code };
}

export function listDepartmentThemes(): DepartmentThemeTokens[] {
  return L1_THEMES;
}

export const DEPARTMENT_L1_CODES = L1_THEMES.map((t) => t.l1Code) as readonly string[];
