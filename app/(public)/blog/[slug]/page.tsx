import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getPublicBlogPostBySlug,
  getPublicBlogPosts,
  getPublicProfile,
} from "@/lib/data/portfolio";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BlogArticleView } from "@/components/public/blog-article-view";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublicBlogPostBySlug(slug);
  if (!post) {
    return buildPageMetadata("blog", `/blog/${slug}`);
  }
  return buildPageMetadata(`blog-${slug}`, `/blog/${slug}`, {
    title: post.seo_title || post.title,
    description: post.seo_description || post.excerpt,
    ogImage: post.og_image_url || post.cover_image_url,
    canonicalUrl: post.canonical_url,
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, allPosts, profile] = await Promise.all([
    getPublicBlogPostBySlug(slug),
    getPublicBlogPosts({ limit: 10 }),
    getPublicProfile(),
  ]);

  if (!post) {
    notFound();
  }

  const related = allPosts
    .filter((p) => p.id !== post.id)
    .slice(0, 3);

  const authorName = "H K Charan";
  const authorImageUrl =
    profile.profile_image_url || "/images/charan-portrait.png";

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    author: {
      "@type": "Person",
      name: authorName,
    },
    datePublished: post.published_at || post.created_at,
    dateModified: post.updated_at,
    url: `${baseUrl}/blog/${post.slug}`,
    ...(post.cover_image_url ? { image: post.cover_image_url } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogArticleView
        post={post}
        relatedPosts={related}
        authorName={authorName}
        authorImageUrl={authorImageUrl}
      />
    </>
  );
}
