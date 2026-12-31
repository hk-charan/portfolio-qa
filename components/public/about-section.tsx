"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Briefcase, CheckCircle2, Terminal } from "lucide-react";
import type { Profile } from "@/types/database";
import { FadeIn } from "@/components/shared/motion-primitives";

function splitAboutHeadline(raw: string): { lead: string; accent: string } {
  const clean = raw.trim();
  if (!clean) {
    return {
      lead: "Quality isn't an afterthought — it's ",
      accent: "engineered into every release.",
    };
  }
  const dashIdx = clean.indexOf("—");
  if (dashIdx !== -1 && dashIdx < clean.length - 1) {
    const afterDash = clean.slice(dashIdx + 1).trim();
    const firstSpace = afterDash.indexOf(" ");
    if (firstSpace !== -1) {
      return {
        lead: `${clean.slice(0, dashIdx + 1)} ${afterDash.slice(0, firstSpace + 1)}`,
        accent: afterDash.slice(firstSpace + 1),
      };
    }
    return {
      lead: `${clean.slice(0, dashIdx + 1)} `,
      accent: afterDash,
    };
  }
  const words = clean.split(/\s+/).filter(Boolean);
  if (words.length <= 3) return { lead: "", accent: clean };
  const splitAt = Math.max(1, words.length - 3);
  return {
    lead: `${words.slice(0, splitAt).join(" ")} `,
    accent: words.slice(splitAt).join(" "),
  };
}

