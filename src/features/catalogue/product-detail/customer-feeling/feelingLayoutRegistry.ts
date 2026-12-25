import type { ProductCustomerFeelingView } from '@/lib/bff/catalogue/types';
import type { ComponentType } from 'react';
import { CustomerFeelingCompactLayout } from './layouts/CustomerFeelingCompactLayout';
import { CustomerFeelingDefaultLayout } from './layouts/CustomerFeelingDefaultLayout';
import { CustomerFeelingTechLayout } from './layouts/CustomerFeelingTechLayout';
import type { CustomerFeelingLayoutProps } from './types';

export type CustomerFeelingLayoutVariant = 'default' | 'tech' | 'compact';

const LAYOUTS: Record<
  CustomerFeelingLayoutVariant,
  ComponentType<CustomerFeelingLayoutProps>
> = {
  default: CustomerFeelingDefaultLayout,
  tech: CustomerFeelingTechLayout,
  compact: CustomerFeelingCompactLayout,
};

export function resolveFeelingLayoutVariant(
  feeling: ProductCustomerFeelingView | null | undefined,
): CustomerFeelingLayoutVariant {
  const variant = feeling?.layoutVariant;
  if (variant === 'tech' || variant === 'compact' || variant === 'default') {
    return variant;
  }
  return 'default';
}

export function getCustomerFeelingLayoutComponent(
  variant: CustomerFeelingLayoutVariant,
): ComponentType<CustomerFeelingLayoutProps> {
  return LAYOUTS[variant] ?? LAYOUTS.default;
}
