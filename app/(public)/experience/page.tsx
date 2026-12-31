import type { Metadata } from "next";
import { Briefcase } from "lucide-react";
import {
  buildSkillIconMap,
  getPublicCertifications,
  getPublicEducation,
  getPublicExperience,
  getPublicSkills,
} from "@/lib/data/portfolio";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { ExperienceSection } from "@/components/public/experience-section";
import { EducationSection } from "@/components/public/education-section";
import { CertificationsSection } from "@/components/public/certifications-section";
import { PageBackBar } from "@/components/public/page-back-bar";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("experience", "/experience");
}

export default async function ExperiencePage() {
  const [experiences, skillCategories, education, certifications] =
    await Promise.all([
      getPublicExperience(),
      getPublicSkills(),
      getPublicEducation(),
      getPublicCertifications(),
    ]);

  const skillIconMap = buildSkillIconMap(skillCategories);

  return (
    <div>
      <section className="hero-grid relative overflow-hidden border-b border-border bg-[#F7FBF9] pb-12 pt-8 text-[#0B1411] transition-colors duration-200 dark:border-white/10 dark:bg-[#090E13] dark:text-[#F3F6F8] sm:pb-16 sm:pt-12">
        {/* Subtle Ambient Emerald Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-8 h-[340px] w-[340px] rounded-full bg-[#10B981]/10 blur-[120px] dark:bg-[#2EE686]/8"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F7FBF9]/50 via-transparent to-[#F7FBF9]/85 dark:from-[#090E13]/45 dark:via-transparent dark:to-[#090E13]/85"
        />

        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 xl:px-16">
          <PageBackBar
            href="/"
            label="Back to Home"
            mobileCrumb="// Experience"
            crumb="BACKGROUND // /experience"
          />

          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#047857] shadow-xs dark:border-[#2EE686]/35 dark:bg-[#0D211B]/85 dark:text-[#2EE686] dark:shadow-none">
              <Briefcase className="h-3 w-3 shrink-0" />
              <span>05 {"//"} BACKGROUND</span>
            </div>

            <h1 className="text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#0B1411] dark:text-white sm:text-5xl">
              Experience, Education &amp;{" "}
              <span className="text-[#059669] dark:text-[#2EE686]">
                Credentials
              </span>
            </h1>

            <p className="max-w-2xl text-base leading-[1.7] text-[#3F524B] dark:text-[#98A4B3]">
              A complete overview of my professional roles, academic foundation, and industry certifications.
            </p>
          </div>
        </div>
      </section>

      <ExperienceSection
        experiences={experiences}
        skillIconMap={skillIconMap}
        showViewAll={false}
      />
      <EducationSection education={education} />
      <CertificationsSection
        certifications={certifications}
        showViewAll={false}
        enableSearch
      />
    </div>
  );
}
