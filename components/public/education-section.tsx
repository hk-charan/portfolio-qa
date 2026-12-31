"use client";

import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Award, Building2, Calendar, GraduationCap } from "lucide-react";
import type { Education } from "@/types/database";
import { FadeIn } from "@/components/shared/motion-primitives";
import { EmptyState } from "@/components/ui/states";
import { cn } from "@/lib/utils/cn";

export function EducationSection({ education }: { education: Education[] }) {
  const prefersReducedMotion = useReducedMotion();

  const gridColsClass =
    education.length <= 1
      ? "lg:grid-cols-1 max-w-2xl"
      : education.length === 2
        ? "lg:grid-cols-2"
        : "lg:grid-cols-3";

  return (
    <section
      id="education"
      className="hero-grid relative overflow-hidden border-b border-border bg-[#F7FBF9] py-20 text-[#0B1411] transition-colors duration-200 dark:border-white/10 dark:bg-[#090E13] dark:text-[#F3F6F8] sm:py-24 lg:py-28"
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
          {/* Section Header — Matches About / Skills / Projects / Experience */}
          <div className="mb-12 max-w-xl space-y-4 lg:mb-14">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#047857] shadow-xs dark:border-[#2EE686]/35 dark:bg-[#0D211B]/85 dark:text-[#2EE686] dark:shadow-none">
              <GraduationCap className="h-3.5 w-3.5 shrink-0" />
              <span>05 {"//"} ACADEMIC FOUNDATION</span>
            </div>

            <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0B1411] dark:text-white sm:text-4xl lg:text-[2.6rem]">
              Academic{" "}
              <span className="relative inline-block text-[#059669] dark:text-[#2EE686]">
                <span>Education</span>
                <svg
                  viewBox="0 0 190 12"
                  fill="none"
                  aria-hidden="true"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1.5 left-0 h-3 w-full text-[#059669] dark:text-[#2EE686]"
                >
                  <motion.path
                    d="M2 8.5C52 2.5 138 2.5 188 7.5"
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
              Foundational computer science and engineering milestones.
            </p>
          </div>
        </FadeIn>

        {education.length === 0 ? (
          <FadeIn>
            <EmptyState
              icon={GraduationCap}
              title="No education entries added yet"
              description="Add your degree details in Admin → Education."
              className="border-[#CFE0D8] bg-white/90 dark:border-white/12 dark:bg-[#0C1319]/90"
            />
          </FadeIn>
        ) : (
          <div className="relative">
            {/* Desktop Horizontal Connecting Timeline Track */}
            {education.length > 1 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 top-[18px] hidden h-[2px] overflow-hidden rounded-full bg-[#DCE7E2] dark:bg-white/10 lg:block"
              >
                <motion.div
                  initial={
                    prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }
                  }
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full origin-left bg-gradient-to-r from-[#059669] via-[#10B981] to-[#059669]/35 dark:from-[#2EE686] dark:via-[#47F098] dark:to-[#2EE686]/35"
                />
              </div>
            )}

            {/* Mobile/Tablet Vertical Connecting Timeline Rail */}
            {education.length > 1 && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-5 left-4 top-5 w-[2px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#059669]/55 via-[#059669]/25 to-transparent dark:from-[#2EE686]/55 dark:via-[#2EE686]/25 lg:hidden"
              />
            )}

            <div
              className={cn(
                "grid grid-cols-1 gap-6 lg:gap-7",
                gridColsClass
              )}
            >
              {education.map((edu, idx) => {
                const yearRange = `${edu.start_year} — ${
                  edu.graduation_year ?? "Present"
                }`;

                return (
                  <div
                    key={edu.id}
                    style={
                      {
                        "--mobile-order": education.length - idx,
                      } as CSSProperties
                    }
                    className="h-full [order:var(--mobile-order)] lg:[order:0]"
                  >
                    <FadeIn delay={idx * 0.06} className="h-full">
                    <div className="group relative flex h-full flex-col pl-11 sm:pl-12 lg:pl-0">
                      {/* Mobile/Tablet Vertical Timeline Node */}
                      <span
                        aria-hidden="true"
                        className="absolute left-4 top-5 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border border-[#059669]/40 bg-[#ECFDF5] text-[#059669] shadow-xs transition-colors group-hover:border-[#059669] dark:border-[#2EE686]/45 dark:bg-[#0D241C] dark:text-[#2EE686] dark:group-hover:border-[#2EE686] lg:hidden"
                      >
                        <GraduationCap className="h-3.5 w-3.5" />
                      </span>

                      {/* Desktop Horizontal Milestone Header (Node + Year Pill) */}
                      <div className="mb-5 hidden items-center gap-3 lg:flex">
                        <span
                          aria-hidden="true"
                          className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#059669]/45 bg-[#ECFDF5] text-[#059669] shadow-xs transition-transform duration-200 group-hover:scale-105 group-hover:border-[#059669] dark:border-[#2EE686]/50 dark:bg-[#0D241C] dark:text-[#2EE686] dark:group-hover:border-[#2EE686]"
                        >
                          <GraduationCap className="h-4 w-4" />
                        </span>
                        <span className="relative z-10 inline-flex items-center gap-1.5 rounded-full border border-[#CFE0D8] bg-white px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0B1411] shadow-xs dark:border-white/12 dark:bg-[#0C1319] dark:text-[#D5DEE8]">
                          <Calendar className="h-3 w-3 shrink-0 text-[#059669] dark:text-[#2EE686]" />
                          <span>{yearRange}</span>
                        </span>
                      </div>

                      {/* Education Milestone Card */}
                      <article className="flex h-full flex-col rounded-2xl border border-[#CFE0D8] bg-white/95 p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#059669]/50 dark:border-white/12 dark:bg-[#0C1319]/92 dark:shadow-lg dark:hover:border-[#2EE686]/45 sm:p-6">
                        {/* Mobile Year Pill + Optional Grade Badge */}
                        <div className="mb-3.5 flex flex-wrap items-center gap-2 lg:mb-4">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D5E2DC] bg-[#F4F9F6] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#3F524B] dark:border-white/12 dark:bg-[#101820] dark:text-[#C5CFD9] lg:hidden">
                            <Calendar className="h-3 w-3 shrink-0 text-[#059669] dark:text-[#2EE686]" />
                            <span>{yearRange}</span>
                          </span>

                          {edu.grade && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#047857] dark:border-[#2EE686]/30 dark:bg-[#0D211B] dark:text-[#2EE686]">
                              <Award className="h-3 w-3 shrink-0" />
                              <span>{edu.grade}</span>
                            </span>
                          )}
                        </div>

                        {/* Degree, Specialization & Institution */}
                        <div className="space-y-1.5">
                          <h3 className="text-lg font-bold leading-snug tracking-tight text-[#0B1411] dark:text-white sm:text-xl">
                            {edu.degree}
                          </h3>

                          {edu.specialization && (
                            <p className="text-sm font-medium text-[#059669] dark:text-[#2EE686]">
                              {edu.specialization}
                            </p>
                          )}

                          <p className="flex items-start gap-2 pt-1 text-sm text-[#4A5E56] dark:text-[#98A4B3]">
                            <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]/80 dark:text-[#2EE686]/80" />
                            <span>{edu.institution}</span>
                          </p>
                        </div>

                        {/* Optional Description anchored cleanly below divider */}
                        {edu.description && (
                          <div className="mt-auto pt-4">
                            <p className="border-t border-[#E4EEE9] pt-3.5 text-sm leading-relaxed text-[#3F524B] dark:border-white/10 dark:text-[#98A4B3]">
                              {edu.description}
                            </p>
                          </div>
                        )}
                      </article>
                    </div>
                  </FadeIn>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
