import { ArchiveSection } from "@/features/archive/components/ArchiveSection";
import { NewsletterSection } from "@/features/newsletter/components/NewsletterSection";
import { ProfilesSection } from "@/features/profileCard/components/ProfilesSection";

export default function HomePage() {
  return (
    // 장소 목록을 화면 끝까지 늘리는 50vw에는 스크롤바 폭이 포함된다.
    // 스크롤바가 자리를 차지하는 환경(Windows 등)에서 페이지에 가로 스크롤이 생기지 않도록 자른다.
    <main className="overflow-x-clip">
      <ProfilesSection />
      <NewsletterSection />
      <ArchiveSection />
    </main>
  );
}
