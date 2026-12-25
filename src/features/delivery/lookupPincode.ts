import type { PincodeLookupResult } from './types';

type PostalApiOffice = {
  Name?: string;
  District?: string;
  State?: string;
  Block?: string;
  Pincode?: string;
  DeliveryStatus?: string;
};

type PostalApiResponse = Array<{
  Status?: string;
  Message?: string;
  PostOffice?: PostalApiOffice[] | null;
}>;

/**
 * Resolve an Indian PIN via India Post data (covers all Tamil Nadu PINs).
 * Prefer the first delivery office name as the locality/city label.
 */
export async function lookupIndianPincode(pincode: string): Promise<PincodeLookupResult> {
  const pin = pincode.trim();
  if (!/^\d{6}$/.test(pin)) {
    throw new Error('Enter a valid 6-digit Indian pincode.');
  }

  const response = await fetch(`https://api.postalpincode.in/pincode/${pin}`, {
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error('Pincode lookup is temporarily unavailable. Try again.');
  }

  const payload = (await response.json()) as PostalApiResponse;
  const entry = payload[0];
  if (!entry || entry.Status !== 'Success' || !entry.PostOffice?.length) {
    throw new Error('We could not find that pincode. Check the number and try again.');
  }

  const offices = entry.PostOffice;
  const preferred =
    offices.find((o) => o.DeliveryStatus === 'Delivery') ?? offices[0];
  const city =
    preferred.Name?.trim() ||
    preferred.Block?.trim() ||
    preferred.District?.trim() ||
    'Unknown';
  const district = preferred.District?.trim() || city;
  const state = preferred.State?.trim() || '';

  return {
    pincode: pin,
    city,
    district,
    state,
    postOffices: offices.map((o) => o.Name?.trim()).filter(Boolean) as string[],
  };
}

/** Optional guard if you later want to restrict delivery to Tamil Nadu only. */
export function isTamilNaduState(state: string): boolean {
  const normalized = state.trim().toLowerCase().replace(/\s+/g, ' ');
  return normalized === 'tamil nadu' || normalized === 'tamilnadu';
}
