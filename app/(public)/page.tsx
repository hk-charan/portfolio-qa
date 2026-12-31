import { Suspense } from "react";
import type { Metadata } from "next";
import {
  buildSkillIconMap,
  getPublicBlogPosts,
  getPublicCertifications,
  getPublicEducation,
  getPublicExperience,
  getPublicProfile,
  getPublicProjects,
  getPublicSiteSettings,
  getPublicSkills,
  getPublicSocialLinks,
} from "@/lib/data/portfolio";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { HeroSection } from "@/components/public/hero-section";
import { AboutSection } from "@/components/public/about-section";
import { SkillsSection } from "@/components/public/skills-section";
import { ProjectsSection } from "@/components/public/projects-section";
import { ExperienceSection } from "@/components/public/experience-section";
import { EducationSection } from "@/components/public/education-section";
import { CertificationsSection } from "@/components/public/certifications-section";
import { BlogSection } from "@/components/public/blog-section";
import { ContactSection } from "@/components/public/contact-section";
import {
  AboutSkeleton,
  HeroSkeleton,
  ProjectsSkeleton,
  SkillsSkeleton,
} from "@/components/public/section-skeletons";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("home", "/");
}

async function HeroBlock() {
  const [profile, siteSettings, socialLinks] = await Promise.all([
    getPublicProfile(),
    getPublicSiteSettings(),
    getPublicSocialLinks(),
  ]);

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.full_name,
    jobTitle: profile.professional_title,
    description: profile.short_intro,
    url: baseUrl,
    sameAs: socialLinks.map((l) => l.url),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection
        profile={profile}
        socialLinks={socialLinks}
        showHeroImage={siteSettings.show_hero_image ?? true}
        showHeroImageMobile={siteSettings.show_hero_image_mobile ?? true}
        showHeroWorkflowMobile={siteSettings.show_hero_workflow_mobile ?? true}
        heroMetrics={siteSettings.hero_metrics}
      />
    </>
  );
}

async function AboutBlock() {
  const profile = await getPublicProfile();
  return <AboutSection profile={profile} />;
}

async function SkillsBlock() {
  const skillCategories = await getPublicSkills();
  return <SkillsSection categories={skillCategories} />;
}

async function ProjectsBlock() {
  const allPublishedProjects = await getPublicProjects();
  const featured = allPublishedProjects
    .filter((p) => p.is_featured)
    .slice(0, 4);
  const projectsToShow =
    featured.length > 0 ? featured : allPublishedProjects.slice(0, 4);

  return <ProjectsSection projects={projectsToShow} />;
}

async function LowerSectionsBlock() {
  const [
    profile,
    siteSettings,
    experiences,
    skillCategories,
    education,
    certifications,
    recentBlogs,
  ] = await Promise.all([
    getPublicProfile(),
    getPublicSiteSettings(),
    getPublicExperience(),
    getPublicSkills(),
    getPublicEducation(),
    getPublicCertifications(),
    getPublicBlogPosts(),
  ]);

  const skillIconMap = buildSkillIconMap(skillCategories);
  const featured = recentBlogs.filter((b) => b.is_featured).slice(0, 3);
  const blogsToShow =
    featured.length > 0 ? featured : recentBlogs.slice(0, 3);

  return (
    <>
      <ExperienceSection
        experiences={experiences}
        skillIconMap={skillIconMap}
      />
      {siteSettings.show_education && <EducationSection education={education} />}
      {siteSettings.show_certifications && (
        <CertificationsSection
          certifications={certifications.filter((c) => c.show_on_home !== false)}
          totalCount={certifications.length}
          showViewAll
        />
      )}
      {siteSettings.show_blog && (
        <BlogSection
          posts={blogsToShow}
          authorName="H K Charan"
          authorImageUrl={
            profile.profile_image_url || "/images/charan-portrait.png"
          }
        />
      )}
      <ContactSection profile={profile} />
    </>
  );
}

export default function HomePage() {
  return (
    <>
      <Suspense fallback={<HeroSkeleton />}>
        <HeroBlock />
      </Suspense>
      <Suspense fallback={<AboutSkeleton />}>
        <AboutBlock />
      </Suspense>
      <Suspense fallback={<SkillsSkeleton />}>
        <SkillsBlock />
      </Suspense>
      <Suspense fallback={<ProjectsSkeleton />}>
        <ProjectsBlock />
      </Suspense>
      <Suspense
        fallback={
          <div
            aria-busy="true"
            className="min-h-[420px] bg-[#F4F9F6] dark:bg-[#070B0F]"
          />
        }
      >
        <LowerSectionsBlock />
      </Suspense>
    </>
  );
}
