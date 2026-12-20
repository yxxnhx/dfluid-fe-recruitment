import { CONTINENT_OPTIONS } from "../constants/archive.constants";
import type { ContinentFilter } from "../types/place.type";

type ContinentTabsProps = {
  value: ContinentFilter;
  onChange: (value: ContinentFilter) => void;
};

export function ContinentTabs({ value, onChange }: ContinentTabsProps) {
  return (
    <fieldset className="w-full min-w-0 md:w-auto">
      <legend className="sr-only">Continent</legend>
      <div className="flex h-50 w-full items-center rounded-full border border-filter-border p-4 md:w-408 md:gap-5">
        {CONTINENT_OPTIONS.map((option) => (
          <label
            key={option.id}
            className="flex h-40 grow cursor-pointer items-center justify-center rounded-full px-10 typo-control whitespace-nowrap transition-colors has-checked:bg-fg has-checked:text-page has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-link max-[359px]:px-6 max-[359px]:text-14 md:min-w-64 md:px-14"
          >
            <input
              type="radio"
              name="continent"
              value={option.id}
              checked={value === option.id}
              onChange={() => onChange(option.id)}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
