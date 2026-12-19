import { Suspense } from "react";
import { Archive } from "./Archive";

/**
 * 주소의 필터를 읽는 동안 보여줄 자리.
 * 필터 바와 카드 한 줄 높이를 미리 잡아 레이아웃 밀림(CLS)을 줄인다.
 */
function ArchiveFallback() {
  return (
    <div aria-hidden>
      <div className="mt-40 flex flex-wrap gap-20 md:mt-59">
        <div className="h-50 w-full rounded-full border border-filter-border md:w-340" />
        <div className="h-50 w-full max-w-slider rounded-full border border-filter-border" />
      </div>
      <div className="mt-40 -mr-[calc(50vw-50%)] flex gap-20 overflow-hidden md:mt-67">
        {Array.from({ length: 4 }, (_, i) => (
          <div
            key={i}
            className="min-h-415 w-[min(400px,85vw)] shrink-0 rounded-card bg-card"
          />
        ))}
      </div>
    </div>
  );
}

export function ArchiveSection() {
  return (
    <section
      aria-labelledby="archive-title"
      className="page-container pt-120 pb-120"
    >
      <h2 id="archive-title" className="typo-section-title">
        Duis tincidunt ut ligula vitae mollis.
      </h2>
      {/* nuqs는 내부에서 useSearchParams를 쓰므로 Suspense 경계가 필요하다 */}
      <Suspense fallback={<ArchiveFallback />}>
        <Archive />
      </Suspense>
    </section>
  );
}
