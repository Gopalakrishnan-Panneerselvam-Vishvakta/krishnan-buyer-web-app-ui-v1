import type { ProductRatingView } from '@/lib/bff/catalogue/types';
import type { ResolvedCustomerFeelingContent } from './resolveFeelingContent';

export type CustomerFeelingLayoutProps = {
  content: ResolvedCustomerFeelingContent;
  rating: ProductRatingView | null;
};

export type CustomerFeelingShellTokens = {
  section: string;
  chip: string;
  quote: string;
  grid: string;
};
