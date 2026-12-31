"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, Search } from "lucide-react";
import type { BlogCategory, BlogPostWithRelations } from "@/types/database";
import { formatPublishedDateTime } from "@/lib/utils/format";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/states";
import { cn } from "@/lib/utils/cn";

const PAGE_SIZE = 6;

export function BlogBrowser({
  posts,
  categories,
  authorName = "H K Charan",
  authorImageUrl = "/images/charan-portrait.png",
}: {
  posts: BlogPostWithRelations[];
  categories: BlogCategory[];
  authorName?: string;
  authorImageUrl?: string;
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedTag, setSelectedTag] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const allTags = useMemo(() => {
    const map = new Map<string, string>();
    for (const p of posts) {
      for (const t of p.tags) {
        map.set(t.slug, t.name);
      }
    }
    return Array.from(map.entries()).map(([slug, name]) => ({ slug, name }));
  }, [posts]);

  const featuredPost = useMemo(
    () => posts.find((p) => p.is_featured) ?? null,
    [posts]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((post) => {
      if (selectedCategory !== "all" && post.category?.slug !== selectedCategory) {
        return false;
      }
      if (
        selectedTag !== "all" &&
        !post.tags.some((t) => t.slug === selectedTag)
      ) {
        return false;
      }
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.name.toLowerCase().includes(q))
      );
    });
  }, [posts, selectedCategory, selectedTag, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const showFeaturedBanner =
    featuredPost &&
    selectedCategory === "all" &&
    selectedTag === "all" &&
    !search.trim() &&
    currentPage === 1;

  const hasFilters =
    selectedCategory !== "all" ||
    selectedTag !== "all" ||
    search.trim().length > 0;

  return (
    <div className="space-y-10">
      {/* Featured Article */}
      {showFeaturedBanner && (
        <article className="group grid overflow-hidden rounded-xl border border-border bg-bg-elevated shadow-card transition-[border-color] hover:border-border-strong lg:grid-cols-12">
          {featuredPost.cover_image_url && (
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="relative aspect-[16/10] overflow-hidden border-b border-border bg-bg-inset lg:aspect-auto lg:col-span-6 lg:border-b-0 lg:border-r"
            >
              <Image
                src={featuredPost.cover_image_url}
                alt={featuredPost.title}
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </Link>
          )}
          <div
            className={cn(
              "flex flex-col justify-center p-7 sm:p-10",
              featuredPost.cover_image_url ? "lg:col-span-6" : "lg:col-span-12"
            )}
          >
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-text-muted">
              <Badge variant="accent">Featured</Badge>
              {featuredPost.category && (
                <span>{featuredPost.category.name}</span>
              )}
            </div>
            <Link href={`/blog/${featuredPost.slug}`} className="mt-4 block">
              <h2 className="font-display text-2xl font-semibold leading-tight tracking-tight text-text-primary transition-colors group-hover:text-accent sm:text-3xl">
                {featuredPost.title}
              </h2>
            </Link>
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-text-secondary">
              {featuredPost.excerpt}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-xs text-text-muted">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full border border-accent/30 bg-accent-soft">
                  <Image
                    src={authorImageUrl}
                    alt={authorName}
                    fill
                    sizes="28px"
                    className="object-cover object-top"
                  />
                </span>
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-xs font-semibold text-text-primary">
                    {authorName}
                  </p>
                  <p
                    suppressHydrationWarning
                    className="truncate font-mono text-[10px] text-text-muted"
                  >
                    {formatPublishedDateTime(
                      featuredPost.published_at || featuredPost.created_at
                    )}
                  </p>
                </div>
              </div>
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="inline-flex shrink-0 items-center gap-1.5 font-medium text-accent hover:underline underline-offset-4"
              >
                <span>Read article</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </article>
      )}

      {/* Search & Filters */}
      <div className="space-y-4 border-b border-border pb-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setPage(1);
              }}
              className={cn(
                "cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                selectedCategory === "all"
                  ? "border-inverse bg-inverse text-inverse-fg shadow-card"
                  : "border-border bg-bg-elevated text-text-secondary hover:border-border-strong hover:text-text-primary"
              )}
            >
              All Topics
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.slug);
                  setPage(1);
                }}
                className={cn(
                  "cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                  selectedCategory === cat.slug
                    ? "border-inverse bg-inverse text-inverse-fg shadow-card"
                    : "border-border bg-bg-elevated text-text-secondary hover:border-border-strong hover:text-text-primary"
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
            <Input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search articles..."
              className="pl-9"
              aria-label="Search blog articles"
            />
          </div>
        </div>

        {allTags.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-text-muted">
              Tags
            </span>
            <button
              type="button"
              onClick={() => {
                setSelectedTag("all");
                setPage(1);
              }}
              className={cn(
                "cursor-pointer rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors",
                selectedTag === "all"
                  ? "border-accent/40 bg-accent-soft text-accent font-medium"
                  : "border-border bg-bg-inset text-text-secondary hover:text-text-primary"
              )}
            >
              All
            </button>
            {allTags.map((tag) => (
              <button
                key={tag.slug}
                type="button"
                onClick={() => {
                  setSelectedTag(tag.slug);
                  setPage(1);
                }}
                className={cn(
                  "cursor-pointer rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors",
                  selectedTag === tag.slug
                    ? "border-accent/40 bg-accent-soft text-accent font-medium"
                    : "border-border bg-bg-inset text-text-secondary hover:text-text-primary"
                )}
              >
                #{tag.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Articles Grid */}
      {paginated.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No articles found"
          description={
            posts.length === 0
              ? "Articles published in Admin → Blog will appear here."
              : "Try adjusting your search or topic filter."
          }
          action={
            hasFilters ? (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setSelectedCategory("all");
                  setSelectedTag("all");
                  setSearch("");
                  setPage(1);
                }}
              >
                Clear filters
              </Button>
            ) : undefined
          }
        />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {paginated.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-bg-elevated shadow-card transition-[border-color,box-shadow] hover:border-border-strong"
            >
              {post.cover_image_url && (
                <Link
                  href={`/blog/${post.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-bg-inset"
                >
                  <Image
                    src={post.cover_image_url}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 360px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </Link>
              )}

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-text-muted">
                  {post.category ? (
                    <Badge variant="accent">{post.category.name}</Badge>
                  ) : (
                    <span />
                  )}
                </div>

                <Link href={`/blog/${post.slug}`} className="mt-3 block">
                  <h3 className="font-display text-xl font-semibold leading-snug tracking-tight text-text-primary transition-colors group-hover:text-accent">
                    {post.title}
                  </h3>
                </Link>

                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-text-secondary">
                  {post.excerpt}
                </p>

                <div className="mt-auto space-y-3 pt-4">
                  <div className="flex items-center gap-2">
                    <span className="relative h-6 w-6 shrink-0 overflow-hidden rounded-full border border-accent/30 bg-accent-soft">
                      <Image
                        src={authorImageUrl}
                        alt={authorName}
                        fill
                        sizes="24px"
                        className="object-cover object-top"
                      />
                    </span>
                    <div className="min-w-0 leading-tight">
                      <p className="truncate text-[11px] font-semibold text-text-primary">
                        {authorName}
                      </p>
                      <p
                        suppressHydrationWarning
                        className="truncate font-mono text-[10px] text-text-muted"
                      >
                        {formatPublishedDateTime(
                          post.published_at || post.created_at
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-end border-t border-border pt-3 text-xs text-text-muted">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 font-medium text-accent hover:underline underline-offset-4"
                    >
                      <span>Read</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 pt-2">
          <Button
            variant="secondary"
            size="sm"
            disabled={currentPage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Previous
          </Button>
          <span className="font-mono text-xs text-text-muted">
            Page {currentPage} of {totalPages}
          </span>
          <Button
            variant="secondary"
            size="sm"
            disabled={currentPage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
