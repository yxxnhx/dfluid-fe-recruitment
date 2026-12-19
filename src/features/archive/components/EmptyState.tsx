type EmptyStateProps = {
  onReset: () => void;
};

/**
 * 결과 없음 화면 (시안에 없어 직접 정의).
 * 카드 한 장 높이(415px)를 유지해 필터를 바꿀 때 아래 레이아웃이 크게 흔들리지 않게 하고,
 * 다음 행동(필터 초기화)을 바로 할 수 있게 버튼을 둔다.
 */
export function EmptyState({ onReset }: EmptyStateProps) {
  return (
    <div className="flex min-h-415 flex-col items-center justify-center rounded-card border border-dashed border-filter-border px-20 text-center">
      <p className="typo-heading">No places found</p>
      <p className="mt-8 typo-body text-fg-body">
        Try another continent or widen the year range.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-24 h-40 rounded-full bg-fg px-20 typo-control text-page transition-opacity hover:opacity-80"
      >
        Reset filters
      </button>
    </div>
  );
}
