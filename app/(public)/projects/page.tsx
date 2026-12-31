import type { Metadata } from "next";
import { FolderGit2 } from "lucide-react";
import { getPublicProjects } from "@/lib/data/portfolio";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { ProjectsBrowser } from "@/components/public/projects-browser";
import { PageBackBar } from "@/components/public/page-back-bar";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("projects", "/projects");
}

export default async function ProjectsPage() {
  const projects = await getPublicProjects({ sortBy: "latest" });

  return (
    <section className="hero-grid relative min-h-[calc(100vh-4rem)] overflow-hidden bg-[#F4F9F6] pb-16 pt-8 text-[#0B1411] transition-colors duration-200 dark:bg-[#070B0F] dark:text-[#F3F6F8] sm:pb-24 sm:pt-12">
      {/* Subtle Ambient Emerald Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 h-[400px] w-[400px] rounded-full bg-[#10B981]/10 blur-[120px] dark:bg-[#2EE686]/8"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F4F9F6]/50 via-transparent to-[#F4F9F6]/85 dark:from-[#070B0F]/45 dark:via-transparent dark:to-[#070B0F]/85"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 xl:px-16">
        <PageBackBar
          href="/"
          label="Back to Home"
          mobileCrumb="// Projects"
          crumb="PORTFOLIO // /projects"
        />

        <div className="mb-12 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#047857] shadow-xs dark:border-[#2EE686]/35 dark:bg-[#0D211B]/85 dark:text-[#2EE686] dark:shadow-none">
            <FolderGit2 className="h-3 w-3 shrink-0" />
            <span>03 {"//"} PORTFOLIO</span>
          </div>

          <h1 className="text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#0B1411] dark:text-white sm:text-5xl">
            Projects &amp;{" "}
            <span className="text-[#059669] dark:text-[#2EE686]">
              Case Studies
            </span>
          </h1>

          <p className="text-base leading-[1.7] text-[#3F524B] dark:text-[#98A4B3]">
            Engineering work spanning end-to-end test automation frameworks, quality tooling, and full-stack web applications.
          </p>
        </div>

        <ProjectsBrowser projects={projects} />
      </div>
    </section>
  );
}
