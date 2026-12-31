import type { Metadata } from "next";
import { getPublicSeoMetadata, getPublicSiteSettings } from "@/lib/data/portfolio";

export async function buildPageMetadata(
  routeKey: string,
  path: string,
  overrides?: {
    title?: string | null;
    description?: string | null;
    ogTitle?: string | null;
    ogDescription?: string | null;
    ogImage?: string | null;
    canonicalUrl?: string | null;
  }
): Promise<Metadata> {
  const [seo, siteSettings] = await Promise.all([
    getPublicSeoMetadata(routeKey),
    getPublicSiteSettings(),
  ]);

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const title = overrides?.title || seo.seo_title || siteSettings.site_title;
  const description =
    overrides?.description ||
    seo.meta_description ||
    siteSettings.site_description;
  const ogImage =
    overrides?.ogImage || seo.og_image_url || siteSettings.og_image_url;
  const canonical =
    overrides?.canonicalUrl || seo.canonical_url || `${baseUrl}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title: overrides?.ogTitle || seo.og_title || title,
      description:
        overrides?.ogDescription || seo.og_description || description,
      url: canonical,
      siteName: siteSettings.logo_text || "Charan",
      type: routeKey.startsWith("blog-") ? "article" : "website",
      ...(ogImage ? { images: [{ url: ogImage }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: overrides?.ogTitle || seo.og_title || title,
      description:
        overrides?.ogDescription || seo.og_description || description,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}
