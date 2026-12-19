import type { Place, PlaceFilter } from "../types/place.type";

export function filterPlaces(
  items: readonly Place[],
  filter: PlaceFilter,
): Place[] {
  return items.filter(
    (place) =>
      (filter.continent === "all" || place.continent === filter.continent) &&
      place.year >= filter.from &&
      place.year <= filter.to,
  );
}
