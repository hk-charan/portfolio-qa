"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Layers, Terminal } from "lucide-react";
import type { SkillCategoryWithSkills } from "@/types/database";
import { FadeIn } from "@/components/shared/motion-primitives";
import { cn } from "@/lib/utils/cn";

export function SkillsSection({
  categories,
  variant = "compact",
}: {
  categories: SkillCategoryWithSkills[];
  variant?: "compact" | "detailed";
}) {
  const [activeSlug, setActiveSlug] = useState<string>("all");
  const [hoveredNote, setHoveredNote] = useState<string | null>(null);

  if (!categories || categories.length === 0) return null;

  const totalSkills = categories.reduce(
    (sum, cat) => sum + cat.skills.length,
    0
  );

  const visibleCategories =
    activeSlug === "all"
      ? categories
      : categories.filter((c) => c.slug === activeSlug);

  if (variant === "compact") {
    const filteredSkills = visibleCategories.flatMap((c) =>
      c.skills.map((skill) => ({ ...skill, categoryName: c.name }))
    );
    const allSkillsFlat = categories.flatMap((c) => c.skills);
    const marqueeSkills =
      allSkillsFlat.length >= 4 ? [...allSkillsFlat, ...allSkillsFlat] : [];

    return (
      <section
        id="skills"
        className="hero-grid relative overflow-hidden border-b border-border bg-[#F4F9F6] py-16 text-[#0B1411] transition-colors duration-200 dark:border-white/10 dark:bg-[#070B0F] dark:text-[#F3F6F8] sm:py-20"
      >
        {/* Subtle Ambient Emerald Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-28 top-1/3 h-[380px] w-[380px] rounded-full bg-[#10B981]/10 blur-[120px] dark:bg-[#2EE686]/8"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F4F9F6]/65 via-transparent to-[#F4F9F6]/85 dark:from-[#070B0F]/60 dark:via-transparent dark:to-[#070B0F]/85"
        />

        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <FadeIn>
            {/* Header + Segmented Category Filter Dock */}
            <div className="mb-10 flex flex-col gap-8 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-xl space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#047857] shadow-xs dark:border-[#2EE686]/35 dark:bg-[#0D211B]/85 dark:text-[#2EE686] dark:shadow-none">
                  <Layers className="h-3 w-3 shrink-0" />
                  <span>02 {"//"} Technical Skills</span>
                </div>

                <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0B1411] dark:text-white sm:text-4xl lg:text-[2.6rem]">
                  Tools &amp;{" "}
                  <span className="relative inline-block text-[#059669] dark:text-[#2EE686]">
                    <span>Technologies</span>
                    <svg
                      viewBox="0 0 220 12"
                      fill="none"
                      aria-hidden="true"
                      preserveAspectRatio="none"
                      className="absolute -bottom-1.5 left-0 h-3 w-full text-[#059669] dark:text-[#2EE686]"
                    >
                      <motion.path
                        d="M2 8.5C58 2.5 152 2.5 218 7.5"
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

                <div className="flex flex-wrap items-center gap-3">
                  <p className="text-[15px] leading-[1.7] text-[#3F524B] dark:text-[#98A4B3]">
                    Filter my stack across QA automation, testing, and full-stack development.
                  </p>
                  <span className="rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#047857] dark:border-[#2EE686]/30 dark:bg-[#0D211B] dark:text-[#2EE686]">
                    {filteredSkills.length} / {totalSkills} skills
                  </span>
                </div>
              </div>

              <div
                role="tablist"
                aria-label="Filter skills by category"
                className="flex flex-wrap gap-1.5 rounded-2xl border border-[#CFE0D8] bg-white/90 p-1.5 shadow-card dark:border-white/12 dark:bg-[#0C1319]/90 dark:shadow-none"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeSlug === "all"}
                  onClick={() => setActiveSlug("all")}
                  className={cn(
                    "relative inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors",
                    activeSlug === "all"
                      ? "font-semibold text-white dark:text-[#05120C]"
                      : "text-[#4A5E56] hover:text-[#0B1411] dark:text-[#8A96A8] dark:hover:text-[#F3F6F8]"
                  )}
                >
                  {activeSlug === "all" && (
                    <motion.span
                      layoutId="skillsCompactTab"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-xl bg-[#059669] shadow-sm dark:bg-[#2EE686]"
                    />
                  )}
                  <span className="relative z-10">All</span>
                  <span
                    className={cn(
                      "relative z-10 rounded-full px-1.5 py-0.5 text-[9px] tabular-nums",
                      activeSlug === "all"
                        ? "bg-white/20 text-white dark:bg-[#05120C]/20 dark:text-[#05120C]"
                        : "bg-[#EFF6F2] text-[#566C63] dark:bg-white/8 dark:text-[#647181]"
                    )}
                  >
                    {totalSkills}
                  </span>
                </button>

                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={activeSlug === cat.slug}
                    onClick={() => setActiveSlug(cat.slug)}
                    className={cn(
                      "relative inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors",
                      activeSlug === cat.slug
                        ? "font-semibold text-white dark:text-[#05120C]"
                        : "text-[#4A5E56] hover:text-[#0B1411] dark:text-[#8A96A8] dark:hover:text-[#F3F6F8]"
                    )}
                  >
                    {activeSlug === cat.slug && (
                      <motion.span
                        layoutId="skillsCompactTab"
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-xl bg-[#059669] shadow-sm dark:bg-[#2EE686]"
                      />
                    )}
                    <span className="relative z-10">{cat.name}</span>
                    <span
                      className={cn(
                        "relative z-10 rounded-full px-1.5 py-0.5 text-[9px] tabular-nums",
                        activeSlug === cat.slug
                          ? "bg-white/20 text-white dark:bg-[#05120C]/20 dark:text-[#05120C]"
                          : "bg-[#EFF6F2] text-[#566C63] dark:bg-white/8 dark:text-[#647181]"
                      )}
                    >
                      {cat.skills.length}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Compact Animated Skill Chips */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlug}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap gap-2.5 sm:gap-3"
            >
              {filteredSkills.map((skill, idx) => (
                <motion.div
                  key={skill.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.24,
                    delay: Math.min(idx * 0.02, 0.28),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl border border-[#D5E2DC] bg-white/95 px-3.5 py-2 shadow-2xs transition-colors duration-200 hover:border-[#059669]/60 hover:bg-[#F8FCFA] dark:border-white/12 dark:bg-[#0C1319]/92 dark:shadow-none dark:hover:border-[#2EE686]/55 dark:hover:bg-[#0F1B1D]"
                >
                  {/* Diagonal Emerald Light-Sweep Sheen */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#059669]/15 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-[320%] dark:via-[#2EE686]/18"
                  />

                  {/* Left Emerald Accent Bar */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-1.5 left-0 top-1.5 w-[2.5px] origin-center scale-y-0 rounded-r-full bg-[#059669] transition-transform duration-200 group-hover:scale-y-100 dark:bg-[#2EE686]"
                  />

                  {/* Compact Icon Frame */}
                  {skill.icon_url ? (
                    <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white p-1.5 ring-1 ring-[#D7E3DD] dark:bg-white/95 dark:ring-white/15">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={skill.icon_url}
                        alt=""
                        className="h-4 w-4 object-contain"
                      />
                    </span>
                  ) : (
                    <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#059669]/25 bg-[#ECFDF5] font-mono text-[10px] font-bold uppercase text-[#047857] dark:border-[#2EE686]/35 dark:bg-[#0D211B] dark:text-[#2EE686]">
                      {skill.name.slice(0, 2)}
                    </span>
                  )}

                  {/* Skill Name + Optional Proficiency */}
                  <span className="relative z-10 text-[13px] font-medium text-[#0B1411] transition-transform duration-200 group-hover:translate-x-0.5 dark:text-[#F3F6F8]">
                    {skill.name}
                  </span>

                  {skill.proficiency_label && (
                    <span className="relative z-10 border-l border-[#C6D6CE] pl-2 font-mono text-[10px] uppercase tracking-wider text-[#047857] dark:border-white/15 dark:text-[#2EE686]">
                      {skill.proficiency_label}
                    </span>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Subtle Animated Infinite Stack Marquee Ribbon */}
          {marqueeSkills.length > 0 && (
            <div
              aria-hidden="true"
              className="relative mt-10 overflow-hidden rounded-xl border border-[#CFE0D8]/80 bg-white/70 py-3 dark:border-white/10 dark:bg-[#0B1218]/80"
            >
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#F4F9F6] to-transparent dark:from-[#070B0F]" />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#F4F9F6] to-transparent dark:from-[#070B0F]" />

              <motion.div
                className="flex w-max items-center gap-6 whitespace-nowrap"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
              >
                {marqueeSkills.map((skill, idx) => (
                  <span
                    key={`${skill.id}-${idx}`}
                    className="inline-flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.14em] text-[#4A5E56] dark:text-[#7D8C9E]"
                  >
                    <span>{skill.name}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#059669]/60 dark:bg-[#2EE686]/60" />
                  </span>
                ))}
              </motion.div>
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section
      id="skills"
      className="hero-grid relative overflow-hidden border-b border-border bg-[#F4F9F6] py-16 text-[#0B1411] transition-colors duration-200 dark:border-white/10 dark:bg-[#070B0F] dark:text-[#F3F6F8] sm:py-20 lg:py-24"
    >
      {/* Subtle Ambient Emerald Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-1/3 h-[380px] w-[380px] rounded-full bg-[#10B981]/10 blur-[120px] dark:bg-[#2EE686]/8"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F4F9F6]/65 via-transparent to-[#F4F9F6]/85 dark:from-[#070B0F]/60 dark:via-transparent dark:to-[#070B0F]/85"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <FadeIn>
          {/* Section Header + Segmented Category Filter */}
          <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#047857] shadow-xs dark:border-[#2EE686]/35 dark:bg-[#0D211B]/85 dark:text-[#2EE686] dark:shadow-none">
                <Layers className="h-3 w-3 shrink-0" />
                <span>02 {"//"} Technical Skills</span>
              </div>

              <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0B1411] dark:text-white sm:text-4xl lg:text-[2.6rem]">
                Tools &amp;{" "}
                <span className="relative inline-block text-[#059669] dark:text-[#2EE686]">
                  <span>Technologies</span>
                  <svg
                    viewBox="0 0 220 12"
                    fill="none"
                    aria-hidden="true"
                    preserveAspectRatio="none"
                    className="absolute -bottom-1.5 left-0 h-3 w-full text-[#059669] dark:text-[#2EE686]"
                  >
                    <motion.path
                      d="M2 8.5C58 2.5 152 2.5 218 7.5"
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

              <p className="text-[15px] leading-[1.7] text-[#3F524B] dark:text-[#98A4B3] sm:text-base">
                Categorized engineering stack across test automation, API
                verification, and full-stack web development.
              </p>

              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#566C63] dark:text-[#647181]">
                {categories.length}{" "}
                {categories.length === 1 ? "Category" : "Categories"} ·{" "}
                {totalSkills} {totalSkills === 1 ? "Technology" : "Technologies"}
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter skills by category"
              className="flex flex-wrap gap-1.5 rounded-xl border border-[#CFE0D8] bg-white/90 p-1.5 shadow-card dark:border-white/12 dark:bg-[#0C1319]/90 dark:shadow-none"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeSlug === "all"}
                onClick={() => setActiveSlug("all")}
                className={cn(
                  "relative cursor-pointer rounded-lg px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors",
                  activeSlug === "all"
                    ? "font-semibold text-white dark:text-[#05120C]"
                    : "text-[#4A5E56] hover:text-[#0B1411] dark:text-[#8A96A8] dark:hover:text-[#F3F6F8]"
                )}
              >
                {activeSlug === "all" && (
                  <motion.span
                    layoutId="skillsActiveTab"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#059669] shadow-sm dark:bg-[#2EE686]"
                  />
                )}
                <span className="relative z-10">All</span>
              </button>

              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeSlug === cat.slug}
                  onClick={() => setActiveSlug(cat.slug)}
                  className={cn(
                    "relative cursor-pointer rounded-lg px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors",
                    activeSlug === cat.slug
                      ? "font-semibold text-white dark:text-[#05120C]"
                      : "text-[#4A5E56] hover:text-[#0B1411] dark:text-[#8A96A8] dark:hover:text-[#F3F6F8]"
                  )}
                >
                  {activeSlug === cat.slug && (
                    <motion.span
                      layoutId="skillsActiveTab"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-lg bg-[#059669] shadow-sm dark:bg-[#2EE686]"
                    />
                  )}
                  <span className="relative z-10">{cat.name}</span>
                </button>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* HUD Category Matrix Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlug}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "grid gap-6",
              activeSlug === "all"
                ? "grid-cols-1 lg:grid-cols-2"
                : "grid-cols-1"
            )}
          >
            {visibleCategories.map((category, idx) => (
              <div
                key={category.id}
                className="relative flex flex-col overflow-hidden rounded-2xl border border-[#CFE0D8] bg-white/95 shadow-card transition-colors hover:border-[#059669]/40 dark:border-white/12 dark:bg-[#0C1319]/92 dark:shadow-lg dark:hover:border-[#2EE686]/35"
              >
                {/* Card Header */}
                <div className="flex items-start justify-between gap-4 border-b border-[#DDE9E3] bg-[#EFF6F2] px-5 py-4 dark:border-white/10 dark:bg-white/[0.03] sm:px-6">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#059669]/25 bg-[#ECFDF5] font-mono text-xs font-semibold text-[#047857] dark:border-[#2EE686]/35 dark:bg-[#0D211B] dark:text-[#2EE686]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 space-y-1">
                      <h3 className="text-base font-semibold tracking-tight text-[#0B1411] dark:text-[#F3F6F8] sm:text-lg">
                        {category.name}
                      </h3>
                      {category.description && (
                        <p className="text-xs leading-relaxed text-[#4A5E56] dark:text-[#8A96A8]">
                          {category.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <span className="shrink-0 rounded-full border border-[#059669]/25 bg-white px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#047857] dark:border-[#2EE686]/30 dark:bg-[#0D211B] dark:text-[#2EE686]">
                    {category.skills.length}{" "}
                    {category.skills.length === 1 ? "tool" : "tools"}
                  </span>
                </div>

                {/* Skill Tiles */}
                <div className="flex flex-1 flex-wrap content-start gap-2.5 p-5 sm:p-6">
                  {category.skills.map((skill) => {
                    const note = skill.description
                      ? `${skill.name}: ${skill.description}`
                      : null;

                    return (
                      <div
                        key={skill.id}
                        tabIndex={note ? 0 : undefined}
                        onMouseEnter={() => setHoveredNote(note)}
                        onMouseLeave={() => setHoveredNote(null)}
                        onFocus={() => setHoveredNote(note)}
                        onBlur={() => setHoveredNote(null)}
                        className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl border border-[#D5E2DC] bg-[#F7FBF9] px-3.5 py-2 text-[13px] text-[#2E4039] outline-none transition-colors duration-200 hover:border-[#059669]/55 hover:text-[#0B1411] focus-visible:ring-2 focus-visible:ring-accent/40 dark:border-white/12 dark:bg-[#101820] dark:text-[#C5CFD9] dark:hover:border-[#2EE686]/50 dark:hover:text-[#F3F6F8]"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#059669]/15 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-[320%] dark:via-[#2EE686]/18"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-1.5 left-0 top-1.5 w-[2.5px] origin-center scale-y-0 rounded-r-full bg-[#059669] transition-transform duration-200 group-hover:scale-y-100 dark:bg-[#2EE686]"
                        />

                        {skill.icon_url ? (
                          <span className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/95 p-1 ring-1 ring-[#D7E3DD] dark:bg-white/90 dark:ring-white/15">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={skill.icon_url}
                              alt=""
                              className="h-4 w-4 object-contain"
                            />
                          </span>
                        ) : (
                          <span className="relative z-10 h-2 w-2 shrink-0 rounded-full bg-[#059669]/65 transition-colors group-hover:bg-[#059669] dark:bg-[#2EE686]/65 dark:group-hover:bg-[#2EE686]" />
                        )}

                        <span className="relative z-10 font-medium transition-transform duration-200 group-hover:translate-x-0.5">
                          {skill.name}
                        </span>

                        {skill.proficiency_label && (
                          <span className="relative z-10 border-l border-[#C6D6CE] pl-2 font-mono text-[10px] uppercase tracking-wider text-[#047857] dark:border-white/15 dark:text-[#2EE686]">
                            {skill.proficiency_label}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Terminal Inspector Bar */}
        <div className="mt-6 flex min-h-[46px] flex-wrap items-center justify-between gap-4 rounded-xl border border-[#CFE0D8] bg-white/90 px-4 py-2.5 shadow-card dark:border-white/10 dark:bg-[#090F15]/90 dark:shadow-none">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#4A5E56] dark:text-[#8A96A8]">
            {categories.length} {categories.length === 1 ? "Category" : "Categories"} · {totalSkills} {totalSkills === 1 ? "Skill" : "Skills"}
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px]">
            <Terminal className="h-3.5 w-3.5 shrink-0 text-[#059669] dark:text-[#2EE686]" />
            <AnimatePresence mode="wait">
              {hoveredNote ? (
                <motion.p
                  key={hoveredNote}
                  initial={{ opacity: 0, y: 2 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -2 }}
                  transition={{ duration: 0.15 }}
                  className="text-[#047857] dark:text-[#2EE686]"
                >
                  &gt; {hoveredNote}
                </motion.p>
              ) : (
                <motion.p
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="text-[#566C63] dark:text-[#647181]"
                >
                  &gt; Hover or focus a skill to inspect notes
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
