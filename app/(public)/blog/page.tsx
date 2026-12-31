import type { Metadata } from "next";
import {
  getPublicBlogCategories,
  getPublicBlogPosts,
  getPublicProfile,
} from "@/lib/data/portfolio";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BlogBrowser } from "@/components/public/blog-browser";
import { PageBackBar } from "@/components/public/page-back-bar";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("blog", "/blog");
}

export default async function BlogPage() {
  const [posts, categories, profile] = await Promise.all([
    getPublicBlogPosts(),
    getPublicBlogCategories(),
    getPublicProfile(),
  ]);

  return (
    <section className="hero-grid relative min-h-[calc(100vh-4rem)] overflow-hidden bg-[#F4F9F6] pb-16 pt-8 text-[#0B1411] transition-colors duration-200 dark:bg-[#070B0F] dark:text-[#F3F6F8] sm:pb-24 sm:pt-12">
      {/* Subtle Ambient Emerald Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 h-[380px] w-[380px] rounded-full bg-[#10B981]/10 blur-[120px] dark:bg-[#2EE686]/8"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F4F9F6]/50 via-transparent to-[#F4F9F6]/85 dark:from-[#070B0F]/45 dark:via-transparent dark:to-[#070B0F]/85"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 xl:px-16">
        <PageBackBar
          href="/"
          label="Back to Home"
          mobileCrumb="// Blog"
          crumb="JOURNAL // /blog"
        />

        <div className="mb-12 max-w-2xl space-y-4">
          <div className="inline-flex items-center rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#047857] shadow-xs dark:border-[#2EE686]/35 dark:bg-[#0D211B]/85 dark:text-[#2EE686] dark:shadow-none">
            07 {"//"} BLOG
          </div>

          <h1 className="text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#0B1411] dark:text-white sm:text-5xl">
            Blog &amp;{" "}
            <span className="text-[#059669] dark:text-[#2EE686]">Articles</span>
          </h1>

          <p className="text-base leading-[1.7] text-[#3F524B] dark:text-[#98A4B3]">
            Exploring software, AI, cloud, DevOps, testing, and whatever I&apos;m building or learning next.
          </p>
        </div>

        <BlogBrowser
          posts={posts}
          categories={categories}
          authorName="H K Charan"
          authorImageUrl={
            profile.profile_image_url || "/images/charan-portrait.png"
          }
        />
      </div>
    </section>
  );
}
