import type { DeliveryLocation } from './types';

const STORAGE_KEY = 'eythal.deliveryLocation';

export function readDeliveryLocation(): DeliveryLocation | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as DeliveryLocation;
    if (!parsed?.pincode || !parsed?.city || !parsed?.deliverToName) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function writeDeliveryLocation(location: DeliveryLocation): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(location));
  window.dispatchEvent(new CustomEvent('eythal:delivery-location', { detail: location }));
}

export function clearDeliveryLocation(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new CustomEvent('eythal:delivery-location', { detail: null }));
}
