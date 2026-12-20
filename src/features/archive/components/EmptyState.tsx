type EmptyStateProps = {
  onReset: () => void;
};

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
