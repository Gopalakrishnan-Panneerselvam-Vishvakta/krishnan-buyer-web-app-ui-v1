import { CustomerFeelingBandShell } from '../CustomerFeelingBandShell';
import type { CustomerFeelingLayoutProps } from '../types';

const TOKENS = {
  section:
    'bg-[linear-gradient(135deg,#eef2ff_0%,#ffffff_45%,#f0f9ff_100%)] ring-1 ring-slate-200/90',
  chip: 'rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-slate-800 ring-1 ring-slate-200/90',
  quote: 'rounded-xl bg-white/90 p-4 ring-1 ring-slate-200/90',
  grid: 'lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]',
};

/** Cooler electronics / AV band. */
export function CustomerFeelingTechLayout(props: CustomerFeelingLayoutProps) {
  return <CustomerFeelingBandShell {...props} tokens={TOKENS} />;
}
