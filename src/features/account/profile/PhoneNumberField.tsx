'use client';

import { COUNTRY_DIAL_CODES, dialForIso } from '@/features/account/profile/phoneUtils';

type PhoneNumberFieldProps = {
  countryIso: string;
  national: string;
  onCountryIsoChange: (iso: string) => void;
  onNationalChange: (national: string) => void;
  disabled?: boolean;
  id?: string;
};

export function PhoneNumberField({
  countryIso,
  national,
  onCountryIsoChange,
  onNationalChange,
  disabled,
  id = 'profile-phone',
}: PhoneNumberFieldProps) {
  const dial = dialForIso(countryIso);

  return (
    <div className="account-profile-phone">
      <label htmlFor={`${id}-country`} className="sr-only">
        Country code
      </label>
      <select
        id={`${id}-country`}
        value={countryIso}
        disabled={disabled}
        onChange={(event) => onCountryIsoChange(event.target.value)}
        className="account-profile-phone__dial"
        aria-label="Country calling code"
      >
        {COUNTRY_DIAL_CODES.map((entry) => (
          <option key={entry.iso} value={entry.iso}>
            {entry.name} ({entry.dial})
          </option>
        ))}
      </select>
      <div className="account-profile-phone__input-wrap">
        <span className="account-profile-phone__prefix" aria-hidden>
          {dial}
        </span>
        <label htmlFor={id} className="sr-only">
          Phone number
        </label>
        <input
          id={id}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          value={national}
          disabled={disabled}
          maxLength={15}
          placeholder="Phone number"
          onChange={(event) => onNationalChange(event.target.value.replace(/\D/g, ''))}
          className="account-profile-phone__number"
        />
      </div>
    </div>
  );
}
