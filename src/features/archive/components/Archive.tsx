"use client";

import { RangeSlider } from "./RangeSlider";
import { YEAR_MARKS } from "../constants/archive.constants";
import { places } from "../data/places.data";
import { useArchiveFilter } from "../hooks/useArchiveFilter";
import { useDragScroll } from "../hooks/useDragScroll";
import { filterPlaces } from "../utils/place.utils";
import { ContinentTabs } from "./ContinentTabs";
import { EmptyState } from "./EmptyState";
import { PlaceCard } from "./PlaceCard";

export function Archive() {
  const { filter, setContinent, setRange, reset } = useArchiveFilter();
  const dragScroll = useDragScroll<HTMLUListElement>();

  // 결과 목록은 상태로 따로 저장하지 않고 원본 + 필터에서 매번 계산
  const results = filterPlaces(places, filter);

  return (
    <>
      <div className="mt-40 flex flex-wrap items-center gap-20 md:mt-59">
        <ContinentTabs value={filter.continent} onChange={setContinent} />
        <RangeSlider
          marks={YEAR_MARKS}
          value={{ from: filter.from, to: filter.to }}
          onChange={setRange}
          labels={{ from: "Start year", to: "End year" }}
        />
      </div>

      <div className="mt-40 md:mt-68">
        {results.length > 0 ? (
          <ul
            {...dragScroll}
            tabIndex={0}
            aria-label="Places"
            className="-mr-[calc(50vw-50%)] flex cursor-grab snap-x snap-mandatory [scrollbar-width:none] gap-20 overflow-x-auto overscroll-x-contain pr-[calc(50vw-50%)] select-none data-dragging:cursor-grabbing data-dragging:snap-none md:gap-40 [&::-webkit-scrollbar]:hidden"
          >
            {results.map((place) => (
              <li
                key={place.id}
                className="w-[min(400px,85vw)] shrink-0 snap-start"
              >
                <PlaceCard {...place} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState onReset={reset} />
        )}
      </div>
    </>
  );
}
