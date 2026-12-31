import type {
  ChatbotSettings,
  HeroMetric,
  Profile,
  SeoMetadata,
  SiteSettings,
  SkillCategoryWithSkills,
  SocialLink,
} from "@/types/database";

export const DEFAULT_HERO_METRICS: HeroMetric[] = [
  { label: "Test Cases Executed", value: "0" },
  { label: "Defects Tracked", value: "0" },
  { label: "Automation Scripts Created", value: "0" },
  { label: "API Endpoints Tested", value: "0" },
];

const now = new Date().toISOString();

export const DEFAULT_PROFILE: Profile = {
  id: "default-profile",
  full_name: "Charan",
  professional_title: "SDET / QA Automation Engineer",
  headline: "Building confidence in software, one quality-driven release at a time.",
  about_headline:
    "Quality isn't an afterthought — it's engineered into every release.",
  short_intro:
    "Software Development Engineer in Test focused on resilient end-to-end automation, API reliability, and full-stack web engineering.",
  full_bio:
    "[Placeholder Bio] Update your biography in the Admin CMS under Profile. Share your engineering journey, how you approach software quality, and the full-stack systems you enjoy building.",
  career_interests: "Quality Engineering, Test Architecture, Full-Stack Web Development",
  technical_interests: "Playwright, TypeScript, API Contract Testing, Next.js, CI/CD Pipelines",
  professional_strengths: [
    "End-to-End Test Architecture",
    "API & Integration Testing",
    "Full-Stack TypeScript Development",
    "CI/CD Quality Gates",
  ],
  location: "[Location — Edit in Admin]",
  email: "charan@example.com",
  phone: "",
  availability_status: "Open to SDET & Full-Stack roles",
  profile_image_url: null,
  resume_url: null,
  resume_filename: null,
  resume_updated_at: null,
  contact_heading: "Let's start a conversation",
  contact_description:
    "Have an opportunity, engineering question, or collaboration in mind? Send a message and I'll get back to you.",
  created_at: now,
  updated_at: now,
};

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  id: "default-site-settings",
  site_title: "Charan — SDET & QA Automation Engineer",
  site_description:
    "Personal portfolio of Charan, SDET & QA Automation Engineer with full-stack development expertise.",
  logo_text: "Charan",
  favicon_url: null,
  og_image_url: null,
  footer_copyright: "© 2026 Charan. Crafted with precision.",
  show_blog: true,
  show_certifications: true,
  show_education: true,
  show_hero_image: true,
  show_hero_image_mobile: true,
  show_hero_workflow_mobile: true,
  hero_metrics: DEFAULT_HERO_METRICS,
  created_at: now,
  updated_at: now,
};

export const DEFAULT_CHATBOT_SETTINGS: ChatbotSettings = {
  id: "default-chatbot-settings",
  is_enabled: true,
  enable_bot_animation: true,
  assistant_name: "Charan's Assistant",
  welcome_message:
    "Hi! I'm Charan's portfolio assistant. Feel free to ask me about his experience, skills, projects, and professional background.",
  suggested_questions: [
    "What technologies does Charan work with?",
    "Tell me about his Playwright experience.",
    "What projects has he worked on?",
    "What is his current professional role?",
    "How can I contact him?",
  ],
  accent_label: "Portfolio Assistant",
  created_at: now,
  updated_at: now,
};

export const DEFAULT_SOCIAL_LINKS: SocialLink[] = [
  {
    id: "default-github",
    platform: "GitHub",
    label: "GitHub",
    url: "https://github.com",
    icon_name: "github",
    display_order: 1,
    is_visible: true,
    created_at: now,
    updated_at: now,
  },
  {
    id: "default-linkedin",
    platform: "LinkedIn",
    label: "LinkedIn",
    url: "https://linkedin.com",
    icon_name: "linkedin",
    display_order: 2,
    is_visible: true,
    created_at: now,
    updated_at: now,
  },
];

