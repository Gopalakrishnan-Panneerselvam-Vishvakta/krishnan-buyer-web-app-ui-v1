'use client';

import { useState } from 'react';
import type { ProductOptionGroupView } from '@/lib/bff/catalogue/types';

type ProductOptionsProps = {
  groups: ProductOptionGroupView[];
};

/**
 * Variant pickers from the reference layout: colour swatches and text pills.
 * Display-only selection state (single product per variant set for now).
 */
export function ProductOptions({ groups }: ProductOptionsProps) {
  const [selection, setSelection] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const group of groups) {
      const selected = group.values.find((value) => value.selected) ?? group.values[0];
      if (selected) initial[group.id] = selected.id;
    }
    return initial;
  });

  if (groups.length === 0) return null;

  return (
    <div className="space-y-4">
      {groups.map((group) => {
        const selectedValue = group.values.find((value) => value.id === selection[group.id]);
        return (
          <fieldset key={group.id}>
            <legend className="text-sm text-slate-900">
              <span className="font-bold">{group.label}:</span>
              {selectedValue ? (
                <span className="ml-1 font-medium text-slate-600">{selectedValue.label}</span>
              ) : null}
            </legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {group.values.map((value) => {
                const isSelected = selection[group.id] === value.id;
                const baseRing = isSelected
                  ? 'ring-2 ring-[var(--brand-blue)]'
                  : 'ring-1 ring-slate-200/80 hover:ring-[var(--brand-blue)]/40';
                return value.swatch ? (
                  <button
                    key={value.id}
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={`${group.label}: ${value.label}`}
                    title={value.label}
                    onClick={() =>
                      setSelection((prev) => ({ ...prev, [group.id]: value.id }))
                    }
                    className={`relative h-10 w-10 rounded-full transition duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)] motion-reduce:transition-none ${baseRing}`}
                  >
                    <span
                      aria-hidden
                      className="absolute inset-1 rounded-full shadow-inner"
                      style={{ backgroundColor: value.swatch }}
                    />
                    {isSelected ? (
                      <span
                        aria-hidden
                        className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--brand-blue)] text-[9px] font-bold text-white shadow-sm"
                      >
                        ✓
                      </span>
                    ) : null}
                  </button>
                ) : (
                  <button
                    key={value.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() =>
                      setSelection((prev) => ({ ...prev, [group.id]: value.id }))
                    }
                    className={`min-h-11 rounded-full bg-white px-4 text-sm font-semibold transition duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)] motion-reduce:transition-none ${baseRing} ${
                      isSelected ? 'text-[var(--brand-blue)]' : 'text-slate-700'
                    }`}
                  >
                    {value.label}
                  </button>
                );
              })}
            </div>
          </fieldset>
        );
      })}
    </div>
  );
}
