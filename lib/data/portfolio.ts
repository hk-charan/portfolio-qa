import { cache } from "react";
import { createPublicClient } from "@/lib/supabase/public";
import {
  DEFAULT_CHATBOT_SETTINGS,
  DEFAULT_HERO_METRICS,
  DEFAULT_PROFILE,
  DEFAULT_SEO,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_SKILL_CATEGORIES,
  DEFAULT_SOCIAL_LINKS,
} from "@/lib/data/defaults";
import type {
  BlogCategory,
  BlogPostWithRelations,
  BlogTag,
  Certification,
  ChatbotSettings,
  Education,
  Experience,
  Profile,
  ProjectImage,
  ProjectTechnology,
  ProjectWithRelations,
  SeoMetadata,
  SiteSettings,
  Skill,
  SkillCategory,
  SkillCategoryWithSkills,
  SocialLink,
} from "@/types/database";

export const getPublicProfile = cache(async (): Promise<Profile> => {
  const supabase = createPublicClient();
  if (!supabase) return DEFAULT_PROFILE;

  const { data } = await supabase
    .from("profiles")
    .select("*")
    .limit(1)
    .maybeSingle();

  return (data as Profile | null) ?? DEFAULT_PROFILE;
});

export const getPublicSiteSettings = cache(async (): Promise<SiteSettings> => {
  const supabase = createPublicClient();
  if (!supabase) return DEFAULT_SITE_SETTINGS;

  const { data } = await supabase
    .from("site_settings")
    .select("*")
    .limit(1)
    .maybeSingle();

  if (!data) return DEFAULT_SITE_SETTINGS;

  const row = data as Partial<SiteSettings>;
  const normalizedMetrics =
    Array.isArray(row.hero_metrics) && row.hero_metrics.length > 0
      ? row.hero_metrics.map((m) => ({
          label: String(m?.label ?? ""),
          value: String(m?.value ?? "0"),
        }))
      : DEFAULT_HERO_METRICS;

  return {
    ...DEFAULT_SITE_SETTINGS,
    ...row,
    show_hero_image: row.show_hero_image ?? true,
    show_hero_image_mobile: row.show_hero_image_mobile ?? true,
    show_hero_workflow_mobile: row.show_hero_workflow_mobile ?? true,
    hero_metrics: normalizedMetrics,
  };
});

export const getPublicChatbotSettings = cache(async (): Promise<ChatbotSettings> => {
  const supabase = createPublicClient();
  if (!supabase) return DEFAULT_CHATBOT_SETTINGS;

  const { data } = await supabase
    .from("chatbot_settings")
    .select("*")
    .limit(1)
    .maybeSingle();

  if (!data) return DEFAULT_CHATBOT_SETTINGS;
  const row = data as Partial<ChatbotSettings>;
  return {
    ...DEFAULT_CHATBOT_SETTINGS,
    ...row,
    enable_bot_animation: row.enable_bot_animation ?? true,
  };
});

export const getPublicSocialLinks = cache(async (): Promise<SocialLink[]> => {
  const supabase = createPublicClient();
  if (!supabase) return DEFAULT_SOCIAL_LINKS;

  const { data } = await supabase
    .from("social_links")
    .select("*")
    .eq("is_visible", true)
    .order("display_order", { ascending: true });

  return (data as SocialLink[] | null) ?? DEFAULT_SOCIAL_LINKS;
});

export const getPublicSkills = cache(async (): Promise<SkillCategoryWithSkills[]> => {
  const supabase = createPublicClient();
  if (!supabase) return DEFAULT_SKILL_CATEGORIES;

  const [{ data: categories }, { data: skills }] = await Promise.all([
    supabase
      .from("skill_categories")
      .select("*")
      .order("display_order", { ascending: true }),
    supabase
      .from("skills")
      .select("*")
      .order("display_order", { ascending: true }),
  ]);

  if (!categories || categories.length === 0) {
    return DEFAULT_SKILL_CATEGORIES;
  }

  const skillsByCat = new Map<string, Skill[]>();
  for (const s of (skills as Skill[] | null) ?? []) {
    const arr = skillsByCat.get(s.category_id) ?? [];
    arr.push(s);
    skillsByCat.set(s.category_id, arr);
  }

  return (categories as SkillCategory[]).map((cat) => ({
    ...cat,
    skills: skillsByCat.get(cat.id) ?? [],
  }));
});

