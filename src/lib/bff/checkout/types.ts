import type { CartResponse } from '../cart/types';

export type CheckoutResponse = {
  id: string;
  status: string;
  cartId: string;
  cartVersion: number;
  version: number;
  currency: string;
  subtotalMinor: number;
  subtotalLabel: string;
  shippingMinor: number;
  shippingLabel: string;
  taxMinor: number;
  taxLabel: string;
  codFeeMinor: number;
  codFeeLabel: string;
  totalMinor: number;
  totalLabel: string;
  addressId: string | null;
  deliveryOptionId: string | null;
  paymentMethodId: string | null;
  orderId: string | null;
  confirmationToken: string | null;
  expiresAt: string;
  cart: CartResponse;
};

export type DeliveryOptionView = {
  id: string;
  label: string;
  etaLabel: string;
  feeMinor: number;
  feeLabel: string;
  businessDays: number;
  estimatedDeliveryDate: string;
  estimatedDeliveryLabel: string;
};

export type DeliveryOptionsResponse = {
  items: DeliveryOptionView[];
};

export type CheckoutDeliveryOptionView = DeliveryOptionView & {
  selected: boolean;
  isUpgrade: boolean;
  feeDeltaMinor: number;
  feeDeltaLabel: string;
};

export type CheckoutDeliveryOptionsResponse = {
  selectedDeliveryOptionId: string | null;
  pincode: string;
  items: CheckoutDeliveryOptionView[];
};

export type PaymentMethodView = {
  id: string;
  label: string;
  type: string;
  eligible: boolean;
  description: string;
  badge: string;
  hint: string;
  ineligibleReason: string;
};

export type PaymentMethodsResponse = {
  items: PaymentMethodView[];
  codFeeMinor: number;
  codFeeLabel: string;
  codOnly: boolean;
};

export type PlaceOrderResponse = {
  checkout: CheckoutResponse;
  orderId: string;
};

export type CheckoutMerchandisingProduct = {
  productId: string;
  slug: string;
  title: string;
  brand: string;
  thumbnailUrl: string | null;
  priceLabel: string;
  href: string;
  lastOrderedAt?: string | null;
  lastViewedAt?: string | null;
};

export type CheckoutContinueMerchandisingResponse = {
  buyAgain: CheckoutMerchandisingProduct[];
  recentlyViewed: CheckoutMerchandisingProduct[];
};

export type CheckoutLineDeliverySchedule = {
  productId: string;
  estimatedDeliveryDate: string;
  estimatedDeliveryLabel: string;
  deliveryOptionId: string;
  deliveryOptionLabel: string;
  feeLabel: string;
};

export type CheckoutDeliveryScheduleResponse = {
  pincode: string;
  selectedDeliveryOptionId: string | null;
  lines: CheckoutLineDeliverySchedule[];
};
