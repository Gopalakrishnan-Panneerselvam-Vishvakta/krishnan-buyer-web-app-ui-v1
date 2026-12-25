import { CustomerFeelingBandShell } from '../CustomerFeelingBandShell';
import type { CustomerFeelingLayoutProps } from '../types';

const TOKENS = {
  section:
    'bg-[linear-gradient(135deg,#f7f5f1_0%,#ffffff_42%,#f3f6f4_100%)] ring-1 ring-stone-200/80',
  chip: 'rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-stone-200/90',
  quote: 'rounded-xl bg-white/80 p-4 ring-1 ring-stone-200/80',
  grid: 'lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]',
};

/** Warm lifestyle band — furniture, home, kitchen, etc. */
export function CustomerFeelingDefaultLayout(props: CustomerFeelingLayoutProps) {
  return <CustomerFeelingBandShell {...props} tokens={TOKENS} />;
}
