import { ArchiveSection } from "@/features/archive/components/ArchiveSection";
import { NewsletterSection } from "@/features/newsletter/components/NewsletterSection";
import { ProfilesSection } from "@/features/profileCard/components/ProfilesSection";

// 저장된 배경 사진을 첫 HTML에 넣으려면 쿠키를 읽은 뒤 화면을 보내야 한다.
// 미리 만든 정적 화면을 먼저 보내면 새로고침할 때 빈 배경이 보였다가 사진으로 바뀐다.
export const instant = false;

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
