"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Check,
  MessageSquare,
  Share2,
} from "lucide-react";
import type { BlogPostWithRelations } from "@/types/database";
import { formatPublishedDateTime, slugify } from "@/lib/utils/format";
import { FadeIn } from "@/components/shared/motion-primitives";
import { ShimmerImage } from "@/components/public/shimmer-image";
import { ShareButton } from "@/components/public/share-button";
import { SectionActionLink } from "@/components/public/section-action-link";
import {
  PendingArrowLeft,
  PendingArrowRight,
  PendingCardOverlay,
  PendingTitleIndicator,
} from "@/components/public/link-pending-feedback";
import { PageBackBar } from "@/components/public/page-back-bar";

interface TocItem {
  id: string;
  text: string;
  level: number;
}

function addHeadingIdsAndExtractToc(html: string): {
  processedHtml: string;
  toc: TocItem[];
} {
  const toc: TocItem[] = [];
  const used = new Map<string, number>();

  const processedHtml = html.replace(
    /<(h[23])([^>]*)>([\s\S]*?)<\/\1>/gi,
    (_match, tag: string, attrs: string, inner: string) => {
      const plain = inner.replace(/<[^>]*>/g, "").trim();
      let baseId = slugify(plain) || "section";
      const count = used.get(baseId) ?? 0;
      used.set(baseId, count + 1);
      if (count > 0) baseId = `${baseId}-${count}`;

      toc.push({
        id: baseId,
        text: plain,
        level: tag.toLowerCase() === "h2" ? 2 : 3,
      });

      if (/id\s*=/.test(attrs)) {
        return `<${tag}${attrs}>${inner}</${tag}>`;
      }
      return `<${tag}${attrs} id="${baseId}">${inner}</${tag}>`;
    }
  );

  return { processedHtml, toc };
}

