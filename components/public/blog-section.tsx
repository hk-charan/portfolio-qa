"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { BookOpen } from "lucide-react";
import type { BlogPostWithRelations } from "@/types/database";
import { formatPublishedDateTime } from "@/lib/utils/format";
import { FadeIn } from "@/components/shared/motion-primitives";
import { EmptyState } from "@/components/ui/states";
import { ShimmerImage } from "@/components/public/shimmer-image";
import {
  PendingArrowRight,
  PendingCardOverlay,
  PendingTitleIndicator,
} from "@/components/public/link-pending-feedback";
import { SectionActionLink } from "@/components/public/section-action-link";

export function BlogSection({
  posts,
  authorName = "H K Charan",
  authorImageUrl = "/images/charan-portrait.png",
}: {
  posts: BlogPostWithRelations[];
  authorName?: string;
  authorImageUrl?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="blog"
      className="hero-grid relative overflow-hidden border-b border-border bg-[#F7FBF9] py-20 text-[#0B1411] transition-colors duration-200 dark:border-white/10 dark:bg-[#090E13] dark:text-[#F3F6F8] sm:py-24 lg:py-28"
    >
      {/* Subtle Ambient Emerald Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-1/4 h-[380px] w-[380px] rounded-full bg-[#10B981]/10 blur-[120px] dark:bg-[#2EE686]/8"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F7FBF9]/70 via-transparent to-[#F7FBF9]/90 dark:from-[#090E13]/65 dark:via-transparent dark:to-[#090E13]/90"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <FadeIn>
          {/* Section Header — Matches Other Redesigned Sections */}
          <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mb-14">
            <div className="max-w-xl space-y-4">
              <div className="inline-flex items-center rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#047857] shadow-xs dark:border-[#2EE686]/35 dark:bg-[#0D211B]/85 dark:text-[#2EE686] dark:shadow-none">
                07 {"//"} BLOG
              </div>

              <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0B1411] dark:text-white sm:text-4xl lg:text-[2.6rem]">
                Latest{" "}
                <span className="relative inline-block text-[#059669] dark:text-[#2EE686]">
                  <span>Articles</span>
                  <svg
                    viewBox="0 0 170 12"
                    fill="none"
                    aria-hidden="true"
                    preserveAspectRatio="none"
                    className="absolute -bottom-1.5 left-0 h-3 w-full text-[#059669] dark:text-[#2EE686]"
                  >
                    <motion.path
                      d="M2 8.5C45 2.5 124 2.5 168 7.5"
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
                Articles, ideas, and learnings across technology, software, AI, cloud, and beyond.
              </p>
            </div>

            <SectionActionLink href="/blog">Read All Articles</SectionActionLink>
          </div>
        </FadeIn>

        {posts.length === 0 ? (
          <FadeIn>
            <EmptyState
              icon={BookOpen}
              title="No published articles yet"
              description="Articles written and published in Admin → Blog will appear here."
              className="border-[#CFE0D8] bg-white/90 dark:border-white/12 dark:bg-[#0C1319]/90"
            />
          </FadeIn>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <FadeIn key={post.id}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#CFE0D8] bg-white/95 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#059669]/50 dark:border-white/12 dark:bg-[#0C1319]/92 dark:shadow-lg dark:hover:border-[#2EE686]/45">
                  {/* Hover Emerald Top Beam */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#059669] via-[#10B981] to-transparent transition-transform duration-300 ease-out group-hover:scale-x-100 dark:from-[#2EE686] dark:via-[#47F098]"
                  />

                  {post.cover_image_url && (
                    <Link
                      href={`/blog/${post.slug}`}
                      className="relative block aspect-[16/9] w-full overflow-hidden border-b border-[#DDE9E3] bg-[#EBF3EF] dark:border-white/10 dark:bg-[#0A1118]"
                    >
                      <ShimmerImage
                        src={post.cover_image_url}
                        alt={post.title}
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 420px"
                        className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                      <PendingCardOverlay />
                    </Link>
                  )}

                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    {post.category && (
                      <div>
                        <span className="inline-flex items-center rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#047857] dark:border-[#2EE686]/30 dark:bg-[#0D211B] dark:text-[#2EE686]">
                          {post.category.name}
                        </span>
                      </div>
                    )}

                    <Link
                      href={`/blog/${post.slug}`}
                      className={post.category ? "mt-2.5 block" : "block"}
                    >
                      <h3 className="line-clamp-2 text-base font-bold leading-snug tracking-tight text-[#0B1411] transition-colors group-hover:text-[#059669] dark:text-white dark:group-hover:text-[#2EE686] sm:text-[17px]">
                        <span>{post.title}</span>
                        <PendingTitleIndicator />
                      </h3>
                    </Link>

                    {post.excerpt && (
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#3F524B] dark:text-[#98A4B3] sm:text-[13px]">
                        {post.excerpt}
                      </p>
                    )}

                    {post.tags && post.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {post.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag.id}
                            className="rounded-md border border-[#D5E2DC] bg-[#F4F9F6] px-2 py-0.5 font-mono text-[10px] text-[#3F524B] dark:border-white/12 dark:bg-[#101820] dark:text-[#C5CFD9]"
                          >
                            #{tag.name}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mt-auto pt-4">
                      <div className="flex items-center justify-between gap-3 border-t border-[#E4EEE9] pt-3.5 dark:border-white/10">
                        <div className="flex min-w-0 items-center gap-2">
                          <span className="relative h-6 w-6 shrink-0 overflow-hidden rounded-full border border-[#059669]/30 bg-[#ECFDF5] dark:border-[#2EE686]/35 dark:bg-[#0D211B]">
                            <Image
                              src={authorImageUrl}
                              alt={authorName}
                              fill
                              sizes="24px"
                              className="object-cover object-top"
                            />
                          </span>
                          <div className="min-w-0 leading-tight">
                            <p className="truncate text-[11px] font-semibold text-[#0B1411] dark:text-white">
                              {authorName}
                            </p>
                            <p
                              suppressHydrationWarning
                              className="truncate font-mono text-[10px] text-[#566C63] dark:text-[#8A96A8]"
                            >
                              {formatPublishedDateTime(
                                post.published_at || post.created_at
                              )}
                            </p>
                          </div>
                        </div>

                        <Link
                          href={`/blog/${post.slug}`}
                          className="group/link inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#047857] underline-offset-4 hover:underline dark:text-[#2EE686]"
                        >
                          <span>Read</span>
                          <PendingArrowRight />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
