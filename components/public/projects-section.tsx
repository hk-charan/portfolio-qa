"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { GitHubIcon } from "@/components/public/social-icon";
import { ShimmerImage } from "@/components/public/shimmer-image";
import {
  PendingArrowRight,
  PendingCardOverlay,
  PendingTitleIndicator,
} from "@/components/public/link-pending-feedback";
import { SectionActionLink } from "@/components/public/section-action-link";
import type { ProjectWithRelations } from "@/types/database";
import { FadeIn } from "@/components/shared/motion-primitives";
import { EmptyState } from "@/components/ui/states";

export function ProjectsSection({
  projects,
}: {
  projects: ProjectWithRelations[];
}) {
  return (
    <section
      id="projects"
      className="hero-grid relative overflow-hidden border-b border-border bg-[#F7FBF9] py-20 text-[#0B1411] transition-colors duration-200 dark:border-white/10 dark:bg-[#090E13] dark:text-[#F3F6F8] sm:py-24 lg:py-28"
    >
      {/* Subtle Ambient Emerald Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-1/4 h-[400px] w-[400px] rounded-full bg-[#10B981]/10 blur-[120px] dark:bg-[#2EE686]/8"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F7FBF9]/70 via-transparent to-[#F7FBF9]/90 dark:from-[#090E13]/65 dark:via-transparent dark:to-[#090E13]/90"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <FadeIn>
          {/* Section Header */}
          <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mb-14">
            <div className="max-w-xl space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#047857] shadow-xs dark:border-[#2EE686]/35 dark:bg-[#0D211B]/85 dark:text-[#2EE686] dark:shadow-none">
                <FolderGit2 className="h-3 w-3 shrink-0" />
                <span>03 {"//"} SELECTED WORK</span>
              </div>

              <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0B1411] dark:text-white sm:text-4xl lg:text-[2.6rem]">
                Featured{" "}
                <span className="relative inline-block text-[#059669] dark:text-[#2EE686]">
                  <span>Projects</span>
                  <svg
                    viewBox="0 0 180 12"
                    fill="none"
                    aria-hidden="true"
                    preserveAspectRatio="none"
                    className="absolute -bottom-1.5 left-0 h-3 w-full text-[#059669] dark:text-[#2EE686]"
                  >
                    <motion.path
                      d="M2 8.5C48 2.5 130 2.5 178 7.5"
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

              <p className="text-[15px] leading-[1.7] text-[#3F524B] dark:text-[#98A4B3]">
                Automation frameworks, testing utilities, and full-stack applications built for reliability.
              </p>
            </div>

            <SectionActionLink href="/projects">
              Explore All Projects
            </SectionActionLink>
          </div>
        </FadeIn>

        {projects.length === 0 ? (
          <FadeIn>
            <EmptyState
              icon={FolderGit2}
              title="No published projects yet"
              description="Projects added and published in the Admin CMS will appear here."
              className="border-[#CFE0D8] bg-white/90 dark:border-white/12 dark:bg-[#0C1319]/90"
            />
          </FadeIn>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => {
              const visibleTechs = project.technologies.slice(0, 5);
              const overflowCount =
                project.technologies.length - visibleTechs.length;

              return (
                <FadeIn key={project.id}>
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#CFE0D8] bg-white/95 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#059669]/50 dark:border-white/12 dark:bg-[#0C1319]/92 dark:shadow-lg dark:hover:border-[#2EE686]/45">
                    {/* Hover Emerald Top Beam */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#059669] via-[#10B981] to-transparent transition-transform duration-300 ease-out group-hover:scale-x-100 dark:from-[#2EE686] dark:via-[#47F098]"
                    />

                    {/* Mini Chrome Bar */}
                    <div className="flex items-center justify-between gap-2 border-b border-[#DDE9E3] bg-[#EFF6F2] px-4 py-2 dark:border-white/10 dark:bg-white/[0.03]">
                      <span className="truncate font-mono text-[10px] text-[#4A5E56] dark:text-[#8A96A8]">
                        /{project.slug}
                      </span>
                      <span className="shrink-0 rounded-full border border-[#059669]/25 bg-white px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-[#047857] dark:border-[#2EE686]/30 dark:bg-[#0D211B] dark:text-[#2EE686]">
                        {project.category}
                      </span>
                    </div>

                    {/* Screenshot */}
                    <Link
                      href={`/projects/${project.slug}`}
                      className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[#DDE9E3] bg-[#EBF3EF] dark:border-white/10 dark:bg-[#0A1118]"
                    >
                      {project.cover_image_url ? (
                        <ShimmerImage
                          src={project.cover_image_url}
                          alt={project.title}
                          loading={index < 3 ? "eager" : undefined}
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 440px"
                          className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#ECFDF5] via-[#F4F9F6] to-[#E2EEE8] px-6 text-center dark:from-[#0D211B] dark:via-[#0C1319] dark:to-[#081016]">
                          <span className="text-xl font-bold tracking-tight text-[#047857]/75 dark:text-[#2EE686]/75">
                            {project.title}
                          </span>
                        </div>
                      )}
                      <PendingCardOverlay />
                    </Link>

                    {/* Card Body */}
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="block"
                      >
                        <h3 className="text-lg font-bold tracking-tight text-[#0B1411] transition-colors group-hover:text-[#059669] dark:text-[#F3F6F8] dark:group-hover:text-[#2EE686] sm:text-xl">
                          <span>{project.title}</span>
                          <PendingTitleIndicator />
                        </h3>
                      </Link>

                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#3F524B] dark:text-[#98A4B3]">
                        {project.short_description}
                      </p>

                      {visibleTechs.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {visibleTechs.map((tech) => (
                            <span
                              key={tech.id}
                              className="rounded-md border border-[#D5E2DC] bg-[#F4F9F6] px-2 py-0.5 font-mono text-[10px] text-[#3F524B] dark:border-white/12 dark:bg-[#101820] dark:text-[#C5CFD9]"
                            >
                              {tech.name}
                            </span>
                          ))}
                          {overflowCount > 0 && (
                            <span className="rounded-md border border-[#CFE0D8] bg-[#ECFDF5] px-2 py-0.5 font-mono text-[10px] font-medium text-[#047857] dark:border-[#2EE686]/30 dark:bg-[#0D211B] dark:text-[#2EE686]">
                              +{overflowCount}
                            </span>
                          )}
                        </div>
                      )}

                      <div className="mt-auto pt-5">
                        <div className="flex items-center justify-between gap-3 border-t border-[#E4EEE9] pt-4 dark:border-white/10">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="group/link inline-flex items-center gap-1.5 text-xs font-semibold text-[#047857] hover:underline underline-offset-4 dark:text-[#2EE686]"
                          >
                            <span>Case study</span>
                            <PendingArrowRight />
                          </Link>

                          <div className="flex items-center gap-2.5">
                            {project.github_url && (
                              <a
                                href={project.github_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.title} GitHub`}
                                className="text-[#566C63] transition-colors hover:text-[#059669] dark:text-[#8A96A8] dark:hover:text-[#2EE686]"
                              >
                                <GitHubIcon className="h-4 w-4" />
                              </a>
                            )}
                            {project.live_demo_url && (
                              <a
                                href={project.live_demo_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.title} Live Demo`}
                                className="text-[#566C63] transition-colors hover:text-[#059669] dark:text-[#8A96A8] dark:hover:text-[#2EE686]"
                              >
                                <ArrowUpRight className="h-4 w-4" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
