import type { OfferThemeTokens } from './tokens';

/** Locked OP0 L1 codes — one theme per rail. OP3–OP8 may override per-file. */
const L1_THEMES: OfferThemeTokens[] = [
  {
    l1Code: 'todays-deals',
    tagline: 'Fresh savings worth opening today',
    offerFeeling: 'Small wins that feel big.',
    heroGradient: 'from-rose-100 via-white to-amber-50',
    cardGradient: 'from-rose-50 to-white',
    accent: '#e11d48',
    accentSoft: '#ffe4e6',
    iconGlyph: '⚡',
  },
  {
    l1Code: 'best-sellers',
    tagline: 'Crowd favourites you can trust',
    offerFeeling: 'Popular picks, proven comfort.',
    heroGradient: 'from-amber-50 via-white to-sky-50',
    cardGradient: 'from-amber-50/90 to-white',
    accent: '#d97706',
    accentSoft: '#fef3c7',
    iconGlyph: '★',
  },
  {
    l1Code: 'new-on-eythal',
    tagline: 'Just landed — be first to browse',
    offerFeeling: 'Something new to smile about.',
    heroGradient: 'from-cyan-50 via-white to-violet-50',
    cardGradient: 'from-cyan-50/80 to-white',
    accent: '#0891b2',
    accentSoft: '#cffafe',
    iconGlyph: '✦',
  },
  {
    l1Code: 'member-offers',
    tagline: 'Extra value for Eythal members',
    offerFeeling: 'Perks that feel personal.',
    heroGradient: 'from-indigo-100 via-white to-slate-50',
    cardGradient: 'from-indigo-50 to-white',
    accent: '#4f46e5',
    accentSoft: '#eef2ff',
    iconGlyph: '◆',
  },
  {
    l1Code: 'clearance',
    tagline: 'Markdowns and last-chance finds',
    offerFeeling: 'Smart saves, no fuss.',
    heroGradient: 'from-orange-50 via-white to-stone-100',
    cardGradient: 'from-orange-50/80 to-white',
    accent: '#ea580c',
    accentSoft: '#ffedd5',
    iconGlyph: '↓',
  },
  {
    l1Code: 'bundle-save',
    tagline: 'Complete sets, better together',
    offerFeeling: 'Bundle up and breathe easier.',
    heroGradient: 'from-emerald-50 via-white to-teal-50',
    cardGradient: 'from-emerald-50/80 to-white',
    accent: '#059669',
    accentSoft: '#d1fae5',
    iconGlyph: '⊞',
  },
];

const byCode = new Map(L1_THEMES.map((theme) => [theme.l1Code, theme]));

const FALLBACK: OfferThemeTokens = {
  l1Code: 'default',
  tagline: 'Curated offers for your home',
  offerFeeling: 'Find a deal that fits today.',
  heroGradient: 'from-slate-50 via-white to-sky-50',
  cardGradient: 'from-slate-50 to-white',
  accent: '#2563eb',
  accentSoft: '#dbeafe',
  iconGlyph: '✦',
};

export function getOfferTheme(l1Code: string): OfferThemeTokens {
  return byCode.get(l1Code) ?? { ...FALLBACK, l1Code };
}

export function listOfferThemes(): OfferThemeTokens[] {
  return L1_THEMES;
}

export const OFFER_L1_CODES = L1_THEMES.map((t) => t.l1Code) as readonly string[];
