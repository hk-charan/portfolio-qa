"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Search } from "lucide-react";
import type { Certification } from "@/types/database";
import { formatDate } from "@/lib/utils/format";
import { FadeIn } from "@/components/shared/motion-primitives";
import { SectionActionLink } from "@/components/public/section-action-link";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils/cn";

const INITIAL_VISIBLE = 12;

export function CertificationsSection({
  certifications,
  totalCount,
  showViewAll = false,
  enableSearch = false,
}: {
  certifications: Certification[];
  totalCount?: number;
  showViewAll?: boolean;
  enableSearch?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);

  const toggleExpand = (id: string) =>
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return certifications;
    return certifications.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.issuing_organization.toLowerCase().includes(q) ||
        (c.credential_id ?? "").toLowerCase().includes(q)
    );
  }, [certifications, query]);

  const itemsToRender = enableSearch
    ? filtered.slice(0, visibleCount)
    : filtered;
  const remaining = filtered.length - itemsToRender.length;

  return (
    <section
      id="certifications"
      className="hero-grid relative overflow-hidden border-b border-border bg-[#F4F9F6] py-20 text-[#0B1411] transition-colors duration-200 [overflow-anchor:none] dark:border-white/10 dark:bg-[#070B0F] dark:text-[#F3F6F8] sm:py-24 lg:py-28"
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

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 xl:px-16">
        <FadeIn>
          {/* Section Header */}
          <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mb-12">
            <div className="max-w-xl space-y-4">
              <div className="inline-flex items-center rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#047857] shadow-xs dark:border-[#2EE686]/35 dark:bg-[#0D211B]/85 dark:text-[#2EE686] dark:shadow-none">
                06 {"//"} CREDENTIALS
              </div>

              <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0B1411] dark:text-white sm:text-4xl lg:text-[2.6rem]">
                Certifications &amp;{" "}
                <span className="relative inline-block text-[#059669] dark:text-[#2EE686]">
                  <span>Badges</span>
                  <svg
                    viewBox="0 0 150 12"
                    fill="none"
                    aria-hidden="true"
                    preserveAspectRatio="none"
                    className="absolute -bottom-1.5 left-0 h-3 w-full text-[#059669] dark:text-[#2EE686]"
                  >
                    <motion.path
                      d="M2 8.5C40 2.5 110 2.5 148 7.5"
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
                {showViewAll
                  ? "Selected certifications and digital badges."
                  : "Complete archive of certifications, badges, and technical credentials."}
              </p>
            </div>

            {showViewAll && (
              <SectionActionLink href="/experience#certifications">
                View All Credentials
                {typeof totalCount === "number" && totalCount > 0
                  ? ` (${totalCount})`
                  : ""}
              </SectionActionLink>
            )}
          </div>
        </FadeIn>

        {/* Optional Search & Counter Bar (enabled on /experience for 100+ items) */}
        {enableSearch && certifications.length > 0 && (
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-sm">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#566C63] dark:text-[#647181]" />
              <Input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleCount(INITIAL_VISIBLE);
                }}
                placeholder="Search by title, issuer, or ID..."
                aria-label="Search certifications and badges"
                className="border-[#CFE0D8] bg-white pl-9 dark:border-white/12 dark:bg-[#0C1319]"
              />
            </div>

            <span className="font-mono text-xs text-[#566C63] dark:text-[#8A96A8]">
              {filtered.length} / {certifications.length}
            </span>
          </div>
        )}

        {itemsToRender.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#CFE0D8] bg-white/90 px-6 py-12 text-center dark:border-white/12 dark:bg-[#0C1319]/90">
            <p className="text-sm font-medium text-[#0B1411] dark:text-[#F3F6F8]">
              {certifications.length === 0
                ? showViewAll
                  ? "No featured certifications selected yet"
                  : "No certifications or badges added yet"
                : "No matching certifications or badges"}
            </p>
            <p className="mt-1 text-[13px] text-[#566C63] dark:text-[#8A96A8]">
              {certifications.length === 0
                ? "Toggle items in Admin → Certifications to display them here."
                : "Try clearing your search query."}
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-1 items-start gap-3 sm:gap-4 lg:grid-cols-2">
              {itemsToRender.map((cert) => {
                const isExpanded = Boolean(expandedIds[cert.id]);
                const hasDetails = Boolean(
                  cert.description ||
                    cert.issue_date ||
                    cert.expiration_date ||
                    cert.credential_id ||
                    cert.credential_url ||
                    cert.certificate_file_url
                );

                return (
                  <article
                    key={cert.id}
                    className={cn(
                      "rounded-2xl border bg-white/95 shadow-card transition-colors dark:bg-[#0C1319]/92",
                      isExpanded
                        ? "border-[#059669]/40 dark:border-[#2EE686]/40"
                        : "border-[#CFE0D8] hover:border-[#059669]/35 dark:border-white/12 dark:hover:border-[#2EE686]/30"
                    )}
                  >
                    {/* Compact Expandable Header */}
                    <button
                      type="button"
                      onClick={() => hasDetails && toggleExpand(cert.id)}
                      aria-expanded={hasDetails ? isExpanded : undefined}
                      aria-controls={
                        hasDetails ? `cert-details-${cert.id}` : undefined
                      }
                      className={cn(
                        "flex w-full items-center gap-3.5 px-4 py-4 text-left sm:px-5 sm:py-4",
                        hasDetails && "cursor-pointer"
                      )}
                    >
                      {/* Provider Logo or 2-letter Monogram */}
                      {cert.provider_logo_url ? (
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#CFE0D8] bg-white p-1.5 shadow-card dark:border-white/15 dark:bg-[#F7FAF8]">
                          <Image
                            src={cert.provider_logo_url}
                            alt=""
                            aria-hidden="true"
                            width={44}
                            height={44}
                            className="h-full w-full object-contain"
                          />
                        </div>
                      ) : (
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D5E2DC] bg-[#F4F9F6] font-mono text-xs font-semibold uppercase text-[#3F524B] dark:border-white/12 dark:bg-[#101820] dark:text-[#C5CFD9]">
                          {cert.issuing_organization.slice(0, 2)}
                        </div>
                      )}

                      {/* Title & Issuer Line */}
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <h3 className="break-words text-[15px] font-semibold leading-snug text-[#0B1411] dark:text-white sm:text-base">
                          {cert.title}
                        </h3>
                        <p className="truncate text-xs text-[#566C63] dark:text-[#8A96A8]">
                          {cert.issuing_organization}
                          {cert.issue_date
                            ? ` · ${formatDate(cert.issue_date)}`
                            : ""}
                        </p>
                      </div>

                      {/* Chevron Indicator */}
                      {hasDetails && (
                        <span
                          aria-hidden="true"
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#D5E2DC] bg-[#F4F9F6] text-[#4A5E56] transition-colors dark:border-white/12 dark:bg-[#101820] dark:text-[#8A96A8]"
                        >
                          <ChevronDown
                            className={cn(
                              "h-4 w-4 transition-transform duration-200",
                              isExpanded && "rotate-180 text-[#059669] dark:text-[#2EE686]"
                            )}
                          />
                        </span>
                      )}
                    </button>

                    {/* Expanded Details Drawer (CSS Grid transition — no JS layout thrashing) */}
                    {hasDetails && (
                      <div
                        id={`cert-details-${cert.id}`}
                        aria-hidden={!isExpanded}
                        className={cn(
                          "grid transition-[grid-template-rows,opacity] duration-200 ease-out",
                          isExpanded
                            ? "grid-rows-[1fr] opacity-100"
                            : "pointer-events-none grid-rows-[0fr] opacity-0"
                        )}
                      >
                        <div className="min-h-0 overflow-hidden">
                          <div className="space-y-4 border-t border-[#E4EEE9] px-4 pb-5 pt-4 dark:border-white/10 sm:space-y-3.5 sm:px-5 sm:pb-5 sm:pt-3.5">
                            {cert.description && (
                              <p className="text-sm leading-relaxed text-[#3F524B] dark:text-[#98A4B3]">
                                {cert.description}
                              </p>
                            )}

                            {/* Quiet Plain-Text Metadata (expiry intentionally unhighlighted) */}
                            {(cert.issue_date ||
                              cert.expiration_date ||
                              cert.credential_id) && (
                              <div className="flex flex-col gap-2 text-[13px] leading-relaxed text-[#566C63] dark:text-[#8A96A8] sm:flex-row sm:flex-wrap sm:gap-x-4 sm:gap-y-1 sm:text-xs">
                                {cert.issue_date && (
                                  <span>
                                    Issued: {formatDate(cert.issue_date)}
                                  </span>
                                )}
                                {cert.expiration_date && (
                                  <span>
                                    Expires: {formatDate(cert.expiration_date)}
                                  </span>
                                )}
                                {cert.credential_id && (
                                  <span className="break-all font-mono">
                                    ID: {cert.credential_id}
                                  </span>
                                )}
                              </div>
                            )}

                            {/* Action Links */}
                            {(cert.credential_url ||
                              cert.certificate_file_url) && (
                              <div className="flex flex-wrap items-center gap-2.5 pt-2 sm:gap-2 sm:pt-1">
                                {cert.credential_url && (
                                  <a
                                    href={cert.credential_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    tabIndex={isExpanded ? undefined : -1}
                                    className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#059669]/30 bg-[#ECFDF5] px-3.5 text-xs font-semibold text-[#047857] transition-colors hover:border-[#059669] hover:bg-[#059669] hover:text-white dark:border-[#2EE686]/35 dark:bg-[#0D211B] dark:text-[#2EE686] dark:hover:border-[#2EE686] dark:hover:bg-[#2EE686] dark:hover:text-[#05120C] sm:h-8 sm:px-3"
                                  >
                                    <span>Verify</span>
                                    <ArrowUpRight className="h-3.5 w-3.5" />
                                  </a>
                                )}

                                {cert.certificate_file_url && (
                                  <a
                                    href={cert.certificate_file_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    tabIndex={isExpanded ? undefined : -1}
                                    className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#C6D6CE] bg-white px-3.5 text-xs font-medium text-[#0B1411] transition-colors hover:border-[#059669] hover:text-[#059669] dark:border-white/15 dark:bg-[#101820] dark:text-[#F3F6F8] dark:hover:border-[#2EE686]/55 dark:hover:text-[#2EE686] sm:h-8 sm:px-3"
                                  >
                                    <span>Certificate</span>
                                    <ArrowUpRight className="h-3.5 w-3.5" />
                                  </a>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            {enableSearch && remaining > 0 && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => setVisibleCount((n) => n + INITIAL_VISIBLE)}
                  className="inline-flex h-10 cursor-pointer items-center justify-center rounded-lg border border-[#C6D6CE] bg-white px-5 text-xs font-semibold text-[#0B1411] shadow-card transition-colors hover:border-[#059669] hover:text-[#059669] dark:border-white/15 dark:bg-[#101820] dark:text-[#F3F6F8] dark:shadow-none dark:hover:border-[#2EE686]/55 dark:hover:text-[#2EE686]"
                >
                  Show more ({remaining} remaining)
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
