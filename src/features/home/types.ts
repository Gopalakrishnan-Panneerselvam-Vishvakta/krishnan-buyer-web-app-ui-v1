/** Logged-in member context for home surfaces that flip from guest acquisition. */
export type HomeMemberContext = {
  displayName: string;
  wishlistCount: number;
  orderCount: number;
  hasActiveOrder: boolean;
};

export function firstNameFromDisplay(displayName: string): string {
  const trimmed = displayName.trim();
  if (!trimmed) return 'friend';
  return trimmed.split(/\s+/)[0] ?? trimmed;
}
