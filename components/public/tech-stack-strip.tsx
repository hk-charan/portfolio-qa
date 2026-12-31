import type { SkillCategoryWithSkills } from "@/types/database";

export function TechStackStrip({
  categories,
}: {
  categories: SkillCategoryWithSkills[];
}) {
  const skills = categories.flatMap((c) => c.skills);
  if (skills.length === 0) return null;

  const loopSkills = [...skills, ...skills];

  return (
    <div className="relative overflow-hidden border-b border-border bg-bg-secondary/60 py-4">
      <div className="animate-marquee items-center gap-4">
        {loopSkills.map((skill, idx) => (
          <span
            key={`${skill.id}-${idx}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-bg-elevated px-4 py-1.5 text-xs font-semibold text-text-primary shadow-2xs transition-colors hover:border-accent"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {skill.name}
          </span>
        ))}
      </div>
    </div>
  );
}
