'use client';

import { useRef } from 'react';
import { initialsFromName } from '@/features/account/profile/avatarUtils';

type ProfilePhotoFieldProps = {
  previewUrl: string | null;
  displayName: string;
  dirty: boolean;
  saving: boolean;
  onPick: (file: File) => void;
  onRemove: () => void;
  onUpdate: () => void;
};

export function ProfilePhotoField({
  previewUrl,
  displayName,
  dirty,
  saving,
  onPick,
  onRemove,
  onUpdate,
}: ProfilePhotoFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const hasPhoto = Boolean(previewUrl);

  function openPicker() {
    inputRef.current?.click();
  }

  return (
    <div className="account-profile-photo">
      <div className="account-profile-photo__preview" aria-hidden={hasPhoto ? undefined : true}>
        {previewUrl ? (
          // eslint-disable-next-line @next/next/no-img-element -- data URLs / user uploads
          <img src={previewUrl} alt="" className="account-profile-photo__image" />
        ) : (
          <span className="account-profile-photo__initials">{initialsFromName(displayName)}</span>
        )}
      </div>

      <div className="account-profile-photo__meta">
        <div className="account-profile-photo__copy">
          <span className="account-profile-field__label">Profile photo</span>
          <p className="account-profile-field__hint">JPG, PNG, or WebP · under 5 MB</p>
        </div>

        <div className="account-profile-photo__actions">
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = '';
              if (file) onPick(file);
            }}
          />
          <button type="button" className="account-profile-photo__btn" onClick={openPicker}>
            {hasPhoto ? 'Change' : 'Add photo'}
          </button>
          {hasPhoto ? (
            <button
              type="button"
              className="account-profile-photo__btn account-profile-photo__btn--quiet"
              onClick={onRemove}
              disabled={saving}
            >
              Remove
            </button>
          ) : null}
          <button
            type="button"
            className="account-profile-photo__btn account-profile-photo__btn--primary"
            onClick={onUpdate}
            disabled={!dirty || saving}
          >
            {saving ? 'Updating…' : 'Update photo'}
          </button>
        </div>
      </div>
    </div>
  );
}
