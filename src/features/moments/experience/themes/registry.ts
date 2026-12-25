import type { MomentThemeTokens } from './tokens';

/**
 * L1 theme registry — Phase 0 defines all 15; Phase 2–16 may override per-file themes.
 */
const L1_THEMES: MomentThemeTokens[] = [
  {
    l1Code: 'new-home',
    tagline: 'Settle in with calm, curated essentials',
    momentFeeling: 'This chapter feels like a deep breath.',
    heroGradient: 'from-sky-100 via-white to-amber-50',
    cardGradient: 'from-sky-50 to-white',
    accent: '#0284c7',
    accentSoft: '#e0f2fe',
    iconGlyph: '🏠',
  },
  {
    l1Code: 'wfh',
    tagline: 'Desks, chairs, and focus-friendly corners',
    momentFeeling: 'Make room to think.',
    heroGradient: 'from-slate-100 via-white to-indigo-50',
    cardGradient: 'from-slate-50 to-white',
    accent: '#4f46e5',
    accentSoft: '#eef2ff',
    iconGlyph: '💼',
  },
  {
    l1Code: 'festive-spiritual',
    tagline: 'Light, décor, and gathering-ready spaces',
    momentFeeling: 'Let the season feel unhurried.',
    heroGradient: 'from-amber-100 via-white to-rose-50',
    cardGradient: 'from-amber-50 to-white',
    accent: '#d97706',
    accentSoft: '#fef3c7',
    iconGlyph: '✨',
  },
  {
    l1Code: 'kids-play-study',
    tagline: 'Playful, safe rooms that grow with them',
    momentFeeling: 'Space that grows with them.',
    heroGradient: 'from-lime-50 via-white to-sky-50',
    cardGradient: 'from-lime-50/80 to-white',
    accent: '#059669',
    accentSoft: '#d1fae5',
    iconGlyph: '🧸',
  },
  {
    l1Code: 'gifting',
    tagline: 'Thoughtful picks for people you love',
    momentFeeling: 'Give something that feels personal.',
    heroGradient: 'from-rose-100 via-white to-fuchsia-50',
    cardGradient: 'from-rose-50 to-white',
    accent: '#db2777',
    accentSoft: '#fce7f3',
    iconGlyph: '🎁',
  },
  {
    l1Code: 'refresh-room',
    tagline: 'Small swaps, big room energy',
    momentFeeling: 'A little swap, a lighter room.',
    heroGradient: 'from-teal-50 via-white to-stone-50',
    cardGradient: 'from-teal-50/70 to-white',
    accent: '#0d9488',
    accentSoft: '#ccfbf1',
    iconGlyph: '🪴',
  },
  {
    l1Code: 'hosting',
    tagline: 'Tables set, guests welcomed',
    momentFeeling: 'Everyone belongs at your table.',
    heroGradient: 'from-orange-50 via-white to-amber-50',
    cardGradient: 'from-orange-50/80 to-white',
    accent: '#ea580c',
    accentSoft: '#ffedd5',
    iconGlyph: '🍽️',
  },
  {
    l1Code: 'sleep-better',
    tagline: 'Restful layers for tonight',
    momentFeeling: 'Wind down into something softer.',
    heroGradient: 'from-indigo-100 via-white to-slate-50',
    cardGradient: 'from-indigo-50 to-white',
    accent: '#4338ca',
    accentSoft: '#e0e7ff',
    iconGlyph: '🌙',
  },
  {
    l1Code: 'home-gym',
    tagline: 'Move more at home',
    momentFeeling: 'Strength that fits your day.',
    heroGradient: 'from-emerald-50 via-white to-lime-50',
    cardGradient: 'from-emerald-50/80 to-white',
    accent: '#16a34a',
    accentSoft: '#dcfce7',
    iconGlyph: '💪',
  },
  {
    l1Code: 'smarter-appliances',
    tagline: 'Everyday tech that lightens chores',
    momentFeeling: 'Let everyday run a little smoother.',
    heroGradient: 'from-cyan-50 via-white to-slate-100',
    cardGradient: 'from-cyan-50/70 to-white',
    accent: '#0891b2',
    accentSoft: '#cffafe',
    iconGlyph: '⚡',
  },
  {
    l1Code: 'kitchen-upgrade',
    tagline: 'Cook, serve, and store with joy',
    momentFeeling: 'Cook with a little more joy.',
    heroGradient: 'from-red-50 via-white to-amber-50',
    cardGradient: 'from-red-50/60 to-white',
    accent: '#dc2626',
    accentSoft: '#fee2e2',
    iconGlyph: '🍳',
  },
  {
    l1Code: 'small-space',
    tagline: 'Big calm in compact footprints',
    momentFeeling: 'Room to breathe, even when space is tight.',
    heroGradient: 'from-violet-50 via-white to-stone-50',
    cardGradient: 'from-violet-50/70 to-white',
    accent: '#7c3aed',
    accentSoft: '#ede9fe',
    iconGlyph: '📐',
  },
  {
    l1Code: 'new-baby',
    tagline: 'Gentle starts for growing families',
    momentFeeling: 'Soft starts for busy hearts.',
    heroGradient: 'from-pink-50 via-white to-sky-50',
    cardGradient: 'from-pink-50/80 to-white',
    accent: '#ec4899',
    accentSoft: '#fce7f3',
    iconGlyph: '👶',
  },
  {
    l1Code: 'housewarming-gifts',
    tagline: 'Gifts that feel at home on the shelf',
    momentFeeling: 'Celebrate their new chapter.',
    heroGradient: 'from-yellow-50 via-white to-orange-50',
    cardGradient: 'from-yellow-50/80 to-white',
    accent: '#ca8a04',
    accentSoft: '#fef9c3',
    iconGlyph: '🏡',
  },
  {
    l1Code: 'balcony-outdoor',
    tagline: 'Air, light, and outdoor moments',
    momentFeeling: 'Bring the outside in.',
    heroGradient: 'from-green-50 via-white to-sky-100',
    cardGradient: 'from-green-50/70 to-white',
    accent: '#15803d',
    accentSoft: '#dcfce7',
    iconGlyph: '🌿',
  },
];

const byCode = new Map(L1_THEMES.map((theme) => [theme.l1Code, theme]));

const FALLBACK_THEME: MomentThemeTokens = {
  l1Code: 'default',
  tagline: 'Curated for your moment',
  momentFeeling: 'Find what fits your day.',
  heroGradient: 'from-slate-50 via-white to-sky-50',
  cardGradient: 'from-slate-50 to-white',
  accent: '#2563eb',
  accentSoft: '#dbeafe',
  iconGlyph: '✦',
};

export function getMomentTheme(l1Code: string): MomentThemeTokens {
  return byCode.get(l1Code) ?? { ...FALLBACK_THEME, l1Code };
}

export function listMomentThemes(): MomentThemeTokens[] {
  return L1_THEMES;
}

export const MOMENT_L1_CODES = L1_THEMES.map((t) => t.l1Code);
