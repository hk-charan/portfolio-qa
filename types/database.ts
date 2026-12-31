export type ContentStatus = "draft" | "published" | "archived";

export interface Profile {
  id: string;
  full_name: string;
  professional_title: string;
  headline: string;
  about_headline?: string;
  short_intro: string;
  full_bio: string;
  career_interests: string;
  technical_interests: string;
  professional_strengths: string[];
  location: string;
  email: string;
  phone: string;
  availability_status: string;
  profile_image_url: string | null;
  resume_url: string | null;
  resume_filename: string | null;
  resume_updated_at: string | null;
  contact_heading: string;
  contact_description: string;
  email_reply_subject?: string;
  email_reply_heading?: string;
  email_reply_body?: string;
  email_reply_signature?: string;
  created_at: string;
  updated_at: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface Skill {
  id: string;
  category_id: string;
  name: string;
  icon_url: string | null;
  proficiency_label: string | null;
  description: string;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface SkillCategoryWithSkills extends SkillCategory {
  skills: Skill[];
}

export interface ProjectExternalLink {
  label: string;
  url: string;
}

export interface ProjectImage {
  id: string;
  project_id: string;
  image_url: string;
  caption: string;
  alt_text: string;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface ProjectTechnology {
  id: string;
  project_id: string;
  name: string;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  full_description: string;
  category: string;
  cover_image_url: string | null;
  github_url: string | null;
  live_demo_url: string | null;
  external_links: ProjectExternalLink[];
  is_featured: boolean;
  status: ContentStatus;
  display_order: number;
  seo_title: string | null;
  seo_description: string | null;
  og_image_url: string | null;
  view_count: number;
  created_at: string;
  updated_at: string;
}

export interface ProjectWithRelations extends Project {
  images: ProjectImage[];
  technologies: ProjectTechnology[];
}

export interface Experience {
  id: string;
  company: string;
  company_logo_url?: string | null;
  job_title: string;
  employment_type: string;
  location: string;
  start_date: string;
  end_date: string | null;
  is_current: boolean;
  description: string;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  specialization: string;
  start_year: number;
  graduation_year: number | null;
  grade: string;
  description: string;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface Certification {
  id: string;
  title: string;
  issuing_organization: string;
  provider_logo_url?: string | null;
  show_on_home?: boolean;
  issue_date: string | null;
  expiration_date: string | null;
  credential_id: string;
  credential_url: string | null;
  certificate_file_url: string | null;
  description: string;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  created_at: string;
  updated_at: string;
}

export interface BlogTag {
  id: string;
  name: string;
  slug: string;
  created_at: string;
  updated_at: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image_url: string | null;
  category_id: string | null;
  reading_time_minutes: number;
  is_featured: boolean;
  status: ContentStatus;
  published_at: string | null;
  seo_title: string | null;
  seo_description: string | null;
  og_image_url: string | null;
  canonical_url: string | null;
  view_count: number;
  created_at: string;
  updated_at: string;
}

export interface BlogPostWithRelations extends BlogPost {
  category: BlogCategory | null;
  tags: BlogTag[];
}

export interface SocialLink {
  id: string;
  platform: string;
  label: string;
  url: string;
  icon_name: string;
  display_order: number;
  is_visible: boolean;
  created_at: string;
  updated_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  is_replied: boolean;
  notification_email_sent: boolean;
  acknowledgement_email_sent: boolean;
  email_error: string | null;
  created_at: string;
  updated_at: string;
}

export interface HeroMetric {
  label: string;
  value: string;
}

export interface SiteSettings {
  id: string;
  site_title: string;
  site_description: string;
  logo_text: string;
  favicon_url: string | null;
  og_image_url: string | null;
  footer_copyright: string;
  show_blog: boolean;
  show_certifications: boolean;
  show_education: boolean;
  show_hero_image: boolean;
  show_hero_image_mobile: boolean;
  show_hero_workflow_mobile: boolean;
  hero_metrics: HeroMetric[];
  created_at: string;
  updated_at: string;
}

export interface ChatbotSettings {
  id: string;
  is_enabled: boolean;
  enable_bot_animation?: boolean;
  assistant_name: string;
  welcome_message: string;
  suggested_questions: string[];
  accent_label: string;
  created_at: string;
  updated_at: string;
}

export interface SeoMetadata {
  id: string;
  route_key: string;
  page_label: string;
  seo_title: string;
  meta_description: string;
  canonical_url: string | null;
  og_title: string | null;
  og_description: string | null;
  og_image_url: string | null;
  structured_data: Record<string, unknown> | null;
  created_at: string;
  updated_at: string;
}

export interface VisitorSession {
  id: string;
  session_token: string;
  first_path: string;
  referrer: string | null;
  user_agent_family: string | null;
  created_at: string;
  last_seen_at: string;
}

export interface PageView {
  id: string;
  session_id: string | null;
  path: string;
  entity_type: "page" | "project" | "blog" | null;
  entity_slug: string | null;
  referrer: string | null;
  created_at: string;
}
