import { Suspense } from "react";
import { ProfileList, ProfileListFallback } from "./ProfileList";

export function ProfilesSection() {
  return (
    <section
      aria-labelledby="profiles-title"
      className="page-container flex flex-col gap-64 pt-120 pb-110 md:gap-134"
    >
      <h1 id="profiles-title" className="max-w-640 typo-section-title">
        Snap photos and share like never before
      </h1>
      <Suspense fallback={<ProfileListFallback />}>
        <ProfileList />
      </Suspense>
    </section>
  );
}