export function buildSkillIconMap(
  categories: SkillCategoryWithSkills[]
): Record<string, string> {
  const map: Record<string, string> = {};
  for (const cat of categories) {
    for (const skill of cat.skills) {
      if (skill.icon_url) {
        map[skill.name.trim().toLowerCase()] = skill.icon_url;
      }
    }
  }
  return map;
}

export async function getPublicProjects(options?: {
  featuredOnly?: boolean;
  limit?: number;
  sortBy?: "order" | "latest";
}): Promise<ProjectWithRelations[]> {
  const supabase = createPublicClient();
  if (!supabase) return [];

  let query = supabase
    .from("projects")
    .select("*")
    .eq("status", "published");

  if (options?.sortBy === "latest") {
    query = query
      .order("created_at", { ascending: false })
      .order("updated_at", { ascending: false });
  } else {
    query = query
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false });
  }

  if (options?.featuredOnly) {
    query = query.eq("is_featured", true);
  }
  if (options?.limit) {
    query = query.limit(options.limit);
  }

  const { data: projects } = await query;
  if (!projects || projects.length === 0) return [];

  const projectIds = projects.map((p) => p.id);
  const [{ data: images }, { data: techs }] = await Promise.all([
    supabase
      .from("project_images")
      .select("*")
      .in("project_id", projectIds)
      .order("display_order", { ascending: true }),
    supabase
      .from("project_technologies")
      .select("*")
      .in("project_id", projectIds)
      .order("display_order", { ascending: true }),
  ]);

  const imgMap = new Map<string, ProjectImage[]>();
  for (const img of (images as ProjectImage[] | null) ?? []) {
    const arr = imgMap.get(img.project_id) ?? [];
    arr.push(img);
    imgMap.set(img.project_id, arr);
  }

  const techMap = new Map<string, ProjectTechnology[]>();
  for (const t of (techs as ProjectTechnology[] | null) ?? []) {
    const arr = techMap.get(t.project_id) ?? [];
    arr.push(t);
    techMap.set(t.project_id, arr);
  }

  return projects.map((p) => ({
    ...p,
    images: imgMap.get(p.id) ?? [],
    technologies: techMap.get(p.id) ?? [],
  })) as ProjectWithRelations[];
}

export async function getPublicProjectBySlug(
  slug: string
): Promise<ProjectWithRelations | null> {
  const supabase = createPublicClient();
  if (!supabase) return null;

  const { data: project } = await supabase
    .from("projects")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (!project) return null;

  const [{ data: images }, { data: techs }] = await Promise.all([
    supabase
      .from("project_images")
      .select("*")
      .eq("project_id", project.id)
      .order("display_order", { ascending: true }),
    supabase
      .from("project_technologies")
      .select("*")
      .eq("project_id", project.id)
      .order("display_order", { ascending: true }),
  ]);

  return {
    ...project,
    images: (images as ProjectImage[] | null) ?? [],
    technologies: (techs as ProjectTechnology[] | null) ?? [],
  } as ProjectWithRelations;
}

export const getPublicExperience = cache(async (): Promise<Experience[]> => {
  const supabase = createPublicClient();
  if (!supabase) return [];

  const { data } = await supabase
    .from("experience")
    .select("*")
    .order("created_at", { ascending: false })
    .order("start_date", { ascending: false });

  return (data as Experience[] | null) ?? [];
});

export const getPublicEducation = cache(async (): Promise<Education[]> => {
  const supabase = createPublicClient();
  if (!supabase) return [];

  const { data } = await supabase
    .from("education")
    .select("*")
    .order("display_order", { ascending: true })
    .order("start_year", { ascending: false });

  return (data as Education[] | null) ?? [];
});

