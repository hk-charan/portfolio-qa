import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Profile, SiteSettings, SocialLink } from "@/types/database";
import { SocialIcon } from "@/components/public/social-icon";
import { BrandLogo } from "@/components/shared/brand-logo";

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Footer({
  profile,
  siteSettings,
  socialLinks,
}: {
  profile: Profile;
  siteSettings: SiteSettings;
  socialLinks: SocialLink[];
}) {
  return (
    <footer className="hero-grid relative mt-auto overflow-hidden border-t border-[#D7E3DD] bg-[#F7FBF9] text-[#0B1411] transition-colors duration-200 dark:border-white/10 dark:bg-[#090E13] dark:text-[#F3F6F8]">
      {/* Top Emerald Accent Hairline */}
      <div
        aria-hidden="true"
        className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#059669]/35 to-transparent dark:via-[#2EE686]/35"
      />

      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-[260px] w-[260px] rounded-full bg-[#10B981]/8 blur-[110px] dark:bg-[#2EE686]/6"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-12 xl:px-16">
        {/* Top Row: Brand, Navigation Links, Socials */}
        <div className="grid gap-8 md:grid-cols-12 md:items-center">
          <div className="min-w-0 space-y-2.5 md:col-span-4">
            <Link
              href="/admin/login"
              aria-label="Admin sign in"
              className="inline-flex items-center transition-opacity hover:opacity-85"
            >
              <BrandLogo name="CHARAN" />
            </Link>
            {profile.professional_title && (
              <p className="max-w-xs font-mono text-[11px] leading-relaxed text-[#566C63] dark:text-[#8A96A8]">
                {profile.professional_title}
              </p>
            )}
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-medium text-[#3F524B] dark:text-[#98A4B3] md:col-span-5 md:justify-center"
          >
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-[#059669] dark:hover:text-[#2EE686]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-2 md:col-span-3 md:justify-end">
            {socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                title={link.label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#CFE0D8] bg-white/90 text-[#3F524B] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#059669]/50 hover:text-[#059669] dark:border-white/12 dark:bg-[#0C1319] dark:text-[#98A4B3] dark:shadow-none dark:hover:border-[#2EE686]/45 dark:hover:text-[#2EE686]"
              >
                <SocialIcon
                  name={link.icon_name || link.platform}
                  className="h-4 w-4"
                />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Hairline Meta Row */}
        <div className="mt-8 flex flex-col gap-3 border-t border-[#D7E3DD] pt-6 text-xs text-[#566C63] dark:border-white/10 dark:text-[#8A96A8] sm:flex-row sm:items-center sm:justify-between">
          <p>{siteSettings.footer_copyright}</p>

          <div className="flex flex-wrap items-center gap-4">
            {profile.location && !profile.location.startsWith("[") && (
              <span className="font-mono text-[11px]">{profile.location}</span>
            )}
            <a
              href="#top"
              className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#047857] transition-colors hover:text-[#059669] dark:text-[#2EE686] dark:hover:text-[#47F098]"
            >
              <span>Top</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
