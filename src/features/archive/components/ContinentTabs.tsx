import { CONTINENT_OPTIONS } from "../constants/archive.constants";
import type { ContinentFilter } from "../types/place.type";

type ContinentTabsProps = {
  value: ContinentFilter;
  onChange: (value: ContinentFilter) => void;
};

/**
 * 대륙 필터.
 * 시각적으로는 탭이지만 탭 패널을 바꾸는 게 아니라 "하나를 고르는" 동작이라 라디오 그룹으로 마크업했다.
 * 화살표 키 이동과 스크린 리더 안내를 브라우저가 기본으로 해준다.
 *
 * 반응형
 * - 모바일: 화면 폭을 채우고 탭 여백을 줄여 한 줄에 맞춘다.
 * - 360px 미만(SE 1세대 등): 글자와 여백을 한 단계 더 줄인다.
 * - md 이상: 시안 값(여백 16px)
 */
export function ContinentTabs({ value, onChange }: ContinentTabsProps) {
  return (
    // fieldset은 기본적으로 내용보다 좁아지지 않아서(min-width: min-content) min-w-0을 준다
    <fieldset className="w-full min-w-0 md:w-auto">
      <legend className="sr-only">Continent</legend>
      <div className="flex h-50 w-full items-center rounded-full border border-filter-border p-5 md:inline-flex md:w-auto">
        {CONTINENT_OPTIONS.map((option) => (
          <label
            key={option.id}
            className="flex h-40 grow cursor-pointer items-center justify-center rounded-full px-10 typo-control whitespace-nowrap transition-colors has-checked:bg-fg has-checked:text-page has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-link max-[359px]:px-6 max-[359px]:text-14 md:grow-0 md:px-16"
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