export const getPublicCertifications = cache(async (): Promise<Certification[]> => {
  const supabase = createPublicClient();
  if (!supabase) return [];

  const { data } = await supabase
    .from("certifications")
    .select("*")
    .order("display_order", { ascending: true })
    .order("issue_date", { ascending: false });

  return (data as Certification[] | null) ?? [];
});

export async function getPublicBlogPosts(options?: {
  featuredOnly?: boolean;
  limit?: number;
}): Promise<BlogPostWithRelations[]> {
  const supabase = createPublicClient();
  if (!supabase) return [];

  let query = supabase
    .from("blog_posts")
    .select("*")
    .eq("status", "published")
    .order("published_at", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false });

  if (options?.featuredOnly) {
    query = query.eq("is_featured", true);
  }
  if (options?.limit) {
    query = query.limit(options.limit);
  }

  const { data: posts } = await query;
  if (!posts || posts.length === 0) return [];

  const postIds = posts.map((p) => p.id);
  const [{ data: categories }, { data: postTags }, { data: tags }] =
    await Promise.all([
      supabase.from("blog_categories").select("*"),
      supabase.from("blog_post_tags").select("*").in("post_id", postIds),
      supabase.from("blog_tags").select("*"),
    ]);

  const catMap = new Map<string, BlogCategory>(
    ((categories as BlogCategory[] | null) ?? []).map((c) => [c.id, c])
  );
  const tagMap = new Map<string, BlogTag>(
    ((tags as BlogTag[] | null) ?? []).map((t) => [t.id, t])
  );

  const tagsByPost = new Map<string, BlogTag[]>();
  for (const pt of (postTags as { post_id: string; tag_id: string }[] | null) ??
    []) {
    const tag = tagMap.get(pt.tag_id);
    if (!tag) continue;
    const arr = tagsByPost.get(pt.post_id) ?? [];
    arr.push(tag);
    tagsByPost.set(pt.post_id, arr);
  }

  return posts.map((post) => ({
    ...post,
    category: post.category_id ? catMap.get(post.category_id) ?? null : null,
    tags: tagsByPost.get(post.id) ?? [],
  })) as BlogPostWithRelations[];
}

export async function getPublicBlogPostBySlug(
  slug: string
): Promise<BlogPostWithRelations | null> {
  const supabase = createPublicClient();
  if (!supabase) return null;

  const { data: post } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (!post) return null;

  const [{ data: category }, { data: postTags }] = await Promise.all([
    post.category_id
      ? supabase
          .from("blog_categories")
          .select("*")
          .eq("id", post.category_id)
          .maybeSingle()
      : Promise.resolve({ data: null }),
    supabase
      .from("blog_post_tags")
      .select("tag_id")
      .eq("post_id", post.id),
  ]);

  let tags: BlogTag[] = [];
  const tagIds = (postTags ?? []).map((pt: { tag_id: string }) => pt.tag_id);
  if (tagIds.length > 0) {
    const { data: tagRows } = await supabase
      .from("blog_tags")
      .select("*")
      .in("id", tagIds);
    tags = (tagRows as BlogTag[] | null) ?? [];
  }

  return {
    ...post,
    category: (category as BlogCategory | null) ?? null,
    tags,
  } as BlogPostWithRelations;
}

export async function getPublicBlogCategories(): Promise<BlogCategory[]> {
  const supabase = createPublicClient();
  if (!supabase) return [];

  const { data } = await supabase
    .from("blog_categories")
    .select("*")
    .order("name", { ascending: true });

  return (data as BlogCategory[] | null) ?? [];
}

export async function getPublicSeoMetadata(
  routeKey: string
): Promise<Partial<SeoMetadata>> {
  const fallback = DEFAULT_SEO[routeKey] ?? DEFAULT_SEO.home;
  const supabase = createPublicClient();
  if (!supabase) return fallback;

  const { data } = await supabase
    .from("seo_metadata")
    .select("*")
    .eq("route_key", routeKey)
    .maybeSingle();

  return (data as SeoMetadata | null) ?? fallback;
}
