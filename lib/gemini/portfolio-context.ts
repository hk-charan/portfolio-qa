import { stripHtml } from "@/lib/utils/format";
import {
  getPublicBlogPosts,
  getPublicCertifications,
  getPublicEducation,
  getPublicExperience,
  getPublicProfile,
  getPublicProjects,
  getPublicSkills,
  getPublicSocialLinks,
} from "@/lib/data/portfolio";

export async function buildPortfolioKnowledgeContext(): Promise<string> {
  const [
    profile,
    skills,
    projects,
    experience,
    education,
    certifications,
    blogs,
    socialLinks,
  ] = await Promise.all([
    getPublicProfile(),
    getPublicSkills(),
    getPublicProjects(),
    getPublicExperience(),
    getPublicEducation(),
    getPublicCertifications(),
    getPublicBlogPosts(),
    getPublicSocialLinks(),
  ]);

  const sections: string[] = [];

  sections.push(
    [
      "=== PROFILE ===",
      `Name: ${profile.full_name}`,
      `Title: ${profile.professional_title}`,
      `Headline: ${profile.headline}`,
      `Location: ${profile.location}`,
      `Availability: ${profile.availability_status}`,
      `Public Email: ${profile.email}`,
      `Short Intro: ${profile.short_intro}`,
      `Biography: ${profile.full_bio}`,
      `Career Interests: ${profile.career_interests}`,
      `Technical Interests: ${profile.technical_interests}`,
      `Strengths: ${profile.professional_strengths.join(", ")}`,
    ].join("\n")
  );

  if (skills.length > 0) {
    const skillLines = skills.map(
      (cat) =>
        `- ${cat.name}: ${cat.skills
          .map((s) =>
            s.proficiency_label ? `${s.name} (${s.proficiency_label})` : s.name
          )
          .join(", ")}`
    );
    sections.push(["=== SKILLS ===", ...skillLines].join("\n"));
  }

  if (projects.length > 0) {
    const projLines = projects.map((p) => {
      const cleanDetails = stripHtml(p.full_description || "").slice(0, 1200);
      return [
        `- ${p.title} [${p.category}] (slug: /projects/${p.slug})`,
        `  Summary: ${p.short_description}`,
        cleanDetails ? `  Details: ${cleanDetails}` : "",
        p.technologies.length > 0
          ? `  Technologies: ${p.technologies.map((t) => t.name).join(", ")}`
          : "",
        p.github_url ? `  GitHub: ${p.github_url}` : "",
        p.live_demo_url ? `  Live Demo: ${p.live_demo_url}` : "",
      ]
        .filter(Boolean)
        .join("\n");
    });
    sections.push(["=== PUBLISHED PROJECTS ===", ...projLines].join("\n"));
  } else {
    sections.push("=== PUBLISHED PROJECTS ===\nNo published projects listed yet.");
  }

  if (experience.length > 0) {
    const expLines = experience.map((e) =>
      [
        `- ${e.job_title} at ${e.company} (${e.start_date} to ${
          e.is_current ? "Present" : e.end_date || "N/A"
        })`,
        e.description ? `  Description: ${e.description}` : "",
        e.technologies.length > 0
          ? `  Technologies: ${e.technologies.join(", ")}`
          : "",
      ]
        .filter(Boolean)
        .join("\n")
    );
    sections.push(["=== EXPERIENCE ===", ...expLines].join("\n"));
  } else {
    sections.push("=== EXPERIENCE ===\nNo experience entries listed yet.");
  }

  if (education.length > 0) {
    const eduLines = education.map(
      (ed) =>
        `- ${ed.degree}${ed.specialization ? ` in ${ed.specialization}` : ""} at ${ed.institution} (${ed.start_year}-${ed.graduation_year ?? "Present"})`
    );
    sections.push(["=== EDUCATION ===", ...eduLines].join("\n"));
  }

  if (certifications.length > 0) {
    const certLines = certifications.map(
      (c) => `- ${c.title} by ${c.issuing_organization}`
    );
    sections.push(["=== CERTIFICATIONS ===", ...certLines].join("\n"));
  }

  if (blogs.length > 0) {
    const blogLines = blogs.map(
      (b) => `- "${b.title}" (/blog/${b.slug}): ${b.excerpt}`
    );
    sections.push(["=== PUBLISHED BLOG ARTICLES ===", ...blogLines].join("\n"));
  }

  if (socialLinks.length > 0) {
    const linkLines = socialLinks.map((l) => `- ${l.label}: ${l.url}`);
    sections.push(["=== SOCIAL LINKS ===", ...linkLines].join("\n"));
  }

  return sections.join("\n\n");
}
