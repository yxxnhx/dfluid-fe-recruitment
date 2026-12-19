import { useQueryStates } from "nuqs";
import type { YEAR_MARKS } from "../constants/archive.constants";
import { archiveSearchParams } from "../constants/archiveSearchParams";
import type { ContinentFilter, PlaceFilter } from "../types/place.type";

type YearMark = (typeof YEAR_MARKS)[number];

/**
 * 아카이브 필터 상태. URL 쿼리를 기준(single source of truth)으로 삼는다.
 * 새로고침·링크 공유 시에도 필터가 유지된다.
 */
export function useArchiveFilter() {
  const [query, setQuery] = useQueryStates(archiveSearchParams);

  // 각 값은 파서가 슬라이더 지점으로 제한하지만, 뒤바뀐 범위(?from=1700&to=1300)는 여기서 바로잡는다
  const filter: PlaceFilter = {
    continent: query.continent,
    from: Math.min(query.from, query.to),
    to: Math.max(query.from, query.to),
  };

  return {
    filter,
    setContinent: (continent: ContinentFilter) => setQuery({ continent }),
    setRange: (range: { from: number; to: number }) =>
      // 슬라이더는 YEAR_MARKS 중 하나만 돌려준다
      setQuery({ from: range.from as YearMark, to: range.to as YearMark }),
    /** 모든 필터를 기본값으로 (주소에서도 제거) */
    reset: () => setQuery(null),
  };
}
