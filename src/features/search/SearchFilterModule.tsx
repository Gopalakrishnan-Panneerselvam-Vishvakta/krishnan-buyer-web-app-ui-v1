'use client';

import { useRouter } from 'next/navigation';
import type {
  SearchFilterControlView,
  SearchFilterModuleView,
  SearchFilterOptionView,
} from '@/lib/bff/search/filter-types';
import { toggleFilterOption } from './search-filter-param';
import { buildSearchHref, type SearchQueryState } from './search-url';

type SearchFilterModuleProps = {
  module: SearchFilterModuleView;
  state: SearchQueryState;
  idPrefix?: string;
  /** Defaults to `/search` URL builder — category discovery passes category path builder. */
  resolveHref?: (state: SearchQueryState) => string;
};

function isRadioControl(control: SearchFilterControlView): boolean {
  return (
    control.controlType === 'price_bands' ||
    control.controlType === 'category_single' ||
    control.controlType === 'category_id' ||
    !control.multi
  );
}

function FilterControlFieldset({
  control,
  state,
  idPrefix,
  onNavigate,
}: {
  control: SearchFilterControlView;
  state: SearchQueryState;
  idPrefix: string;
  onNavigate: (next: SearchQueryState) => void;
}) {
  const visibleOptions = control.options.filter(
    (option) => option.count > 0 || option.selected || !option.disabled,
  );
  if (visibleOptions.length === 0) return null;

  const useRadio = isRadioControl(control);
  const groupName = `${idPrefix}-${control.id}`;

  return (
    <fieldset key={control.id} className="space-y-2">
      <legend className="text-sm font-semibold text-slate-900">{control.label}</legend>
      <ul className="space-y-1.5">
        {visibleOptions.map((option) => (
          <FilterOptionRow
            key={option.value}
            control={control}
            option={option}
            idPrefix={idPrefix}
            groupName={groupName}
            useRadio={useRadio}
            onSelect={() => onNavigate(toggleFilterOption(state, control, option.value))}
          />
        ))}
      </ul>
    </fieldset>
  );
}

function FilterOptionRow({
  control,
  option,
  idPrefix,
  groupName,
  useRadio,
  onSelect,
}: {
  control: SearchFilterControlView;
  option: SearchFilterOptionView;
  idPrefix: string;
  groupName: string;
  useRadio: boolean;
  onSelect: () => void;
}) {
  const inputId = `${idPrefix}-${control.id}-${option.value}`;
  const inactive = option.disabled && !option.selected;

  return (
    <li>
      <label
        htmlFor={inputId}
        className={`flex items-center gap-2 text-sm ${
          inactive ? 'cursor-not-allowed text-slate-400' : 'cursor-pointer text-slate-700'
        }`}
      >
        <input
          id={inputId}
          type={useRadio ? 'radio' : 'checkbox'}
          name={useRadio ? groupName : undefined}
          checked={option.selected}
          disabled={inactive}
          onChange={() => {
            if (!inactive) onSelect();
          }}
          className="h-4 w-4 border-slate-300 text-[var(--brand-blue)]"
        />
        <span>{option.label}</span>
        <span className="text-slate-400">({option.count})</span>
      </label>
    </li>
  );
}

/** Server-driven filter sidebar — control types and param keys come from the page API. */
export function SearchFilterModule({
  module,
  state,
  idPrefix = 'search-filter',
  resolveHref = buildSearchHref,
}: SearchFilterModuleProps) {
  const router = useRouter();

  function navigate(next: SearchQueryState) {
    router.push(resolveHref(next));
  }

  const controls = module.sections.flatMap((section) => section.controls);
  if (controls.length === 0) return null;

  return (
    <div className="space-y-5" data-filter-profile={module.profileId}>
      {controls.map((control) => (
        <FilterControlFieldset
          key={control.id}
          control={control}
          state={state}
          idPrefix={idPrefix}
          onNavigate={navigate}
        />
      ))}
    </div>
  );
}
