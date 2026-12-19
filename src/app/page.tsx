import { NewsletterSection } from "@/features/newsletter/components/NewsletterSection";
import { ProfilesSection } from "@/features/profileCard/components/ProfilesSection";

export default function HomePage() {
  return (
    <main>
      <ProfilesSection />
      <NewsletterSection />
    </main>
  );
}
