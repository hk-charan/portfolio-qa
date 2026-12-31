import type { Metadata } from "next";
import { getPublicProfile } from "@/lib/data/portfolio";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { ContactSection } from "@/components/public/contact-section";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("contact", "/contact");
}

export default async function ContactPage() {
  const profile = await getPublicProfile();

  return <ContactSection profile={profile} isStandalonePage />;
}