export function BlogArticleView({
  post,
  relatedPosts,
  authorName = "H K Charan",
  authorImageUrl = "/images/charan-portrait.png",
}: {
  post: BlogPostWithRelations;
  relatedPosts: BlogPostWithRelations[];
  authorName?: string;
  authorImageUrl?: string;
}) {
  const [copied, setCopied] = useState(false);
  const [activeHeadingId, setActiveHeadingId] = useState<string>("");
  const [scrollPct, setScrollPct] = useState(0);
  const articleBodyRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: articleBodyRef,
    offset: ["start center", "end center"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  const publishedDateTime = formatPublishedDateTime(
    post.published_at || post.created_at
  );

  const { processedHtml, toc } = useMemo(
    () => addHeadingIdsAndExtractToc(post.content || ""),
    [post.content]
  );

  useEffect(() => {
    const unsubscribe = smoothProgress.on("change", (latest) => {
      setScrollPct(Math.max(0, Math.min(1, latest)));
    });
    return () => unsubscribe();
  }, [smoothProgress]);

  useEffect(() => {
    if (toc.length === 0) return;

    const handleScroll = () => {
      const offset = 160;
      let current = toc[0]?.id ?? "";
      for (const item of toc) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = item.id;
        }
      }
      setActiveHeadingId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [toc]);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: post.title, url });
        return;
      } catch {
        // fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <article>
      {/* Band 1: Split Editorial Hero (Matches Case Study Layout, Without Gallery) */}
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
            href="/blog"
            label="All Articles"
            mobileCrumb="// Article"
            crumb={`ARTICLE // /${post.slug}`}
          />

          {/* Split Editorial Hero: Left Cover Image + Right Unboxed Article Summary */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            {post.cover_image_url && (
              <FadeIn className="min-w-0 lg:col-span-7">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#CFE0D8] bg-[#EBF3EF] shadow-card dark:border-white/12 dark:bg-[#081016] dark:shadow-xl">
                  <ShimmerImage
                    src={post.cover_image_url}
                    alt={post.title}
                    loading="eager"
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 100vw, 840px"
                  />
                </div>
              </FadeIn>
            )}

            <FadeIn
              delay={0.05}
              className={
                post.cover_image_url
                  ? "min-w-0 lg:col-span-5"
                  : "min-w-0 lg:col-span-12"
              }
            >
              <div className="space-y-5">
                {post.category && (
                  <div>
                    <span className="inline-flex items-center rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#047857] dark:border-[#2EE686]/35 dark:bg-[#0D211B]/85 dark:text-[#2EE686]">
                      {post.category.name}
                    </span>
                  </div>
                )}

                <h1 className="text-2xl font-bold leading-[1.08] tracking-[-0.035em] text-[#0B1411] dark:text-white sm:text-3xl lg:text-[2.35rem]">
                  {post.title}
                </h1>

                {post.excerpt && (
                  <p className="text-sm leading-[1.72] text-[#3F524B] dark:text-[#98A4B3] sm:text-[15px]">
                    {post.excerpt}
                  </p>
                )}

                {/* Author Byline + Share Link Strip */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[#D7E3DD] py-3.5 dark:border-white/10">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[#059669]/30 bg-[#ECFDF5] ring-2 ring-[#059669]/10 dark:border-[#2EE686]/35 dark:bg-[#0D211B] dark:ring-[#2EE686]/15">
                      <Image
                        src={authorImageUrl}
                        alt={authorName}
                        fill
                        sizes="36px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0B1411] dark:text-white">
                        {authorName}
                      </p>
                      {publishedDateTime && (
                        <p
                          suppressHydrationWarning
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#4A5E56] dark:text-[#8A96A8]"
                        >
                          <Calendar className="h-3 w-3 shrink-0 text-[#059669] dark:text-[#2EE686]" />
                          <span>{publishedDateTime}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <ShareButton title={post.title} />
                </div>

                {post.tags.length > 0 && (
                  <div>
                    <p className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#566C63] dark:text-[#7D8A9C]">
                      Tags
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags.map((tag) => (
                        <span
                          key={tag.id}
                          className="rounded-md border border-[#D5E2DC] bg-white px-2.5 py-1 font-mono text-[11px] text-[#3F524B] dark:border-white/12 dark:bg-[#101820] dark:text-[#C5CFD9]"
                        >
                          #{tag.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Band 2: Clean Boxless Reading Flow & Sticky Sidebar */}
      <section className="bg-[#F7FBF9] py-10 text-[#0B1411] transition-colors duration-200 dark:bg-[#090E13] dark:text-[#F3F6F8] sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-12">
          {/* Main Reading Column (no box layout, with ARTICLE // OVERVIEW header) */}
          <div
            ref={articleBodyRef}
            className="min-w-0 overflow-x-hidden lg:col-span-8"
          >
            <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#DDE9E3] pb-3.5 dark:border-white/10 sm:mb-8 sm:pb-4">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#047857] dark:text-[#2EE686]">
                ARTICLE {"//"} OVERVIEW
              </span>
            </div>

            <div
              className="prose-editorial max-w-none"
              dangerouslySetInnerHTML={{ __html: processedHtml }}
            />
          </div>

          {/* Sticky Sidebar */}
          <aside className="min-w-0 space-y-5 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            {/* On This Page (TOC with vertical progress bar) */}
            {toc.length > 0 && (
              <div className="hidden overflow-hidden rounded-2xl border border-[#CFE0D8] bg-white/95 shadow-card dark:border-white/12 dark:bg-[#0C1319]/92 lg:block">
                <div className="border-b border-[#DDE9E3] bg-[#EFF6F2] px-5 py-3 dark:border-white/10 dark:bg-white/[0.03]">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#047857] dark:text-[#2EE686]">
                    ON THIS PAGE
                  </p>
                </div>
                <nav aria-label="Table of contents" className="p-5">
                  <div className="relative pl-4">
                    {/* Vertical Progress Track */}
                    <div
                      aria-hidden="true"
                      className="absolute bottom-1 left-0 top-1 w-[2px] rounded-full bg-[#D5E2DC] dark:bg-white/12"
                    >
                      {/* Filled Progress Bar */}
                      <motion.div
                        className="w-full origin-top rounded-full bg-[#059669] dark:bg-[#2EE686]"
                        style={{ height: `${scrollPct * 100}%` }}
                      />
                    </div>

                    <div className="space-y-2.5">
                      {toc.map((item) => {
                        const isActive = activeHeadingId === item.id;
                        return (
                          <a
                            key={item.id}
                            href={`#${item.id}`}
                            className={`block text-[13px] leading-snug transition-colors hover:text-[#059669] dark:hover:text-[#2EE686] ${
                              item.level === 3 ? "pl-3" : ""
                            } ${
                              isActive
                                ? "font-semibold text-[#047857] dark:text-[#2EE686]"
                                : item.level === 3
                                  ? "text-[#566C63] dark:text-[#7D8A9C]"
                                  : "font-medium text-[#3F524B] dark:text-[#C5CFD9]"
                            }`}
                          >
                            {item.text}
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </nav>
              </div>
            )}

            {/* Article Info Card */}
            <div className="overflow-hidden rounded-2xl border border-[#CFE0D8] bg-white/95 shadow-card dark:border-white/12 dark:bg-[#0C1319]/92">
              <div className="border-b border-[#DDE9E3] bg-[#EFF6F2] px-5 py-3 dark:border-white/10 dark:bg-white/[0.03]">
                <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#047857] dark:text-[#2EE686]">
                  ARTICLE INFO
                </h2>
              </div>

              <div className="divide-y divide-[#E4ECE8] px-5 dark:divide-white/8">
                <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#566C63] dark:text-[#7D8A9C]">
                    Author
                  </span>
                  <span className="inline-flex items-center gap-2 font-medium text-[#0B1411] dark:text-[#F3F6F8]">
                    <span className="relative h-6 w-6 shrink-0 overflow-hidden rounded-full border border-[#059669]/30 bg-[#ECFDF5] dark:border-[#2EE686]/35 dark:bg-[#0D211B]">
                      <Image
                        src={authorImageUrl}
                        alt={authorName}
                        fill
                        sizes="24px"
                        className="object-cover object-top"
                      />
                    </span>
                    <span>{authorName}</span>
                  </span>
                </div>

                {post.category && (
                  <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#566C63] dark:text-[#7D8A9C]">
                      Topic
                    </span>
                    <span className="text-right font-medium text-[#0B1411] dark:text-[#F3F6F8]">
                      {post.category.name}
                    </span>
                  </div>
                )}

                {publishedDateTime && (
                  <div className="flex flex-col gap-1 py-3.5 text-sm">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#566C63] dark:text-[#7D8A9C]">
                      Published
                    </span>
                    <span
                      suppressHydrationWarning
                      className="font-mono text-xs font-medium text-[#0B1411] dark:text-[#F3F6F8]"
                    >
                      {publishedDateTime}
                    </span>
                  </div>
                )}
              </div>

              {post.tags.length > 0 && (
                <div className="border-t border-[#DDE9E3] p-5 dark:border-white/10">
                  <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#566C63] dark:text-[#7D8A9C]">
                    Tags
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag.id}
                        className="rounded-md border border-[#D5E2DC] bg-[#F4F9F6] px-2.5 py-1 font-mono text-[11px] text-[#0B1411] dark:border-white/12 dark:bg-[#101820] dark:text-[#D5DEE8]"
                      >
                        #{tag.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="border-t border-[#DDE9E3] p-5 dark:border-white/10">
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#C6D6CE] bg-[#F4F9F6] px-4 py-2.5 text-xs font-semibold text-[#0B1411] transition-colors hover:border-[#059669] hover:text-[#059669] dark:border-white/12 dark:bg-[#101820] dark:text-[#F3F6F8] dark:hover:border-[#2EE686]/50 dark:hover:text-[#2EE686]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#059669] dark:text-[#2EE686]" />
                      <span>Link copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-3.5 w-3.5" />
                      <span>Share Article</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Discussion CTA Card */}
            <div className="rounded-2xl border border-[#059669]/25 bg-[#ECFDF5]/70 p-5 dark:border-[#2EE686]/25 dark:bg-[#0D211B]/55">
              <div className="mb-2 inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#047857] dark:text-[#2EE686]">
                <MessageSquare className="h-3.5 w-3.5" />
                <span>Share Your Thoughts</span>
              </div>
              <p className="text-[13px] leading-relaxed text-[#3F524B] dark:text-[#A5B2C2]">
                Have questions, feedback, or ideas related to this topic? Feel free to reach out.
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

      {/* Band 3: Related Articles / Bottom Navigation */}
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
          {relatedPosts.length > 0 ? (
            <div className="space-y-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="space-y-2">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#047857] dark:text-[#2EE686]">
                    CONTINUE READING
                  </p>
                  <h2 className="text-2xl font-bold tracking-tight text-[#0B1411] dark:text-white sm:text-3xl">
                    Related Articles
                  </h2>
                </div>

                <SectionActionLink href="/blog">
                  View All Articles
                </SectionActionLink>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {relatedPosts.map((rel) => (
                  <article
                    key={rel.id}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#CFE0D8] bg-white/95 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#059669]/50 dark:border-white/12 dark:bg-[#0C1319]/92 dark:shadow-lg dark:hover:border-[#2EE686]/45"
                  >
                    {rel.cover_image_url && (
                      <Link
                        href={`/blog/${rel.slug}`}
                        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[#DDE9E3] bg-[#EBF3EF] dark:border-white/10 dark:bg-[#0A1118]"
                      >
                        <ShimmerImage
                          src={rel.cover_image_url}
                          alt={rel.title}
                          sizes="(max-width: 768px) 100vw, 380px"
                          className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                        <PendingCardOverlay />
                      </Link>
                    )}

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] text-[#566C63] dark:text-[#8A96A8]">
                        {rel.category && (
                          <span className="font-semibold uppercase tracking-wider text-[#047857] dark:text-[#2EE686]">
                            {rel.category.name}
                          </span>
                        )}
                      </div>

                      <Link href={`/blog/${rel.slug}`} className="mt-2.5 block">
                        <h3 className="text-lg font-bold leading-snug tracking-tight text-[#0B1411] transition-colors group-hover:text-[#059669] dark:text-white dark:group-hover:text-[#2EE686]">
                          <span>{rel.title}</span>
                          <PendingTitleIndicator />
                        </h3>
                      </Link>

                      {rel.excerpt && (
                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#3F524B] dark:text-[#98A4B3]">
                          {rel.excerpt}
                        </p>
                      )}

                      <div className="mt-auto space-y-3 pt-4">
                        <div className="flex items-center gap-2.5">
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
                                rel.published_at || rel.created_at
                              )}
                            </p>
                          </div>
                        </div>

                        <div className="border-t border-[#E4EEE9] pt-3.5 dark:border-white/10">
                          <Link
                            href={`/blog/${rel.slug}`}
                            className="group/link inline-flex items-center gap-1.5 text-xs font-semibold text-[#047857] underline-offset-4 hover:underline dark:text-[#2EE686]"
                          >
                            <span>Read article</span>
                            <PendingArrowRight />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/blog"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#4A5E56] transition-colors hover:text-[#059669] dark:text-[#8A96A8] dark:hover:text-[#2EE686]"
              >
                <PendingArrowLeft />
                <span>Back to All Articles</span>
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
