"use client";

import { cn } from "@/lib/cn";

export type Range<T extends number = number> = { from: T; to: T };

export type RangeSliderProps<T extends number> = {
  marks: readonly T[]; // 선택할 수 있는 지점 (오름차순, 같은 간격으로 배치). 예: [1000, 1300, 1700, 2000]
  value: Range;
  onChange: (value: Range<T>) => void; // 항상 marks 중 하나를 돌려준다
  labels?: { from: string; to: string }; // 스크린 리더가 읽을 핸들 이름
  className?: string;
};

const THUMB = 40; // 원 지름(px)

/** 값과 가장 가까운 지점의 순서 */
function nearestIndex(marks: readonly number[], value: number) {
  return marks.reduce(
    (nearest, mark, index) =>
      Math.abs(mark - value) < Math.abs(marks[nearest]! - value)
        ? index
        : nearest,
    0,
  );
}

/**
 * 단계형 범위 슬라이더 (핸들 2개).
 *
 * - 모든 지점에 값이 적힌 원을 그리고, 선택된 범위 안의 지점은 검은색, 범위 밖은 회색으로 표시한다.
 * - 핸들은 지점 사이만 이동한다.
 * - 접근성(키보드·스크린 리더)은 투명한 네이티브 input[type=range] 2개가 담당한다.
 *   input의 값은 지점의 순서(0, 1, 2…)이고, 스크린 리더에는 aria-valuetext로 실제 값을 읽어준다.
 *   네이티브 핸들 스타일은 globals.css의 range-input 유틸리티에 있다.
 */
export function RangeSlider<T extends number>({
  marks,
  value,
  onChange,
  labels = { from: "Minimum", to: "Maximum" },
  className,
}: RangeSliderProps<T>) {
  const last = marks.length - 1;
  const fromIndex = nearestIndex(marks, value.from);
  const toIndex = nearestIndex(marks, value.to);

  /** 지점 순서에 해당하는 원 중심 위치. 네이티브 range의 핸들 이동 범위(양끝 20px 안쪽)와 맞춘다 */
  const position = (index: number) =>
    `calc(${THUMB / 2}px + ${index / last} * (100% - ${THUMB}px))`;

  // 두 핸들이 같은 지점에 겹치면 위에 있는 input만 잡힌다.
  // 오른쪽 절반에서는 시작 핸들을 위로 올려 왼쪽으로 끌 수 있게 한다.
  const fromOnTop = fromIndex > last / 2;

  return (
    <div
      className={cn(
        "h-50 w-full max-w-slider rounded-full border border-filter-border p-5",
        className,
      )}
    >
      <div className="relative h-full">
        {/* 조작은 투명한 input이 받는다. 포커스 링을 뒤의 원에 그리려고(peer) 원보다 먼저 둔다 */}
        <input
          type="range"
          min={0}
          max={last}
          step={1}
          value={fromIndex}
          aria-label={labels.from}
          aria-valuetext={String(marks[fromIndex])}
          onChange={(e) =>
            onChange({
              from: marks[Math.min(Number(e.target.value), toIndex)]!,
              to: marks[toIndex]!,
            })
          }
          className={cn(
            "peer/from range-input absolute inset-0",
            fromOnTop ? "z-20" : "z-10",
          )}
        />
        <input
          type="range"
          min={0}
          max={last}
          step={1}
          value={toIndex}
          aria-label={labels.to}
          aria-valuetext={String(marks[toIndex])}
          onChange={(e) =>
            onChange({
              from: marks[fromIndex]!,
              to: marks[Math.max(Number(e.target.value), fromIndex)]!,
            })
          }
          className={cn(
            "peer/to range-input absolute inset-0",
            fromOnTop ? "z-10" : "z-20",
          )}
        />

        {/* 트랙과 선택 구간 */}
        <div
          className="pointer-events-none absolute top-1/2 h-10 -translate-y-1/2 bg-track"
          style={{ left: THUMB / 2, right: THUMB / 2 }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute top-1/2 h-10 -translate-y-1/2 bg-fg"
          style={{
            left: position(fromIndex),
            width: `calc(${position(toIndex)} - ${position(fromIndex)})`,
          }}
          aria-hidden
        />

        {/* 지점 원: 선택된 범위 안은 검은색, 밖은 회색 */}
        {marks.map((mark, index) => {
          const isFrom = index === fromIndex;
          const isTo = index === toIndex;
          const inRange = index >= fromIndex && index <= toIndex;
          return (
            <span
              key={mark}
              className={cn(
                "pointer-events-none absolute top-1/2 flex size-40 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full typo-slider text-page",
                inRange ? "bg-fg" : "bg-track",
                isFrom &&
                  "peer-focus-visible/from:outline-2 peer-focus-visible/from:outline-offset-2 peer-focus-visible/from:outline-link",
                isTo &&
                  "peer-focus-visible/to:outline-2 peer-focus-visible/to:outline-offset-2 peer-focus-visible/to:outline-link",
              )}
              style={{ left: position(index) }}
              aria-hidden
            >
              {mark}
            </span>
          );
        })}
      </div>
    </div>
  );
}
