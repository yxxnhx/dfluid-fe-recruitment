export const YEAR_MIN = 1000;
export const YEAR_MAX = 2000;

/** 연도 슬라이더의 선택 지점 (시안 기준) */
export const YEAR_MARKS = [YEAR_MIN, 1300, 1700, YEAR_MAX] as const;

export const CONTINENTS = [
  { id: "asia", label: "Asia" },
  { id: "europe", label: "Europe" },
  { id: "america", label: "America" }, // 시안의 "Ameria"는 오타로 보고 수정
  { id: "oceania", label: "Oceania" },
] as const;

/** 대륙 필터 탭 순서 (All 포함) */
export const CONTINENT_OPTIONS = [
  { id: "all", label: "All" },
  ...CONTINENTS,
] as const;
