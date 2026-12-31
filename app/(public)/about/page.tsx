import type { Metadata } from "next";
import Link from "next/link";
import { PortraitScannerImage } from "@/components/public/portrait-scanner-image";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Cpu,
  FileText,
  Terminal,
} from "lucide-react";
import { getPublicProfile, getPublicSkills } from "@/lib/data/portfolio";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { SkillsSection } from "@/components/public/skills-section";
import { PageBackBar } from "@/components/public/page-back-bar";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("about", "/about");
}

export default async function AboutPage() {
  const [profile, skillCategories] = await Promise.all([
    getPublicProfile(),
    getPublicSkills(),
  ]);

  const cleanLocation =
    profile.location && !profile.location.startsWith("[")
      ? profile.location
      : null;

  const strengths = profile.professional_strengths ?? [];

  return (
    <div>
      <section className="hero-grid relative overflow-hidden border-b border-border bg-[#F4F9F6] pb-16 pt-8 text-[#0B1411] transition-colors duration-200 dark:border-white/10 dark:bg-[#070B0F] dark:text-[#F3F6F8] sm:pb-24 sm:pt-12">
        {/* Ambient Emerald Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-12 h-[380px] w-[380px] rounded-full bg-[#10B981]/12 blur-[120px] dark:bg-[#2EE686]/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F4F9F6]/45 via-transparent to-[#F4F9F6]/85 dark:from-[#070B0F]/35 dark:via-transparent dark:to-[#070B0F]/85"
        />

        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 xl:px-16">
          <PageBackBar
            href="/"
            label="Back to Home"
            mobileCrumb="// About"
            crumb="PROFILE // /about"
          />

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-12 xl:gap-16">
            {/* Left Portrait Card — Matches Hero HUD Frame */}
            <div className="lg:col-span-4">
              <div className="relative mx-auto w-full max-w-[360px] overflow-hidden rounded-2xl border border-[#059669]/25 bg-gradient-to-b from-[#DFF2E9] via-[#EDF7F2] to-[#F7FBF9] shadow-[0_22px_50px_-16px_rgba(5,150,105,0.22)] dark:border-[#2EE686]/25 dark:from-[#0E201D] dark:via-[#0B1618] dark:to-[#081014] dark:shadow-[0_0_50px_rgba(46,230,134,0.12)] lg:max-w-none">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-4 z-10 h-1 w-8 rounded-full bg-[#059669]/80 shadow-[0_0_10px_rgba(5,150,105,0.45)] dark:bg-[#2EE686]/80 dark:shadow-[0_0_10px_rgba(46,230,134,0.65)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-4 z-10 h-5 w-5 border-r border-t border-[#059669]/45 dark:border-[#2EE686]/50"
                />

                <div className="relative aspect-[3/4] w-full">
                  <PortraitScannerImage
                    src={profile.profile_image_url || "/images/charan-portrait.png"}
                    alt={profile.full_name}
                    sizes="(max-width: 1024px) 360px, 32vw"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-20 bg-gradient-to-t from-[#070B0F]/18 via-transparent to-transparent dark:h-28 dark:from-[#070B0F]/88 dark:via-[#070B0F]/45"
                  />
                </div>

                <div className="absolute inset-x-3 bottom-3 z-[4] overflow-hidden rounded-xl border border-[#059669]/25 bg-white/80 px-3.5 py-2.5 text-[#0B1411] shadow-sm backdrop-blur-md dark:border-[#2EE686]/25 dark:bg-[#081014]/82 dark:text-[#F3F6F8] dark:shadow-none">
                  <div className="flex items-center justify-between gap-2">
                    <p className="flex min-w-0 items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.08em]">
                      <span className="relative flex h-2 w-2 shrink-0">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#059669] opacity-75 dark:bg-[#2EE686]" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#059669] dark:bg-[#2EE686]" />
                      </span>
                      <span className="truncate">{profile.full_name}</span>
                    </p>
                    {cleanLocation && (
                      <span className="shrink-0 rounded-full border border-[#059669]/20 bg-[#ECFDF5]/90 px-2 py-0.5 font-mono text-[9px] font-medium text-[#047857] dark:border-[#2EE686]/25 dark:bg-[#0D211B]/80 dark:text-[#2EE686]">
                        {cleanLocation}
                      </span>
                    )}
                  </div>
                  {profile.professional_title && (
                    <p className="mt-1.5 border-t border-[#059669]/12 pt-1.5 font-mono text-[10px] leading-snug text-[#3F524B] dark:border-white/10 dark:text-[#98A4B3]">
                      {profile.professional_title}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Right Bio & Strengths Column */}
            <div className="space-y-8 lg:col-span-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#047857] shadow-xs dark:border-[#2EE686]/35 dark:bg-[#0D211B]/85 dark:text-[#2EE686] dark:shadow-none">
                  <Terminal className="h-3 w-3 shrink-0" />
                  <span>
                    01 {"//"} ABOUT {profile.full_name}
                  </span>
                </div>

                <h1 className="text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0B1411] dark:text-white sm:text-5xl">
                  {profile.professional_title}
                </h1>

                {profile.short_intro && (
                  <p className="max-w-2xl text-base leading-[1.7] text-[#3F524B] dark:text-[#98A4B3] sm:text-lg">
                    {profile.short_intro}
                  </p>
                )}
              </div>

              {profile.full_bio && (
                <div className="relative rounded-2xl border border-[#CFE0D8] bg-white/95 p-6 shadow-card dark:border-white/12 dark:bg-[#0C1319]/90 sm:p-8">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-6 top-0 h-1 w-10 -translate-y-px rounded-full bg-[#059669] dark:bg-[#2EE686]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 top-4 h-4 w-4 border-r border-t border-[#059669]/40 dark:border-[#2EE686]/45"
                  />
                  <div className="whitespace-pre-line text-[15px] leading-[1.8] text-[#3F524B] dark:text-[#A5B2C2] sm:text-base">
                    {profile.full_bio}
                  </div>
                </div>
              )}

              {(profile.career_interests || profile.technical_interests) && (
                <div className="grid gap-4 sm:grid-cols-2">
                  {profile.career_interests && (
                    <div className="rounded-xl border border-[#D5E2DC] bg-white/95 p-5 shadow-card dark:border-white/12 dark:bg-[#0C1319]/90">
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#059669]/25 bg-[#ECFDF5] text-[#059669] dark:border-[#2EE686]/35 dark:bg-[#0D211B] dark:text-[#2EE686]">
                          <Compass className="h-4 w-4" />
                        </span>
                        <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0B1411] dark:text-[#F3F6F8]">
                          Career Interests
                        </h2>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#3F524B] dark:text-[#98A4B3]">
                        {profile.career_interests}
                      </p>
                    </div>
                  )}

                  {profile.technical_interests && (
                    <div className="rounded-xl border border-[#D5E2DC] bg-white/95 p-5 shadow-card dark:border-white/12 dark:bg-[#0C1319]/90">
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#059669]/25 bg-[#ECFDF5] text-[#059669] dark:border-[#2EE686]/35 dark:bg-[#0D211B] dark:text-[#2EE686]">
                          <Cpu className="h-4 w-4" />
                        </span>
                        <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0B1411] dark:text-[#F3F6F8]">
                          Technical Focus
                        </h2>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#3F524B] dark:text-[#98A4B3]">
                        {profile.technical_interests}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {strengths.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5">
                    <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4A5E56] dark:text-[#8A96A8]">
                      Core Strengths
                    </h2>
                    <span className="rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#047857] dark:border-[#2EE686]/35 dark:bg-[#0D211B] dark:text-[#2EE686]">
                      {String(strengths.length).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    {strengths.map((s, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 rounded-xl border border-[#D5E2DC] bg-white/95 px-4 py-3 text-sm font-medium text-[#0B1411] shadow-card dark:border-white/12 dark:bg-[#0C1319]/90 dark:text-[#F3F6F8]"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#059669]/25 bg-[#ECFDF5] font-mono text-[11px] font-semibold text-[#047857] dark:border-[#2EE686]/35 dark:bg-[#0D211B] dark:text-[#2EE686]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1">{s}</span>
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#059669]/80 dark:text-[#2EE686]/80" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-3.5 pt-1">
                <Link
                  href="/projects"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#059669] px-5 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(5,150,105,0.4)] transition-colors hover:bg-[#047857] dark:bg-[#2EE686] dark:text-[#05120C] dark:shadow-[0_0_24px_rgba(46,230,134,0.28)] dark:hover:bg-[#47F098]"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                {profile.resume_url && (
                  <a
                    href={profile.resume_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#C6D6CE] bg-white px-5 text-sm font-medium text-[#0B1411] shadow-card transition-colors hover:border-[#059669] hover:text-[#059669] dark:border-white/15 dark:bg-[#101820] dark:text-[#F3F6F8] dark:shadow-none dark:hover:border-[#2EE686]/50 dark:hover:text-[#2EE686]"
                  >
                    <FileText className="h-4 w-4 text-[#546A61] dark:text-[#98A4B3]" />
                    <span>View Resume</span>
                    <ArrowUpRight className="h-4 w-4 text-[#546A61] dark:text-[#98A4B3]" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <SkillsSection categories={skillCategories} variant="detailed" />
    </div>
  );
}
