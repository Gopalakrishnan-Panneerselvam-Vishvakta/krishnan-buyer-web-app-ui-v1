export type CartItemView = {
  id: string;
  lineKey: string;
  productId: string;
  slug: string;
  title: string;
  brand: string;
  imageUrl: string;
  priceLabel: string;
  unitPriceMinor: number;
  quantity: number;
  lineTotalLabel: string;
  lineTotalMinor: number;
  inStock: boolean;
  priceChanged: boolean;
  updatedAt: string;
};

export type CartResponse = {
  cartId: string;
  ownerType: 'GUEST' | 'CUSTOMER';
  ownerId: string;
  version: number;
  items: CartItemView[];
  lineCount: number;
  itemCount: number;
  subtotalLabel: string;
  subtotalMinor: number;
  currency: 'INR';
  maxQuantityPerLine: number;
};
