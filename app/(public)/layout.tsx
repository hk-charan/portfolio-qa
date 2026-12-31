import {
  getPublicChatbotSettings,
  getPublicProfile,
  getPublicSiteSettings,
  getPublicSocialLinks,
} from "@/lib/data/portfolio";
import { Navbar } from "@/components/public/navbar";
import { Footer } from "@/components/public/footer";
import { PortfolioChatbot } from "@/components/chatbot/portfolio-chatbot";
import { PageTracker } from "@/components/analytics/page-tracker";
import { ScrollProgress } from "@/components/public/scroll-progress";

export const dynamic = "force-dynamic";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [profile, siteSettings, socialLinks, chatbotSettings] =
    await Promise.all([
      getPublicProfile(),
      getPublicSiteSettings(),
      getPublicSocialLinks(),
      getPublicChatbotSettings(),
    ]);

  return (
    <div id="top" className="flex min-h-screen flex-col bg-bg-primary text-text-primary">
      <ScrollProgress />
      <div aria-hidden="true" className="grain-overlay" />
      <PageTracker />
      <Navbar
        logoText="CHARAN"
        resumeUrl={profile.resume_url}
        availabilityStatus={profile.availability_status}
      />
      <main className="flex-1">{children}</main>
      <Footer
        profile={profile}
        siteSettings={siteSettings}
        socialLinks={socialLinks}
      />
      <PortfolioChatbot settings={chatbotSettings} />
    </div>
  );
}
