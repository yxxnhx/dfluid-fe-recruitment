import { ArchiveSection } from "@/features/archive/components/ArchiveSection";
import { NewsletterSection } from "@/features/newsletter/components/NewsletterSection";
import { ProfilesSection } from "@/features/profileCard/components/ProfilesSection";

export default function HomePage() {
  return (
    <main>
      <ProfilesSection />
      <NewsletterSection />
      <ArchiveSection />
    </main>
  );
}
