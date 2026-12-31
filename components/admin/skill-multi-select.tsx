"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search, X } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface SelectableSkill {
  id: string;
  name: string;
  icon_url?: string | null;
  category_name?: string;
}

export function SkillMultiSelect({
  skills,
  selected,
  onChange,
}: {
  skills: SelectableSkill[];
  selected: string[];
  onChange: (next: string[]) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  const iconByName = useMemo(() => {
    const map = new Map<string, string>();
    for (const s of skills) {
      if (s.icon_url) {
        map.set(s.name.trim().toLowerCase(), s.icon_url);
      }
    }
    return map;
  }, [skills]);

  const selectedLower = useMemo(
    () => new Set(selected.map((s) => s.trim().toLowerCase())),
    [selected]
  );

  const groupedSkills = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? skills.filter(
          (s) =>
            s.name.toLowerCase().includes(q) ||
            (s.category_name ?? "").toLowerCase().includes(q)
        )
      : skills;

    const groups = new Map<string, SelectableSkill[]>();
    for (const skill of filtered) {
      const key = skill.category_name || "Skills";
      const arr = groups.get(key) ?? [];
      arr.push(skill);
      groups.set(key, arr);
    }
    return Array.from(groups.entries());
  }, [skills, query]);

  const toggleSkill = (name: string) => {
    const target = name.trim().toLowerCase();
    const exists = selected.some((s) => s.trim().toLowerCase() === target);
    if (exists) {
      onChange(selected.filter((s) => s.trim().toLowerCase() !== target));
    } else {
      onChange([...selected, name]);
    }
  };

  const removeSkill = (name: string) => {
    const target = name.trim().toLowerCase();
    onChange(selected.filter((s) => s.trim().toLowerCase() !== target));
  };

  return (
    <div ref={containerRef} className="space-y-2.5">
      {/* Selected skill chips */}
      {selected.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          {selected.map((name) => {
            const iconUrl = iconByName.get(name.trim().toLowerCase());
            return (
              <span
                key={name}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-bg-inset px-2 py-1 text-xs font-medium text-text-primary shadow-card"
              >
                {iconUrl ? (
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded bg-white p-0.5 ring-1 ring-border/70 dark:bg-white/95">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={iconUrl}
                      alt=""
                      aria-hidden="true"
                      className="h-3 w-3 object-contain"
                    />
                  </span>
                ) : (
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded bg-accent-soft font-mono text-[8px] font-bold uppercase text-accent">
                    {name.slice(0, 2)}
                  </span>
                )}
                <span>{name}</span>
                <button
                  type="button"
                  onClick={() => removeSkill(name)}
                  aria-label={`Remove ${name}`}
                  className="ml-0.5 inline-flex h-4 w-4 cursor-pointer items-center justify-center rounded text-text-muted transition-colors hover:bg-danger-soft hover:text-danger"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            );
          })}

          <button
            type="button"
            onClick={() => onChange([])}
            className="ml-1 cursor-pointer rounded-md px-2 py-1 text-[11px] font-medium text-text-muted transition-colors hover:bg-bg-inset hover:text-text-primary"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Dropdown Trigger */}
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-haspopup="listbox"
          className={cn(
            "flex h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-lg border border-border bg-bg-elevated px-3 text-sm text-text-primary shadow-card transition-colors hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
            open && "border-accent ring-2 ring-accent/20"
          )}
        >
          <span
            className={cn(
              "truncate",
              selected.length === 0 ? "text-text-muted" : "font-medium"
            )}
          >
            {selected.length === 0
              ? "Select skills from database..."
              : `${selected.length} skill${selected.length === 1 ? "" : "s"} selected`}
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 shrink-0 text-text-muted transition-transform duration-150",
              open && "rotate-180"
            )}
          />
        </button>

        {/* Checkbox Dropdown Menu */}
        {open && (
          <div className="absolute left-0 right-0 top-11 z-40 overflow-hidden rounded-xl border border-border-strong bg-bg-elevated shadow-pop">
            {/* Search bar */}
            <div className="border-b border-border bg-bg-secondary/60 p-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-text-muted" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search skills or category..."
                  aria-label="Search skills"
                  className="h-8 w-full rounded-md border border-border bg-bg-elevated pl-8 pr-3 text-xs text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
              </div>
            </div>

            {/* Grouped Checkbox Rows */}
            <div
              role="listbox"
              aria-multiselectable="true"
              className="scroll-thin max-h-64 overflow-y-auto p-2"
            >
              {groupedSkills.length === 0 ? (
                <p className="px-3 py-6 text-center text-xs text-text-muted">
                  {skills.length === 0
                    ? "No skills found. Add skills in Admin → Skills first."
                    : "No matching skills."}
                </p>
              ) : (
                groupedSkills.map(([categoryName, categorySkills]) => (
                  <div key={categoryName} className="mb-2 last:mb-0">
                    <p className="px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-text-muted">
                      {categoryName}
                    </p>
                    <div className="space-y-0.5">
                      {categorySkills.map((skill) => {
                        const checked = selectedLower.has(
                          skill.name.trim().toLowerCase()
                        );
                        return (
                          <button
                            key={skill.id}
                            type="button"
                            role="option"
                            aria-selected={checked}
                            onClick={() => toggleSkill(skill.name)}
                            className={cn(
                              "flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs transition-colors",
                              checked
                                ? "bg-accent-soft text-text-primary"
                                : "text-text-secondary hover:bg-bg-inset hover:text-text-primary"
                            )}
                          >
                            {/* Custom Emerald Checkbox */}
                            <span
                              aria-hidden="true"
                              className={cn(
                                "flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors",
                                checked
                                  ? "border-accent bg-accent text-accent-fg"
                                  : "border-border-strong bg-bg-elevated"
                              )}
                            >
                              {checked && <Check className="h-3 w-3 stroke-[3]" />}
                            </span>

                            {/* Skill Icon or Monogram */}
                            {skill.icon_url ? (
                              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-white p-0.5 ring-1 ring-border/70 dark:bg-white/95">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={skill.icon_url}
                                  alt=""
                                  aria-hidden="true"
                                  className="h-3.5 w-3.5 object-contain"
                                />
                              </span>
                            ) : (
                              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded border border-border bg-bg-inset font-mono text-[9px] font-bold uppercase text-accent">
                                {skill.name.slice(0, 2)}
                              </span>
                            )}

                            <span className="truncate font-medium">
                              {skill.name}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
