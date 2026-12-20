"use client";

import { cn } from "@/lib/cn";

type Range<T extends number> = { from: T; to: T };

type RangeSliderProps<T extends number> = {
  marks: readonly T[]; // 선택할 수 있는 지점 (오름차순, 같은 간격으로 배치)
  value: Range<T>; // from, to 모두 marks 중 하나
  onChange: (value: Range<T>) => void;
  labels: { from: string; to: string }; // 스크린 리더가 읽을 핸들 이름
};

/**
 * 단계형 범위 슬라이더 (핸들 2개). 핸들은 지점 사이만 이동한다.
 *
 * 보이는 부분(트랙, 원)은 그림일 뿐이고, 조작은 그 위에 겹친 투명한 input[type=range] 2개가 받는다.
 * 키보드 조작과 스크린 리더 안내를 브라우저가 기본으로 해준다.
 */
export function RangeSlider<T extends number>({
  marks,
  value,
  onChange,
  labels,
}: RangeSliderProps<T>) {
  const last = marks.length - 1;
  const from = marks.indexOf(value.from);
  const to = marks.indexOf(value.to);
  const percent = (index: number) => (index / last) * 100;

  return (
    <div className="h-50 w-full max-w-slider rounded-full border border-filter-border p-4">
      <div className="relative h-full">
        {/* 원의 중심이 양 끝에 오도록 원 반지름(20px)만큼 안쪽에 그린다 */}
        <div className="absolute inset-x-20 inset-y-0" aria-hidden>
          <div className="absolute inset-x-0 top-1/2 h-10 -translate-y-1/2 bg-track" />
          <div
            className="absolute top-1/2 h-10 -translate-y-1/2 bg-fg"
            style={{
              left: `${percent(from)}%`,
              right: `${100 - percent(to)}%`,
            }}
          />
          {marks.map((mark, index) => (
            <span
              key={mark}
              className={cn(
                "absolute top-1/2 flex size-40 -translate-1/2 items-center justify-center rounded-full typo-slider text-page",
                index >= from && index <= to ? "bg-fg" : "bg-track",
              )}
              style={{ left: `${percent(index)}%` }}
            >
              {mark}
            </span>
          ))}
        </div>

        <HandleInput
          marks={marks}
          index={from}
          label={labels.from}
          onMove={(next) =>
            onChange({ from: marks[Math.min(next, to)]!, to: value.to })
          }
          // 두 핸들이 겹치면 위에 있는 input만 잡힌다. 기본은 나중에 그린 끝 핸들이 위에 오고,
          // 오른쪽 절반에서는 시작 핸들을 위로 올려 왼쪽으로 끌 수 있게 한다.
          className={from > last / 2 ? "z-10" : undefined}
        />
        <HandleInput
          marks={marks}
          index={to}
          label={labels.to}
          onMove={(next) =>
            onChange({ from: value.from, to: marks[Math.max(next, from)]! })
          }
        />
      </div>
    </div>
  );
}

type HandleInputProps = {
  marks: readonly number[];
  index: number;
  label: string;
  onMove: (index: number) => void;
  className?: string;
};

/** 핸들 하나. input의 값은 지점의 순서이고, 스크린 리더에는 실제 값(연도)을 읽어준다 */
function HandleInput({
  marks,
  index,
  label,
  onMove,
  className,
}: HandleInputProps) {
  return (
    <input
      type="range"
      min={0}
      max={marks.length - 1}
      value={index}
      aria-label={label}
      aria-valuetext={String(marks[index])}
      onChange={(event) => onMove(Number(event.target.value))}
      className={cn("range-input absolute inset-0 size-full", className)}
    />
  );
}