export const DEFAULT_SKILL_CATEGORIES: SkillCategoryWithSkills[] = [
  {
    id: "cat-automation",
    name: "Automation Testing",
    slug: "automation-testing",
    description: "Browser and end-to-end test automation frameworks",
    display_order: 1,
    created_at: now,
    updated_at: now,
    skills: [
      { id: "sk-pw", category_id: "cat-automation", name: "Playwright", icon_url: null, proficiency_label: null, description: "", display_order: 1, created_at: now, updated_at: now },
      { id: "sk-sel", category_id: "cat-automation", name: "Selenium", icon_url: null, proficiency_label: null, description: "", display_order: 2, created_at: now, updated_at: now },
    ],
  },
  {
    id: "cat-programming",
    name: "Programming",
    slug: "programming",
    description: "Core languages for automation and application development",
    display_order: 2,
    created_at: now,
    updated_at: now,
    skills: [
      { id: "sk-ts", category_id: "cat-programming", name: "TypeScript", icon_url: null, proficiency_label: null, description: "", display_order: 1, created_at: now, updated_at: now },
      { id: "sk-java", category_id: "cat-programming", name: "Java", icon_url: null, proficiency_label: null, description: "", display_order: 2, created_at: now, updated_at: now },
      { id: "sk-js", category_id: "cat-programming", name: "JavaScript", icon_url: null, proficiency_label: null, description: "", display_order: 3, created_at: now, updated_at: now },
    ],
  },
  {
    id: "cat-testing",
    name: "Testing",
    slug: "testing",
    description: "Testing methodologies, API verification, and BDD",
    display_order: 3,
    created_at: now,
    updated_at: now,
    skills: [
      { id: "sk-api", category_id: "cat-testing", name: "API Testing", icon_url: null, proficiency_label: null, description: "", display_order: 1, created_at: now, updated_at: now },
      { id: "sk-manual", category_id: "cat-testing", name: "Manual Testing", icon_url: null, proficiency_label: null, description: "", display_order: 2, created_at: now, updated_at: now },
      { id: "sk-testng", category_id: "cat-testing", name: "TestNG", icon_url: null, proficiency_label: null, description: "", display_order: 3, created_at: now, updated_at: now },
      { id: "sk-cuc", category_id: "cat-testing", name: "Cucumber", icon_url: null, proficiency_label: null, description: "", display_order: 4, created_at: now, updated_at: now },
    ],
  },
  {
    id: "cat-dev",
    name: "Development",
    slug: "development",
    description: "Full-stack web frameworks and runtime environments",
    display_order: 4,
    created_at: now,
    updated_at: now,
    skills: [
      { id: "sk-react", category_id: "cat-dev", name: "React", icon_url: null, proficiency_label: null, description: "", display_order: 1, created_at: now, updated_at: now },
      { id: "sk-next", category_id: "cat-dev", name: "Next.js", icon_url: null, proficiency_label: null, description: "", display_order: 2, created_at: now, updated_at: now },
      { id: "sk-node", category_id: "cat-dev", name: "Node.js", icon_url: null, proficiency_label: null, description: "", display_order: 3, created_at: now, updated_at: now },
      { id: "sk-exp", category_id: "cat-dev", name: "Express.js", icon_url: null, proficiency_label: null, description: "", display_order: 4, created_at: now, updated_at: now },
    ],
  },
  {
    id: "cat-db",
    name: "Database",
    slug: "database",
    description: "Data modeling, querying, and managed backends",
    display_order: 5,
    created_at: now,
    updated_at: now,
    skills: [
      { id: "sk-sql", category_id: "cat-db", name: "SQL", icon_url: null, proficiency_label: null, description: "", display_order: 1, created_at: now, updated_at: now },
      { id: "sk-supa", category_id: "cat-db", name: "Supabase", icon_url: null, proficiency_label: null, description: "", display_order: 2, created_at: now, updated_at: now },
    ],
  },
  {
    id: "cat-tools",
    name: "Tools",
    slug: "tools",
    description: "Version control, editors, and developer tooling",
    display_order: 6,
    created_at: now,
    updated_at: now,
    skills: [
      { id: "sk-git", category_id: "cat-tools", name: "Git", icon_url: null, proficiency_label: null, description: "", display_order: 1, created_at: now, updated_at: now },
      { id: "sk-vscode", category_id: "cat-tools", name: "VS Code", icon_url: null, proficiency_label: null, description: "", display_order: 2, created_at: now, updated_at: now },
    ],
  },
];

export const DEFAULT_SEO: Record<string, Partial<SeoMetadata>> = {
  home: {
    seo_title: "Charan — SDET & QA Automation Engineer",
    meta_description:
      "Personal portfolio of Charan, SDET / QA Automation Engineer & Full-Stack Developer.",
  },
  about: {
    seo_title: "About Charan — SDET & QA Automation Engineer",
    meta_description:
      "Background, engineering philosophy, and technical strengths of Charan.",
  },
  projects: {
    seo_title: "Projects — Charan",
    meta_description:
      "Selected software engineering and test automation projects built by Charan.",
  },
  experience: {
    seo_title: "Experience — Charan",
    meta_description:
      "Professional experience, education, and certifications of Charan.",
  },
  blog: {
    seo_title: "Writing & Notes — Charan",
    meta_description:
      "Articles on Playwright, test architecture, TypeScript, and software engineering.",
  },
  contact: {
    seo_title: "Contact — Charan",
    meta_description:
      "Get in touch with Charan for SDET, QA Automation, or Full-Stack opportunities.",
  },
};
