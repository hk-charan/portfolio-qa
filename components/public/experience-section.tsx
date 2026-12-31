"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  ChevronDown,
  MapPin,
  Sparkles,
} from "lucide-react";
import type { Experience } from "@/types/database";
import { formatDate } from "@/lib/utils/format";
import { FadeIn } from "@/components/shared/motion-primitives";
import { EmptyState } from "@/components/ui/states";
import { SectionActionLink } from "@/components/public/section-action-link";
import { cn } from "@/lib/utils/cn";

export function ExperienceSection({
  experiences,
  skillIconMap,
  showViewAll = true,
}: {
  experiences: Experience[];
  skillIconMap?: Record<string, string>;
  showViewAll?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) =>
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <section
      id="experience"
      className="hero-grid relative overflow-hidden border-b border-border bg-[#F4F9F6] py-20 text-[#0B1411] transition-colors duration-200 [overflow-anchor:none] dark:border-white/10 dark:bg-[#070B0F] dark:text-[#F3F6F8] sm:py-24 lg:py-28"
    >
      {/* Subtle Ambient Emerald Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-1/4 h-[380px] w-[380px] rounded-full bg-[#10B981]/10 blur-[120px] dark:bg-[#2EE686]/8"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F4F9F6]/65 via-transparent to-[#F4F9F6]/85 dark:from-[#070B0F]/60 dark:via-transparent dark:to-[#070B0F]/85"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <FadeIn>
          {/* Section Header — Matches About / Skills / Projects */}
          <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mb-14">
            <div className="max-w-xl space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#047857] shadow-xs dark:border-[#2EE686]/35 dark:bg-[#0D211B]/85 dark:text-[#2EE686] dark:shadow-none">
                <Briefcase className="h-3 w-3 shrink-0" />
                <span>04 {"//"} CAREER HISTORY</span>
              </div>

              <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0B1411] dark:text-white sm:text-4xl lg:text-[2.6rem]">
                Employment{" "}
                <span className="relative inline-block text-[#059669] dark:text-[#2EE686]">
                  <span>History</span>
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
                      initial={
                        prefersReducedMotion
                          ? { pathLength: 1 }
                          : { pathLength: 0 }
                      }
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
                Hands-on engineering roles focused on test automation, software quality, and full-stack delivery.
              </p>
            </div>

            {showViewAll && (
              <SectionActionLink href="/experience">
                Full Career Timeline
              </SectionActionLink>
            )}
          </div>
        </FadeIn>

        {experiences.length === 0 ? (
          <FadeIn>
            <EmptyState
              icon={Briefcase}
              title="No experience entries added yet"
              description="Add your work history in Admin → Experience."
              className="border-[#CFE0D8] bg-white/90 dark:border-white/12 dark:bg-[#0C1319]/90"
            />
          </FadeIn>
        ) : (
          <div className="space-y-5">
            {experiences.map((exp, idx) => {
              const dateRange = `${formatDate(exp.start_date)} — ${
                exp.is_current
                  ? "Present"
                  : exp.end_date
                    ? formatDate(exp.end_date)
                    : ""
              }`;
              const isExpanded = Boolean(expandedIds[exp.id]);
              const hasResponsibilities = Boolean(
                exp.responsibilities && exp.responsibilities.length > 0
              );
              const hasAchievements = Boolean(
                exp.achievements && exp.achievements.length > 0
              );
              const allTechs = exp.technologies ?? [];
              const visibleTechs = isExpanded ? allTechs : allTechs.slice(0, 5);
              const hiddenTechCount = allTechs.length - visibleTechs.length;

              const hasDesktopExpandable = Boolean(
                hasResponsibilities ||
                  hasAchievements ||
                  (exp.description && exp.description.length > 140) ||
                  allTechs.length > 5
              );
              const hasMobileExpandable = Boolean(
                hasDesktopExpandable || exp.description || allTechs.length > 0
              );

              return (
                <FadeIn key={exp.id} delay={idx * 0.04}>
                  <article
                    className={cn(
                      "rounded-2xl border px-5 py-6 transition-colors sm:px-7 sm:py-7",
                      exp.is_current
                        ? "border-[#059669]/35 bg-white/95 shadow-card dark:border-[#2EE686]/35 dark:bg-[#0C1319]/92 dark:shadow-lg"
                        : "border-[#CFE0D8] bg-white/90 shadow-card hover:border-[#059669]/45 dark:border-white/12 dark:bg-[#0C1319]/85 dark:hover:border-[#2EE686]/35"
                    )}
                  >
                    <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
                      {/* Left: Date Pill + Company Identity Block */}
                      <div className="space-y-4 lg:col-span-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D5E2DC] bg-[#F4F9F6] px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#3F524B] dark:border-white/12 dark:bg-[#101820] dark:text-[#C5CFD9]">
                            <Calendar className="h-3 w-3 shrink-0 text-[#059669] dark:text-[#2EE686]" />
                            <span>{dateRange}</span>
                          </span>

                          {exp.is_current && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#059669]/35 bg-[#ECFDF5] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#047857] dark:border-[#2EE686]/45 dark:bg-[#0D241C] dark:text-[#2EE686]">
                              <span className="relative flex h-2 w-2">
                                {!prefersReducedMotion && (
                                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#059669] opacity-75 dark:bg-[#2EE686]" />
                                )}
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#059669] dark:bg-[#2EE686]" />
                              </span>
                              Current
                            </span>
                          )}
                        </div>

                        <div className="flex items-start gap-3.5">
                          {exp.company_logo_url && (
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#CFE0D8] bg-white p-1.5 shadow-card dark:border-white/15 dark:bg-[#F7FAF8]">
                              <Image
                                src={exp.company_logo_url}
                                alt=""
                                aria-hidden="true"
                                width={48}
                                height={48}
                                className="h-full w-full object-contain"
                              />
                            </div>
                          )}

                          <div className="min-w-0 space-y-1.5">
                            <h3 className="text-lg font-bold leading-snug tracking-tight text-[#0B1411] dark:text-white">
                              {exp.company}
                            </h3>

                            {(exp.employment_type || exp.location) && (
                              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-xs text-[#566C63] dark:text-[#8A96A8]">
                                {exp.employment_type && (
                                  <span className="rounded-md border border-[#D5E2DC] bg-[#F4F9F6] px-2 py-0.5 text-[11px] font-medium text-[#3F524B] dark:border-white/12 dark:bg-[#101820] dark:text-[#C5CFD9]">
                                    {exp.employment_type}
                                  </span>
                                )}
                                {exp.location && (
                                  <span className="inline-flex items-center gap-1">
                                    <MapPin className="h-3 w-3 shrink-0 text-[#059669] dark:text-[#2EE686]" />
                                    <span>{exp.location}</span>
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Right: Essential Summary + Expandable Details */}
                      <div className="space-y-4 lg:col-span-8">
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <h4 className="text-xl font-bold tracking-tight text-[#0B1411] dark:text-white sm:text-2xl">
                              {exp.job_title}
                            </h4>

                            {hasMobileExpandable && (
                              <button
                                type="button"
                                onClick={() => toggleExpand(exp.id)}
                                aria-expanded={isExpanded}
                                aria-controls={`exp-details-${exp.id}`}
                                className={cn(
                                  "inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[#C6D6CE] bg-[#F4F9F6] px-3 py-1.5 font-mono text-[11px] font-medium text-[#0B1411] transition-colors hover:border-[#059669] hover:text-[#059669] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]/40 dark:border-white/15 dark:bg-[#101820] dark:text-[#F3F6F8] dark:hover:border-[#2EE686]/55 dark:hover:text-[#2EE686]",
                                  !hasDesktopExpandable && "lg:hidden"
                                )}
                              >
                                <span>
                                  {isExpanded ? "Hide details" : "View details"}
                                </span>
                                <ChevronDown
                                  className={cn(
                                    "h-3.5 w-3.5 transition-transform duration-200",
                                    isExpanded && "rotate-180"
                                  )}
                                />
                              </button>
                            )}
                          </div>

                          {/* Desktop-only Summary Description (moved inside View details on mobile) */}
                          {exp.description && (
                            <p
                              className={cn(
                                "hidden text-sm leading-[1.7] text-[#3F524B] dark:text-[#98A4B3] sm:text-[15px] lg:block",
                                !isExpanded && "line-clamp-2"
                              )}
                            >
                              {exp.description}
                            </p>
                          )}

                          {/* Desktop-only Tech Stack Preview (moved inside View details on mobile) */}
                          {visibleTechs.length > 0 && (
                            <div className="hidden flex-wrap items-center gap-1.5 lg:flex">
                              {visibleTechs.map((tech, i) => {
                                const iconUrl =
                                  skillIconMap?.[tech.trim().toLowerCase()];
                                return (
                                  <span
                                    key={`${tech}-${i}`}
                                    className="inline-flex items-center gap-1.5 rounded-md border border-[#D5E2DC] bg-[#F4F9F6] px-2.5 py-1 font-mono text-[11px] text-[#3F524B] dark:border-white/12 dark:bg-[#101820] dark:text-[#C5CFD9]"
                                  >
                                    {iconUrl && (
                                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded bg-white p-0.5 ring-1 ring-border/70 dark:bg-white/95">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                          src={iconUrl}
                                          alt=""
                                          aria-hidden="true"
                                          className="h-3 w-3 object-contain"
                                        />
                                      </span>
                                    )}
                                    <span>{tech}</span>
                                  </span>
                                );
                              })}
                              {hiddenTechCount > 0 && (
                                <button
                                  type="button"
                                  onClick={() => toggleExpand(exp.id)}
                                  className="cursor-pointer rounded-md border border-[#CFE0D8] bg-[#ECFDF5] px-2 py-1 font-mono text-[10px] font-semibold text-[#047857] transition-colors hover:border-[#059669]/50 dark:border-[#2EE686]/30 dark:bg-[#0D211B] dark:text-[#2EE686]"
                                >
                                  +{hiddenTechCount} more
                                </button>
                              )}
                            </div>
                          )}

                          {/* Expandable Details Drawer (CSS Grid transition — no JS layout thrashing) */}
                          {hasMobileExpandable && (
                            <div
                              id={`exp-details-${exp.id}`}
                              aria-hidden={!isExpanded}
                              className={cn(
                                "grid transition-[grid-template-rows,opacity] duration-200 ease-out",
                                isExpanded
                                  ? "grid-rows-[1fr] opacity-100"
                                  : "pointer-events-none grid-rows-[0fr] opacity-0"
                              )}
                            >
                              <div className="min-h-0 overflow-hidden">
                                <div className="space-y-4 border-t border-[#E4EEE9] pt-4 dark:border-white/10">
                                  {/* Mobile-only Description & Skills inside View details */}
                                  {exp.description && (
                                    <p className="text-sm leading-[1.7] text-[#3F524B] dark:text-[#98A4B3] lg:hidden">
                                      {exp.description}
                                    </p>
                                  )}

                                  {allTechs.length > 0 && (
                                    <div className="flex flex-wrap items-center gap-1.5 lg:hidden">
                                      {allTechs.map((tech, i) => {
                                        const iconUrl =
                                          skillIconMap?.[
                                            tech.trim().toLowerCase()
                                          ];
                                        return (
                                          <span
                                            key={`${tech}-mob-${i}`}
                                            className="inline-flex items-center gap-1.5 rounded-md border border-[#D5E2DC] bg-[#F4F9F6] px-2.5 py-1 font-mono text-[11px] text-[#3F524B] dark:border-white/12 dark:bg-[#101820] dark:text-[#C5CFD9]"
                                          >
                                            {iconUrl && (
                                              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded bg-white p-0.5 ring-1 ring-border/70 dark:bg-white/95">
                                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                                <img
                                                  src={iconUrl}
                                                  alt=""
                                                  aria-hidden="true"
                                                  className="h-3 w-3 object-contain"
                                                />
                                              </span>
                                            )}
                                            <span>{tech}</span>
                                          </span>
                                        );
                                      })}
                                    </div>
                                  )}
                                  {hasResponsibilities && (
                                    <div className="space-y-2.5">
                                      {hasAchievements && (
                                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#566C63] dark:text-[#7D8A9C]">
                                          Responsibilities
                                        </p>
                                      )}
                                      <ul className="space-y-2 text-sm leading-relaxed text-[#3F524B] dark:text-[#A5B2C2]">
                                        {exp.responsibilities.map((item, i) => (
                                          <li
                                            key={i}
                                            className="flex items-start gap-3"
                                          >
                                            <span
                                              aria-hidden="true"
                                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#059669] dark:bg-[#2EE686]"
                                            />
                                            <span>{item}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}

                                  {hasAchievements && (
                                    <div className="space-y-2.5 rounded-xl border border-[#059669]/22 bg-[#ECFDF5]/65 px-4 py-3.5 dark:border-[#2EE686]/22 dark:bg-[#0D211B]/50 sm:px-5">
                                      <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#047857] dark:text-[#2EE686]">
                                        <Sparkles className="h-3 w-3 shrink-0" />
                                        <span>Key Highlights</span>
                                      </p>
                                      <ul className="space-y-2 text-sm leading-relaxed text-[#0B1411] dark:text-[#E5EDF4]">
                                        {exp.achievements.map((ach, i) => (
                                          <li
                                            key={i}
                                            className="flex items-start gap-2.5"
                                          >
                                            <span
                                              aria-hidden="true"
                                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#059669] dark:bg-[#2EE686]"
                                            />
                                            <span>{ach}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          )}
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
