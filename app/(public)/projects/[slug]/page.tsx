import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  ExternalLink,
  FolderGit2,
  Layers,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import { GitHubIcon } from "@/components/public/social-icon";
import {
  getPublicProjectBySlug,
  getPublicProjects,
} from "@/lib/data/portfolio";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { formatDate } from "@/lib/utils/format";
import { ProjectGallery } from "@/components/public/project-gallery";
import { ShareButton } from "@/components/public/share-button";
import { ShimmerImage } from "@/components/public/shimmer-image";
import {
  PendingArrowLeft,
  PendingArrowRight,
  PendingCardOverlay,
  PendingTitleIndicator,
} from "@/components/public/link-pending-feedback";
import { PageBackBar } from "@/components/public/page-back-bar";
import { SectionActionLink } from "@/components/public/section-action-link";
import { FadeIn } from "@/components/shared/motion-primitives";
import type { ProjectImage } from "@/types/database";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublicProjectBySlug(slug);
  if (!project) {
    return buildPageMetadata("projects", `/projects/${slug}`);
  }
  return buildPageMetadata(`project-${slug}`, `/projects/${slug}`, {
    title: project.seo_title || `${project.title} — Case Study`,
    description: project.seo_description || project.short_description,
    ogImage: project.og_image_url || project.cover_image_url,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, recentProjects] = await Promise.all([
    getPublicProjectBySlug(slug),
    getPublicProjects({ sortBy: "latest", limit: 4 }),
  ]);

  if (!project) {
    notFound();
  }

  const otherProjects = recentProjects
    .filter((p) => p.id !== project.id)
    .slice(0, 3);

  const hasRichContent = /<[a-z][\s\S]*>/i.test(project.full_description || "");
  const dateLabel = formatDate(project.created_at || project.updated_at);

  const galleryImages: ProjectImage[] =
    project.images.length > 0
      ? project.images
      : project.cover_image_url
        ? [
            {
              id: `cover-${project.id}`,
              project_id: project.id,
              image_url: project.cover_image_url,
              caption: "",
              alt_text: project.title,
              display_order: 0,
              created_at: project.created_at,
              updated_at: project.updated_at,
            },
          ]
        : [];

  const hasAnyLink = Boolean(
    project.live_demo_url ||
      project.github_url ||
      (project.external_links && project.external_links.length > 0)
  );

  return (
    <article>
      {/* Section 1: Editorial Split Hero */}
      <section className="hero-grid relative overflow-x-clip border-b border-border bg-[#F4F9F6] pb-14 pt-8 text-[#0B1411] transition-colors duration-200 dark:border-white/10 dark:bg-[#070B0F] dark:text-[#F3F6F8] sm:pb-20 sm:pt-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-0 h-[420px] w-[420px] rounded-full bg-[#10B981]/10 blur-[130px] dark:bg-[#2EE686]/8"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-[320px] w-[320px] rounded-full bg-[#059669]/8 blur-[120px] dark:bg-[#2EE686]/5"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F4F9F6]/40 via-transparent to-[#F4F9F6]/85 dark:from-[#070B0F]/30 dark:via-transparent dark:to-[#070B0F]/85"
        />

        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 xl:px-16">
          {/* Top Navigation & Meta Strip */}
          <PageBackBar
            href="/projects"
            label="All Projects"
            mobileCrumb="// Case Study"
            crumb={`CASE STUDY // /${project.slug}`}
          />

          {/* Split Editorial Hero: Left Showcase + Right Project Summary Card */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            {/* Left Column: Code-Editor Showcase + Filmstrip */}
            {galleryImages.length > 0 && (
              <FadeIn className="min-w-0 lg:col-span-7">
                <ProjectGallery
                  images={galleryImages}
                  title={project.title}
                  slug={project.slug}
                />
              </FadeIn>
            )}

            {/* Right Column: Clean Unboxed Project Summary */}
            <FadeIn
              delay={0.05}
              className={
                galleryImages.length > 0
                  ? "min-w-0 lg:col-span-5"
                  : "min-w-0 lg:col-span-12"
              }
            >
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#047857] dark:border-[#2EE686]/35 dark:bg-[#0D211B]/85 dark:text-[#2EE686]">
                    <FolderGit2 className="h-3 w-3 shrink-0" />
                    <span>{project.category}</span>
                  </span>

                  {project.is_featured && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D5E2DC] bg-white px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#3F524B] dark:border-white/15 dark:bg-[#101820] dark:text-[#C4CEDB]">
                      <Sparkles className="h-3 w-3 text-[#059669] dark:text-[#2EE686]" />
                      <span>Featured</span>
                    </span>
                  )}
                </div>

                <h1 className="text-2xl font-bold leading-[1.08] tracking-[-0.035em] text-[#0B1411] dark:text-white sm:text-3xl lg:text-[2.35rem]">
                  {project.title}
                </h1>

                <p className="text-sm leading-[1.72] text-[#3F524B] dark:text-[#98A4B3] sm:text-[15px]">
                  {project.short_description}
                </p>

                {/* Meta + Share Strip */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-[#D7E3DD] py-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#4A5E56] dark:border-white/10 dark:text-[#8A96A8]">
                  {dateLabel && (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#059669] dark:text-[#2EE686]" />
                      <span>{dateLabel}</span>
                    </span>
                  )}
                  {project.technologies.length > 0 && (
                    <span className="inline-flex items-center gap-1.5">
                      <Layers className="h-3.5 w-3.5 text-[#059669] dark:text-[#2EE686]" />
                      <span>
                        {project.technologies.length}{" "}
                        {project.technologies.length === 1 ? "tool" : "tools"}
                      </span>
                    </span>
                  )}
                  <ShareButton title={project.title} className="ml-auto" />
                </div>

                {/* Technologies */}
                {project.technologies.length > 0 && (
                  <div>
                    <p className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#566C63] dark:text-[#7D8A9C]">
                      Technologies
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 8).map((tech) => (
                        <span
                          key={tech.id}
                          className="rounded-md border border-[#D5E2DC] bg-white px-2.5 py-1 font-mono text-[11px] text-[#0B1411] dark:border-white/12 dark:bg-[#101820] dark:text-[#D5DEE8]"
                        >
                          {tech.name}
                        </span>
                      ))}
                      {project.technologies.length > 8 && (
                        <span className="rounded-md border border-[#D5E2DC] bg-white px-2.5 py-1 font-mono text-[11px] text-[#566C63] dark:border-white/12 dark:bg-[#101820] dark:text-[#7D8A9C]">
                          +{project.technologies.length - 8}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Primary CTAs */}
                {(project.live_demo_url ||
                  project.github_url ||
                  (project.external_links &&
                    project.external_links.length > 0)) && (
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    {project.live_demo_url && (
                      <a
                        href={project.live_demo_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-[#059669] px-4 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#047857] dark:bg-[#2EE686] dark:text-[#05120C] dark:hover:bg-[#47F098] sm:flex-initial"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl border border-[#C6D6CE] bg-white px-4 text-xs font-semibold text-[#0B1411] transition-colors hover:border-[#059669] hover:text-[#059669] dark:border-white/15 dark:bg-[#101820] dark:text-[#F3F6F8] dark:hover:border-[#2EE686]/55 dark:hover:text-[#2EE686] sm:flex-initial"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>Source Code</span>
                      </a>
                    )}
                    {project.external_links?.map((link, idx) => (
                      <a
                        key={idx}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#C6D6CE] bg-white px-3.5 text-xs font-medium text-[#0B1411] transition-colors hover:border-[#059669] hover:text-[#059669] dark:border-white/15 dark:bg-[#101820] dark:text-[#F3F6F8] dark:hover:border-[#2EE686]/55 dark:hover:text-[#2EE686]"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Section 2: Clean Boxless Editorial Body + Sticky Project Dossier */}
      <section className="bg-[#F7FBF9] py-10 text-[#0B1411] transition-colors duration-200 dark:bg-[#090E13] dark:text-[#F3F6F8] sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-12">
          {/* Main Boxless Editorial Column */}
          <div className="min-w-0 lg:col-span-8">
            <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#DDE9E3] pb-3.5 dark:border-white/10 sm:mb-8 sm:pb-4">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#047857] dark:text-[#2EE686]">
                CASE STUDY {"//"} OVERVIEW
              </span>
            </div>

            {project.full_description ? (
              hasRichContent ? (
                <div
                  className="prose-editorial max-w-none"
                  dangerouslySetInnerHTML={{
                    __html: project.full_description,
                  }}
                />
              ) : (
                <p className="whitespace-pre-line text-[15px] leading-[1.85] text-[#3F524B] dark:text-[#A5B2C2] sm:text-base">
                  {project.full_description}
                </p>
              )
            ) : (
              <p className="text-[15px] leading-[1.85] text-[#3F524B] dark:text-[#A5B2C2] sm:text-base">
                {project.short_description}
              </p>
            )}
          </div>

          {/* Sticky Project Dossier Sidebar */}
          <aside className="min-w-0 space-y-5 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            {/* Project Dossier Card */}
            <div className="overflow-hidden rounded-2xl border border-[#CFE0D8] bg-white/95 shadow-card dark:border-white/12 dark:bg-[#0C1319]/92">
              <div className="border-b border-[#DDE9E3] bg-[#EFF6F2] px-5 py-3 dark:border-white/10 dark:bg-white/[0.03]">
                <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#047857] dark:text-[#2EE686]">
                  PROJECT DOSSIER
                </h2>
              </div>

              <div className="divide-y divide-[#E4ECE8] px-5 dark:divide-white/8">
                <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#566C63] dark:text-[#7D8A9C]">
                    Category
                  </span>
                  <span className="text-right font-medium text-[#0B1411] dark:text-[#F3F6F8]">
                    {project.category}
                  </span>
                </div>

                {dateLabel && (
                  <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#566C63] dark:text-[#7D8A9C]">
                      Published
                    </span>
                    <span className="font-mono text-xs font-medium text-[#0B1411] dark:text-[#F3F6F8]">
                      {dateLabel}
                    </span>
                  </div>
                )}

                {galleryImages.length > 0 && (
                  <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#566C63] dark:text-[#7D8A9C]">
                      Screenshots
                    </span>
                    <span className="font-mono text-xs font-medium text-[#0B1411] dark:text-[#F3F6F8]">
                      {galleryImages.length}
                    </span>
                  </div>
                )}
              </div>

              {/* Tech Stack */}
              {project.technologies.length > 0 && (
                <div className="border-t border-[#DDE9E3] p-5 dark:border-white/10">
                  <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#566C63] dark:text-[#7D8A9C]">
                    Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech.id}
                        className="rounded-md border border-[#D5E2DC] bg-[#F4F9F6] px-2.5 py-1 font-mono text-[11px] text-[#0B1411] dark:border-white/12 dark:bg-[#101820] dark:text-[#D5DEE8]"
                      >
                        {tech.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Links */}
              {hasAnyLink && (
                <div className="space-y-2 border-t border-[#DDE9E3] p-5 dark:border-white/10">
                  <p className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#566C63] dark:text-[#7D8A9C]">
                    Project Links
                  </p>

                  {project.live_demo_url && (
                    <a
                      href={project.live_demo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-lg border border-[#D5E2DC] bg-[#F4F9F6] px-3.5 py-2.5 text-xs font-medium text-[#0B1411] transition-colors hover:border-[#059669] hover:text-[#059669] dark:border-white/12 dark:bg-[#101820] dark:text-[#F3F6F8] dark:hover:border-[#2EE686]/50 dark:hover:text-[#2EE686]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}

                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-lg border border-[#D5E2DC] bg-[#F4F9F6] px-3.5 py-2.5 text-xs font-medium text-[#0B1411] transition-colors hover:border-[#059669] hover:text-[#059669] dark:border-white/12 dark:bg-[#101820] dark:text-[#F3F6F8] dark:hover:border-[#2EE686]/50 dark:hover:text-[#2EE686]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <GitHubIcon className="h-3.5 w-3.5" />
                        Source Code
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}

                  {project.external_links?.map((link, idx) => (
                    <a
                      key={idx}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-lg border border-[#D5E2DC] bg-[#F4F9F6] px-3.5 py-2.5 text-xs font-medium text-[#0B1411] transition-colors hover:border-[#059669] hover:text-[#059669] dark:border-white/12 dark:bg-[#101820] dark:text-[#F3F6F8] dark:hover:border-[#2EE686]/50 dark:hover:text-[#2EE686]"
                    >
                      <span className="inline-flex items-center gap-2 truncate">
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{link.label}</span>
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Discuss CTA Card */}
            <div className="rounded-2xl border border-[#059669]/25 bg-[#ECFDF5]/70 p-5 dark:border-[#2EE686]/25 dark:bg-[#0D211B]/55">
              <div className="mb-2 inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#047857] dark:text-[#2EE686]">
                <MessageSquare className="h-3.5 w-3.5" />
                <span>Discuss This Build</span>
              </div>
              <p className="text-[13px] leading-relaxed text-[#3F524B] dark:text-[#A5B2C2]">
                Curious about the architecture, test strategy, or implementation choices behind this project?
              </p>
              <Link
                href="/contact"
                className="group mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#059669] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#047857] dark:bg-[#2EE686] dark:text-[#05120C] dark:hover:bg-[#47F098]"
              >
                <span>Get in Touch</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Section 3: More Case Studies / Bottom Navigation */}
      <section className="hero-grid relative overflow-hidden border-t border-border bg-[#F4F9F6] py-14 text-[#0B1411] transition-colors duration-200 dark:border-white/10 dark:bg-[#070B0F] dark:text-[#F3F6F8] sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-1/4 h-[340px] w-[340px] rounded-full bg-[#10B981]/10 blur-[120px] dark:bg-[#2EE686]/8"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F4F9F6]/60 via-transparent to-[#F4F9F6]/85 dark:from-[#070B0F]/55 dark:via-transparent dark:to-[#070B0F]/85"
        />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          {otherProjects.length > 0 ? (
            <div className="space-y-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="space-y-2">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#047857] dark:text-[#2EE686]">
                    CONTINUE EXPLORING
                  </p>
                  <h2 className="text-2xl font-bold tracking-tight text-[#0B1411] dark:text-white sm:text-3xl">
                    More Case Studies
                  </h2>
                </div>

                <SectionActionLink href="/projects">
                  View All Projects
                </SectionActionLink>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {otherProjects.map((item) => {
                  const visibleTechs = item.technologies.slice(0, 3);
                  const overflowCount =
                    item.technologies.length - visibleTechs.length;

                  return (
                    <article
                      key={item.id}
                      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#CFE0D8] bg-white/95 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#059669]/50 dark:border-white/12 dark:bg-[#0C1319]/92 dark:shadow-lg dark:hover:border-[#2EE686]/45"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#059669] via-[#10B981] to-transparent transition-transform duration-300 ease-out group-hover:scale-x-100 dark:from-[#2EE686] dark:via-[#47F098]"
                      />

                      <div className="flex items-center justify-between gap-2 border-b border-[#DDE9E3] bg-[#EFF6F2] px-4 py-2 dark:border-white/10 dark:bg-white/[0.03]">
                        <span className="truncate font-mono text-[10px] text-[#4A5E56] dark:text-[#8A96A8]">
                          /{item.slug}
                        </span>
                        <span className="shrink-0 rounded-full border border-[#059669]/25 bg-white px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-[#047857] dark:border-[#2EE686]/30 dark:bg-[#0D211B] dark:text-[#2EE686]">
                          {item.category}
                        </span>
                      </div>

                      <Link
                        href={`/projects/${item.slug}`}
                        className="relative block aspect-[16/9] w-full overflow-hidden border-b border-[#DDE9E3] bg-[#EBF3EF] dark:border-white/10 dark:bg-[#0A1118]"
                      >
                        {item.cover_image_url ? (
                          <ShimmerImage
                            src={item.cover_image_url}
                            alt={item.title}
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
                            className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#ECFDF5] via-[#F4F9F6] to-[#E2EEE8] px-6 text-center dark:from-[#0D211B] dark:via-[#0C1319] dark:to-[#081016]">
                            <span className="text-lg font-bold tracking-tight text-[#047857]/75 dark:text-[#2EE686]/75">
                              {item.title}
                            </span>
                          </div>
                        )}
                        <PendingCardOverlay />
                      </Link>

                      <div className="flex flex-1 flex-col p-4 sm:p-5">
                        <Link href={`/projects/${item.slug}`} className="block">
                          <h3 className="line-clamp-1 text-base font-bold tracking-tight text-[#0B1411] transition-colors group-hover:text-[#059669] dark:text-[#F3F6F8] dark:group-hover:text-[#2EE686] sm:text-lg">
                            <span>{item.title}</span>
                            <PendingTitleIndicator />
                          </h3>
                        </Link>

                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#3F524B] dark:text-[#98A4B3] sm:text-[13px]">
                          {item.short_description}
                        </p>

                        {visibleTechs.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {visibleTechs.map((tech) => (
                              <span
                                key={tech.id}
                                className="rounded-md border border-[#D5E2DC] bg-[#F4F9F6] px-2 py-0.5 font-mono text-[10px] text-[#3F524B] dark:border-white/10 dark:bg-[#101820] dark:text-[#98A4B3]"
                              >
                                {tech.name}
                              </span>
                            ))}
                            {overflowCount > 0 && (
                              <span className="rounded-md border border-[#D5E2DC] bg-[#F4F9F6] px-2 py-0.5 font-mono text-[10px] text-[#566C63] dark:border-white/10 dark:bg-[#101820] dark:text-[#7D8A9C]">
                                +{overflowCount}
                              </span>
                            )}
                          </div>
                        )}

                        <div className="mt-auto pt-4">
                          <div className="border-t border-[#E4ECE8] pt-3.5 dark:border-white/8">
                            <Link
                              href={`/projects/${item.slug}`}
                              className="group/link inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#047857] transition-colors hover:text-[#059669] dark:text-[#2EE686] dark:hover:text-[#47F098]"
                            >
                              <span>Read Case Study</span>
                              <PendingArrowRight />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#4A5E56] transition-colors hover:text-[#059669] dark:text-[#8A96A8] dark:hover:text-[#2EE686]"
              >
                <PendingArrowLeft />
                <span>Back to All Projects</span>
              </Link>

              <Link
                href="/contact"
                className="group inline-flex h-10 items-center gap-2 rounded-lg bg-[#059669] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#047857] dark:bg-[#2EE686] dark:text-[#05120C] dark:hover:bg-[#47F098]"
              >
                <span>Get in Touch</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          )}
        </div>
      </section>
    </article>
  );
}
