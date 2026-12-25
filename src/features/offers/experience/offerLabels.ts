/** Display names aligned with OFFERS-CATALOG.md (OP0). */
export const OFFER_L1_LABELS: Record<string, string> = {
  'todays-deals': "Today's Deals",
  'best-sellers': 'Best Sellers',
  'new-on-eythal': 'New on Eythal',
  'member-offers': 'Member-only offers',
  clearance: 'Clearance & markdowns',
  'bundle-save': 'Bundle & save',
};

export function offerL1Label(l1Code: string): string {
  return OFFER_L1_LABELS[l1Code] ?? l1Code.replace(/-/g, ' ');
}
