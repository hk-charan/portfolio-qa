import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email must be 160 characters or fewer."),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a subject (at least 3 characters).")
    .max(160, "Subject must be 160 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Please enter a message (at least 10 characters).")
    .max(4000, "Message must be 4000 characters or fewer."),
  website: z.string().max(0).optional(), // Honeypot field
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const chatbotRequestSchema = z.object({
  message: z
    .string()
    .trim()
    .min(1, "Please enter a question.")
    .max(600, "Question must be 600 characters or fewer."),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().max(1500),
      })
    )
    .max(12)
    .optional()
    .default([]),
});

export const profileSchema = z.object({
  full_name: z.string().trim().min(1, "Full name is required").max(120),
  professional_title: z.string().trim().min(1, "Professional title is required").max(160),
  headline: z.string().trim().min(1, "Headline is required").max(240),
  about_headline: z.string().trim().max(240).default(""),
  short_intro: z.string().trim().max(500).default(""),
  full_bio: z.string().trim().max(6000).default(""),
  career_interests: z.string().trim().max(1000).default(""),
  technical_interests: z.string().trim().max(1000).default(""),
  professional_strengths: z.array(z.string().trim()).default([]),
  location: z.string().trim().max(120).default(""),
  email: z.string().trim().email("Invalid email").or(z.literal("")).default(""),
  phone: z.string().trim().max(40).default(""),
  availability_status: z.string().trim().max(120).default(""),
  profile_image_url: z.string().nullable().optional(),
  contact_heading: z.string().trim().max(160).default("Get in touch"),
  contact_description: z.string().trim().max(500).default(""),
});

export const projectSchema = z.object({
  title: z.string().trim().min(2, "Title is required").max(160),
  slug: z.string().trim().min(2, "Slug is required").max(160),
  short_description: z.string().trim().max(400).default(""),
  full_description: z.string().trim().max(10000).default(""),
  category: z.string().trim().max(80).default("Engineering"),
  cover_image_url: z.string().nullable().optional(),
  github_url: z.string().trim().url("Invalid GitHub URL").nullable().or(z.literal("")).optional(),
  live_demo_url: z.string().trim().url("Invalid Live Demo URL").nullable().or(z.literal("")).optional(),
  external_links: z
    .array(z.object({ label: z.string().trim().min(1), url: z.string().trim().url() }))
    .default([]),
  is_featured: z.boolean().default(false),
  status: z.enum(["draft", "published", "archived"]).default("draft"),
  display_order: z.number().int().min(0).default(0),
  seo_title: z.string().trim().max(160).nullable().optional(),
  seo_description: z.string().trim().max(320).nullable().optional(),
  og_image_url: z.string().nullable().optional(),
});

export const blogPostSchema = z.object({
  title: z.string().trim().min(2, "Title is required").max(200),
  slug: z.string().trim().min(2, "Slug is required").max(200),
  excerpt: z.string().trim().max(500).default(""),
  content: z.string().trim().default(""),
  cover_image_url: z.string().nullable().optional(),
  category_id: z.string().uuid().nullable().optional(),
  is_featured: z.boolean().default(false),
  status: z.enum(["draft", "published", "archived"]).default("draft"),
  published_at: z.string().nullable().optional(),
  seo_title: z.string().trim().max(160).nullable().optional(),
  seo_description: z.string().trim().max(320).nullable().optional(),
  og_image_url: z.string().nullable().optional(),
  canonical_url: z.string().trim().nullable().optional(),
});

export const analyticsEventSchema = z.object({
  path: z.string().trim().min(1).max(300),
  entity_type: z.enum(["page", "project", "blog"]).default("page"),
  entity_slug: z.string().trim().max(200).nullable().optional(),
  referrer: z.string().trim().max(500).nullable().optional(),
  session_token: z.string().trim().min(8).max(120),
});

export const adminAiAssistSchema = z.object({
  mode: z.enum(["outline", "polish", "expand", "grammar", "custom"]),
  contentType: z.enum(["project", "blog"]),
  title: z.string().trim().max(200).optional().default(""),
  category: z.string().trim().max(120).optional().default(""),
  summary: z.string().trim().max(1000).optional().default(""),
  technologies: z.string().trim().max(400).optional().default(""),
  currentHtml: z.string().max(30000).optional().default(""),
  customInstruction: z.string().trim().max(600).optional().default(""),
});
