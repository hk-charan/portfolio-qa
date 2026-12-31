"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, FolderGit2, Search } from "lucide-react";
import { GitHubIcon } from "@/components/public/social-icon";
import { ShimmerImage } from "@/components/public/shimmer-image";
import {
  PendingArrowRight,
  PendingCardOverlay,
  PendingTitleIndicator,
} from "@/components/public/link-pending-feedback";
import type { ProjectWithRelations } from "@/types/database";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/ui/states";
import { cn } from "@/lib/utils/cn";

export function ProjectsBrowser({
  projects,
}: {
  projects: ProjectWithRelations[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [search, setSearch] = useState("");

  const categories = useMemo(() => {
    const set = new Set<string>(["All"]);
    for (const p of projects) {
      if (p.category) set.add(p.category);
    }
    return Array.from(set);
  }, [projects]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects
      .filter((p) => {
        const catMatch =
          selectedCategory === "All" || p.category === selectedCategory;
        if (!catMatch) return false;
        if (!q) return true;
        const techMatch = p.technologies.some((t) =>
          t.name.toLowerCase().includes(q)
        );
        return (
          p.title.toLowerCase().includes(q) ||
          p.short_description.toLowerCase().includes(q) ||
          techMatch
        );
      })
      .sort((a, b) => {
        const aTime = new Date(a.created_at || a.updated_at || 0).getTime();
        const bTime = new Date(b.created_at || b.updated_at || 0).getTime();
        if (bTime !== aTime) return bTime - aTime;
        return (
          new Date(b.updated_at || 0).getTime() -
          new Date(a.updated_at || 0).getTime()
        );
      });
  }, [projects, selectedCategory, search]);

  const hasFilters = selectedCategory !== "All" || search.trim().length > 0;

  return (
    <div className="space-y-8">
      {/* Filter Dock + Search + Count */}
      <div className="flex flex-col gap-4 border-b border-[#D7E3DD] pb-6 dark:border-white/10 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#CFE0D8] bg-white/90 p-1.5 shadow-card dark:border-white/12 dark:bg-[#0C1319]/90 dark:shadow-none"
        >
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "relative cursor-pointer rounded-xl px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors",
                  isActive
                    ? "font-semibold text-white dark:text-[#05120C]"
                    : "text-[#4A5E56] hover:text-[#0B1411] dark:text-[#8A96A8] dark:hover:text-[#F3F6F8]"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="projectsFilterTab"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[#059669] shadow-sm dark:bg-[#2EE686]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-3 py-1 font-mono text-[10px] font-semibold text-[#047857] dark:border-[#2EE686]/30 dark:bg-[#0D211B] dark:text-[#2EE686]">
            {filtered.length} / {projects.length}
          </span>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#566C63] dark:text-[#647181]" />
            <Input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by name or tech..."
              className="border-[#CFE0D8] bg-white pl-9 dark:border-white/12 dark:bg-[#0C1319]"
              aria-label="Search projects"
            />
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={FolderGit2}
          title="No matching projects found"
          description={
            projects.length === 0
              ? "Projects published in the Admin CMS will appear here."
              : "Try clearing your search or selecting another category."
          }
          className="border-[#CFE0D8] bg-white/90 dark:border-white/12 dark:bg-[#0C1319]/90"
          action={
            hasFilters ? (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearch("");
                }}
              >
                Clear filters
              </Button>
            ) : undefined
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, index) => {
            const visibleTechs = project.technologies.slice(0, 5);
            const overflowCount =
              project.technologies.length - visibleTechs.length;

            return (
              <article
                key={project.id}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#CFE0D8] bg-white/95 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#059669]/50 dark:border-white/12 dark:bg-[#0C1319]/92 dark:shadow-lg dark:hover:border-[#2EE686]/45"
              >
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
                  <Link href={`/projects/${project.slug}`} className="block">
                    <h2 className="text-lg font-bold tracking-tight text-[#0B1411] transition-colors group-hover:text-[#059669] dark:text-[#F3F6F8] dark:group-hover:text-[#2EE686] sm:text-xl">
                      <span>{project.title}</span>
                      <PendingTitleIndicator />
                    </h2>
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
            );
          })}
        </div>
      )}
    </div>
  );
}