export function AboutSection({ profile }: { profile: Profile }) {
  const { lead: aboutLead, accent: aboutAccent } = splitAboutHeadline(
    profile.about_headline || ""
  );
  const cleanLocation =
    profile.location && !profile.location.startsWith("[")
      ? profile.location
      : null;

  const summary =
    profile.short_intro?.trim() ||
    (profile.full_bio ? profile.full_bio.split(/\n\s*\n/)[0] : "");

  const strengths = profile.professional_strengths ?? [];
  const previewStrengths = strengths.slice(0, 4);
  const remainingCount = Math.max(0, strengths.length - previewStrengths.length);

  return (
    <section
      id="about"
      className="hero-grid relative overflow-hidden border-b border-border bg-[#F7FBF9] py-16 text-[#0B1411] transition-colors duration-200 dark:border-white/10 dark:bg-[#090E13] dark:text-[#F3F6F8] sm:py-20 lg:py-24"
    >
      {/* Subtle Ambient Emerald Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-1/4 h-[360px] w-[360px] rounded-full bg-[#10B981]/10 blur-[120px] dark:bg-[#2EE686]/8"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F7FBF9]/70 via-transparent to-[#F7FBF9]/90 dark:from-[#090E13]/65 dark:via-transparent dark:to-[#090E13]/90"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <FadeIn>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            {/* LEFT COLUMN: Eyebrow, Heading & Quick-Facts Dossier */}
            <div className="space-y-7 lg:col-span-5">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#047857] shadow-xs dark:border-[#2EE686]/35 dark:bg-[#0D211B]/85 dark:text-[#2EE686] dark:shadow-none">
                  <Terminal className="h-3 w-3 shrink-0" />
                  <span>01 {"//"} ABOUT ME</span>
                </div>

                <h2 className="text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0B1411] dark:text-white sm:text-4xl lg:text-[2.45rem]">
                  {aboutLead}
                  <span className="relative inline-block text-[#059669] dark:text-[#2EE686]">
                    <span>{aboutAccent}</span>
                    <svg
                      viewBox="0 0 320 12"
                      fill="none"
                      aria-hidden="true"
                      preserveAspectRatio="none"
                      className="absolute -bottom-1.5 left-0 h-3 w-full text-[#059669] dark:text-[#2EE686]"
                    >
                      <motion.path
                        d="M2 8.5C90 2.5 230 2.5 318 7.5"
                        stroke="currentColor"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{
                          duration: 0.9,
                          delay: 0.15,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    </svg>
                  </span>
                </h2>
              </div>

              {/* Compact Quick-Facts Dossier Card */}
              <div className="overflow-hidden rounded-2xl border border-[#CFE0D8] bg-white shadow-card dark:border-white/12 dark:bg-[#0C1319]/95 dark:shadow-lg">
                <div className="flex items-center justify-between border-b border-[#DDE9E3] bg-[#EFF6F2] px-4 py-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#059669]/30 dark:bg-white/15" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#059669]/50 dark:bg-white/25" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#059669] dark:bg-[#2EE686]" />
                    </span>
                    <span className="ml-1 font-mono text-[11px] text-[#4A5E56] dark:text-[#8A96A8]">
                      profile.spec.ts
                    </span>
                  </div>
                  <span className="rounded border border-[#059669]/30 bg-[#ECFDF5] px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-[#047857] dark:border-[#2EE686]/40 dark:bg-[#0D241C] dark:text-[#2EE686]">
                    VERIFIED
                  </span>
                </div>

                <dl className="divide-y divide-[#E4EEE9] px-4 text-sm dark:divide-white/8">
                  <div className="flex items-start justify-between gap-4 py-3.5">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#566C63] dark:text-[#647181]">
                      Engineer
                    </dt>
                    <dd className="text-right font-medium text-[#0B1411] dark:text-[#F3F6F8]">
                      {profile.full_name}
                    </dd>
                  </div>

                  <div className="flex items-start justify-between gap-4 py-3.5">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#566C63] dark:text-[#647181]">
                      Role
                    </dt>
                    <dd className="text-right font-medium text-[#0B1411] dark:text-[#F3F6F8]">
                      {profile.professional_title}
                    </dd>
                  </div>

                  {cleanLocation && (
                    <div className="flex items-start justify-between gap-4 py-3.5">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#566C63] dark:text-[#647181]">
                        Location
                      </dt>
                      <dd className="text-right font-medium text-[#0B1411] dark:text-[#F3F6F8]">
                        {cleanLocation}
                      </dd>
                    </div>
                  )}

                  {profile.availability_status && (
                    <div className="flex items-start justify-between gap-4 py-3.5">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#566C63] dark:text-[#647181]">
                        Status
                      </dt>
                      <dd className="inline-flex max-w-[230px] items-center justify-end gap-2 text-right text-xs font-medium text-[#047857] dark:text-[#2EE686]">
                        <span className="relative flex h-2 w-2 shrink-0">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#059669] opacity-75 dark:bg-[#2EE686]" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#059669] dark:bg-[#2EE686]" />
                        </span>
                        <span>{profile.availability_status}</span>
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            </div>

            {/* RIGHT COLUMN: Concise Intro, Highlights Preview & Actions */}
            <div className="space-y-7 lg:col-span-7">
              {summary && (
                <div className="relative rounded-2xl border border-[#CFE0D8] bg-white/95 p-6 shadow-card dark:border-white/12 dark:bg-[#0C1319]/90 sm:p-8">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-6 top-0 h-1 w-10 -translate-y-px rounded-full bg-[#059669] dark:bg-[#2EE686]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 top-4 h-4 w-4 border-r border-t border-[#059669]/40 dark:border-[#2EE686]/45"
                  />
                  <p className="text-[15px] leading-[1.8] text-[#3F524B] dark:text-[#A5B2C2] sm:text-base">
                    {summary}
                  </p>
                </div>
              )}

              {/* Highlights Preview (up to 4 items) */}
              {previewStrengths.length > 0 && (
                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4A5E56] dark:text-[#8A96A8]">
                      Key Highlights
                    </p>
                    {remainingCount > 0 && (
                      <Link
                        href="/about"
                        className="font-mono text-[11px] text-[#047857] hover:underline dark:text-[#2EE686]"
                      >
                        +{remainingCount} more in full background
                      </Link>
                    )}
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {previewStrengths.map((strength, idx) => (
                      <motion.div
                        key={idx}
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.18 }}
                        className="flex items-center gap-3 rounded-xl border border-[#D5E2DC] bg-white/95 px-4 py-3 text-sm font-medium text-[#0B1411] shadow-card transition-colors hover:border-[#059669]/55 dark:border-white/12 dark:bg-[#0C1319]/90 dark:text-[#F3F6F8] dark:hover:border-[#2EE686]/45"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#059669]/25 bg-[#ECFDF5] font-mono text-[11px] font-semibold text-[#047857] dark:border-[#2EE686]/35 dark:bg-[#0D211B] dark:text-[#2EE686]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1">{strength}</span>
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#059669]/80 dark:text-[#2EE686]/80" />
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Row */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/about"
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#059669] px-5 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(5,150,105,0.4)] transition-colors hover:bg-[#047857] dark:bg-[#2EE686] dark:text-[#05120C] dark:shadow-[0_0_24px_rgba(46,230,134,0.28)] dark:hover:bg-[#47F098]"
                >
                  <span>Read Full Background</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>

                <Link
                  href="/experience"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#C6D6CE] bg-white px-5 text-sm font-medium text-[#0B1411] shadow-card transition-colors hover:border-[#059669] hover:text-[#059669] dark:border-white/15 dark:bg-[#101820] dark:text-[#F3F6F8] dark:shadow-none dark:hover:border-[#2EE686]/50 dark:hover:text-[#2EE686]"
                >
                  <Briefcase className="h-4 w-4 text-[#546A61] dark:text-[#98A4B3]" />
                  <span>View Experience</span>
                </Link>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
