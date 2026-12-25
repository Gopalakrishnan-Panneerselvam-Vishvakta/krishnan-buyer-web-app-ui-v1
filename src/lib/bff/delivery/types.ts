export type DeliveryEstimateResponse = {
  productId: string;
  pincode: string;
  deliverToLabel: string;
  etaLabel: string;
  stockLabel: string;
  serviceable: boolean;
  message: string;
};
