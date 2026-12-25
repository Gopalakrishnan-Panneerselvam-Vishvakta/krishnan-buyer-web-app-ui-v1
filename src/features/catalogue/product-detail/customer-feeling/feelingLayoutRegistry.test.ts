import { describe, expect, it } from 'vitest';
import {
  getCustomerFeelingLayoutComponent,
  resolveFeelingLayoutVariant,
} from './feelingLayoutRegistry';
import { CustomerFeelingCompactLayout } from './layouts/CustomerFeelingCompactLayout';
import { CustomerFeelingDefaultLayout } from './layouts/CustomerFeelingDefaultLayout';
import { CustomerFeelingTechLayout } from './layouts/CustomerFeelingTechLayout';

describe('feelingLayoutRegistry', () => {
  it('resolves layoutVariant from feeling payload', () => {
    expect(resolveFeelingLayoutVariant({ layoutVariant: 'tech', headline: '', summary: '', chips: [], imageUrls: [] })).toBe('tech');
    expect(resolveFeelingLayoutVariant({ layoutVariant: 'compact', headline: '', summary: '', chips: [], imageUrls: [] })).toBe('compact');
    expect(resolveFeelingLayoutVariant(null)).toBe('default');
  });

  it('maps variants to layout components', () => {
    expect(getCustomerFeelingLayoutComponent('default')).toBe(CustomerFeelingDefaultLayout);
    expect(getCustomerFeelingLayoutComponent('tech')).toBe(CustomerFeelingTechLayout);
    expect(getCustomerFeelingLayoutComponent('compact')).toBe(CustomerFeelingCompactLayout);
  });
});
