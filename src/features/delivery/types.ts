export type DeliveryLocation = {
  kind: 'address' | 'pincode';
  /** Saved address id when kind is address */
  addressId?: string;
  /** Short name shown as “Deliver to {name}” (recipient or city) */
  deliverToName: string;
  city: string;
  pincode: string;
  state?: string;
  lineSummary?: string;
};

export type PincodeLookupResult = {
  pincode: string;
  city: string;
  district: string;
  state: string;
  postOffices: string[];
};
