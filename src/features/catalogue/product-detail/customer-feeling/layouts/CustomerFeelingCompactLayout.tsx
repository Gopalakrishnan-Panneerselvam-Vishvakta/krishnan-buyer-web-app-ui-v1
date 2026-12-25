import { CustomerFeelingBandShell } from '../CustomerFeelingBandShell';
import type { CustomerFeelingLayoutProps } from '../types';

const TOKENS = {
  section:
    'bg-[linear-gradient(135deg,#fafafa_0%,#ffffff_50%,#f4f4f5_100%)] ring-1 ring-zinc-200/90',
  chip: 'rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-zinc-700 ring-1 ring-zinc-200/90',
  quote: 'rounded-lg bg-white p-3.5 ring-1 ring-zinc-200/90',
  grid: 'lg:grid-cols-1',
};

/** Sports / wearables — tighter vertical stack, fewer chips. */
export function CustomerFeelingCompactLayout(props: CustomerFeelingLayoutProps) {
  return <CustomerFeelingBandShell {...props} tokens={TOKENS} maxChips={3} />;
}
