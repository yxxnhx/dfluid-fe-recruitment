import type { Place } from "../types/place.type";
import { filterPlaces } from "./place.utils";

const place = (
  id: string,
  continent: Place["continent"],
  year: number,
): Place => ({
  id,
  continent,
  year,
  country: "",
  name: id,
  image: "",
  description: "",
});

const places = [
  place("a", "asia", 1100),
  place("b", "europe", 1300),
  place("c", "asia", 1700),
  place("d", "america", 1950),
];

const ids = (result: Place[]) => result.map((item) => item.id);

describe("filterPlaces", () => {
  it("전체 대륙과 전체 연도면 모두 돌려준다", () => {
    const result = filterPlaces(places, {
      continent: "all",
      from: 1000,
      to: 2000,
    });
    expect(ids(result)).toEqual(["a", "b", "c", "d"]);
  });

  it("고른 대륙만 남긴다", () => {
    const result = filterPlaces(places, {
      continent: "asia",
      from: 1000,
      to: 2000,
    });
    expect(ids(result)).toEqual(["a", "c"]);
  });

  it("연도 범위의 양 끝을 포함한다", () => {
    const result = filterPlaces(places, {
      continent: "all",
      from: 1300,
      to: 1700,
    });
    expect(ids(result)).toEqual(["b", "c"]);
  });

  it("대륙과 연도 조건을 함께 적용한다", () => {
    const result = filterPlaces(places, {
      continent: "asia",
      from: 1300,
      to: 2000,
    });
    expect(ids(result)).toEqual(["c"]);
  });

  it("조건에 맞는 장소가 없으면 빈 배열을 돌려준다", () => {
    const result = filterPlaces(places, {
      continent: "oceania",
      from: 1000,
      to: 2000,
    });
    expect(result).toEqual([]);
  });
});
