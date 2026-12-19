import { parseAsNumberLiteral, parseAsStringLiteral } from "nuqs/server";
import {
  CONTINENT_OPTIONS,
  YEAR_MARKS,
  YEAR_MAX,
  YEAR_MIN,
} from "./archive.constants";

/*
 * 필터의 URL 쿼리 정의 (?continent=asia&from=1300&to=1700)
 * - 정해진 값 외의 입력(없는 대륙, 슬라이더 지점이 아닌 연도, 숫자가 아닌 값)은 기본값으로 처리된다.
 * - 기본값과 같은 값은 주소에서 생략된다(nuqs v2의 clearOnDefault 기본 동작).
 * - nuqs/server에서 가져오면 서버와 클라이언트 양쪽에서 같은 정의를 쓸 수 있다.
 */
export const archiveSearchParams = {
  continent: parseAsStringLiteral(
    CONTINENT_OPTIONS.map((option) => option.id),
  ).withDefault("all"),
  from: parseAsNumberLiteral(YEAR_MARKS).withDefault(YEAR_MIN),
  to: parseAsNumberLiteral(YEAR_MARKS).withDefault(YEAR_MAX),
};
