import { Suspense } from "react";
import { ProfileList, ProfileListFallback } from "./ProfileList";

export function ProfilesSection() {
  return (
    <section
      aria-labelledby="profiles-title"
      className="page-container flex flex-col gap-64 pt-120 pb-110 md:gap-134"
    >
      <h1 id="profiles-title" className="typo-section-title max-w-640">
        Snap photos and share like never before
      </h1>
      {/* 섞기 전 순서가 보이지 않도록, 같은 목록을 숨긴 채로 자리만 잡아둔다 */}
      <Suspense fallback={<ProfileListFallback />}>
        <ProfileList />
      </Suspense>
    </section>
  );
}

