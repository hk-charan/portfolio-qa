"use client";

import { useEffect, useState } from "react";
import {
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Edit2,
  Check,
  X,
  Wrench,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { Skill, SkillCategory } from "@/types/database";
import { slugify } from "@/lib/utils/format";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Field } from "@/components/ui/field";
import { Badge } from "@/components/ui/badge";
import { LoadingState, EmptyState } from "@/components/ui/states";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

export default function AdminSkillsPage() {
  const [categories, setCategories] = useState<SkillCategory[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  const [newCatName, setNewCatName] = useState("");
  const [newCatDesc, setNewCatDesc] = useState("");

  const [skillName, setSkillName] = useState("");
  const [skillCatId, setSkillCatId] = useState("");
  const [skillIconUrl, setSkillIconUrl] = useState("");
  const [skillDesc, setSkillDesc] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editIconUrl, setEditIconUrl] = useState("");
  const [editDesc, setEditDesc] = useState("");

  const loadData = async () => {
    const supabase = createClient();
    const [{ data: cats }, { data: sks }] = await Promise.all([
      supabase
        .from("skill_categories")
        .select("*")
        .order("display_order", { ascending: true }),
      supabase
        .from("skills")
        .select("*")
        .order("display_order", { ascending: true }),
    ]);
    setCategories(cats ?? []);
    setSkills(sks ?? []);
    if (cats && cats.length > 0 && !skillCatId) {
      setSkillCatId(cats[0].id);
    }
    setLoading(false);
  };

  useEffect(() => {
    void Promise.resolve().then(() => loadData());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    const supabase = createClient();
    await supabase.from("skill_categories").insert({
      name: newCatName.trim(),
      slug: slugify(newCatName),
      description: newCatDesc.trim(),
      display_order: categories.length + 1,
    });
    setNewCatName("");
    setNewCatDesc("");
    loadData();
  };

  const deleteCategory = async (id: string) => {
    const supabase = createClient();
    await supabase.from("skill_categories").delete().eq("id", id);
    loadData();
  };

  const addSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!skillName.trim() || !skillCatId) return;
    const supabase = createClient();
    const catSkills = skills.filter((s) => s.category_id === skillCatId);
    await supabase.from("skills").insert({
      category_id: skillCatId,
      name: skillName.trim(),
      icon_url: skillIconUrl.trim() || null,
      description: skillDesc.trim(),
      display_order: catSkills.length + 1,
    });
    setSkillName("");
    setSkillIconUrl("");
    setSkillDesc("");
    loadData();
  };

  const startEditSkill = (sk: Skill) => {
    setEditingId(sk.id);
    setEditName(sk.name);
    setEditIconUrl(sk.icon_url ?? "");
    setEditDesc(sk.description ?? "");
  };

  const saveEditSkill = async (id: string) => {
    if (!editName.trim()) return;
    const supabase = createClient();
    await supabase
      .from("skills")
      .update({
        name: editName.trim(),
        icon_url: editIconUrl.trim() || null,
        description: editDesc.trim(),
      })
      .eq("id", id);
    setEditingId(null);
    loadData();
  };

  const deleteSkill = async (id: string) => {
    const supabase = createClient();
    await supabase.from("skills").delete().eq("id", id);
    loadData();
  };

  const moveSkill = async (skill: Skill, dir: -1 | 1) => {
    const catSkills = skills.filter((s) => s.category_id === skill.category_id);
    const idx = catSkills.findIndex((s) => s.id === skill.id);
    const swap = catSkills[idx + dir];
    if (!swap) return;
    const supabase = createClient();
    await Promise.all([
      supabase
        .from("skills")
        .update({ display_order: swap.display_order })
        .eq("id", skill.id),
      supabase
        .from("skills")
        .update({ display_order: skill.display_order })
        .eq("id", swap.id),
    ]);
    loadData();
  };

  if (loading) {
    return <LoadingState label="Loading skills..." />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-text-primary">
          Skills
        </h1>
        <p className="mt-1 text-[13px] text-text-muted">
          Organize skill categories, add icon URLs, and reorder skills.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 items-start">
        {/* Add Category */}
        <Card>
          <form onSubmit={addCategory}>
            <CardHeader
              title="Add Skill Category"
              description="Group related tools and technologies into a section."
            />
            <CardContent className="space-y-4">
              <Field label="Category Name" htmlFor="cat_name">
                <Input
                  id="cat_name"
                  placeholder="e.g. Automation Testing"
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  required
                />
              </Field>
              <Field label="Description" htmlFor="cat_desc" optional>
                <Input
                  id="cat_desc"
                  placeholder="Brief summary of this skill group"
                  value={newCatDesc}
                  onChange={(e) => setNewCatDesc(e.target.value)}
                />
              </Field>
            </CardContent>
            <CardFooter hint="Categories appear in the order added.">
              <Button type="submit" variant="primary" size="sm">
                <Plus className="h-3.5 w-3.5" /> Add Category
              </Button>
            </CardFooter>
          </form>
        </Card>

        {/* Add Skill */}
        <Card>
          <form onSubmit={addSkill}>
            <CardHeader
              title="Add Skill"
              description="Add an individual skill to a category."
            />
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Category" htmlFor="skill_cat">
                  <Select
                    id="skill_cat"
                    value={skillCatId}
                    onChange={(e) => setSkillCatId(e.target.value)}
                    disabled={categories.length === 0}
                  >
                    {categories.length === 0 ? (
                      <option value="">Create a category first</option>
                    ) : (
                      categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))
                    )}
                  </Select>
                </Field>
                <Field label="Skill Name" htmlFor="skill_name">
                  <Input
                    id="skill_name"
                    placeholder="e.g. Playwright"
                    value={skillName}
                    onChange={(e) => setSkillName(e.target.value)}
                    required
                  />
                </Field>
              </div>

              <Field label="Icon URL (SVG / PNG)" htmlFor="skill_icon_url" optional>
                <Input
                  id="skill_icon_url"
                  type="url"
                  placeholder="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/playwright/playwright-original.svg"
                  value={skillIconUrl}
                  onChange={(e) => setSkillIconUrl(e.target.value)}
                />
              </Field>

              <Field label="Short Note" htmlFor="skill_desc" optional>
                <Input
                  id="skill_desc"
                  placeholder="Hover note"
                  value={skillDesc}
                  onChange={(e) => setSkillDesc(e.target.value)}
                />
              </Field>
            </CardContent>
            <CardFooter>
              <Button
                type="submit"
                variant="primary"
                size="sm"
                disabled={categories.length === 0}
              >
                <Plus className="h-3.5 w-3.5" /> Add Skill
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>

      {/* Category Lists */}
      {categories.length === 0 ? (
        <EmptyState
          icon={Wrench}
          title="No skill categories yet"
          description="Create your first skill category above to start adding skills."
        />
      ) : (
        <div className="space-y-4">
          {categories.map((cat) => {
            const catSkills = skills.filter((s) => s.category_id === cat.id);
            return (
              <Card key={cat.id}>
                <CardHeader
                  title={
                    <span className="inline-flex items-center gap-2">
                      <span>{cat.name}</span>
                      <Badge variant="default">{catSkills.length}</Badge>
                    </span>
                  }
                  description={cat.description || undefined}
                  actions={
                    <Button
                      variant="danger-ghost"
                      size="sm"
                      onClick={() => deleteCategory(cat.id)}
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Delete Category
                    </Button>
                  }
                />

                {catSkills.length === 0 ? (
                  <p className="px-5 py-6 text-[13px] text-text-muted">
                    No skills in this category yet.
                  </p>
                ) : (
                  <div className="divide-y divide-border">
                    {catSkills.map((sk, idx) => (
                      <div key={sk.id} className="px-5 py-3 text-sm">
                        {editingId === sk.id ? (
                          <div className="space-y-3 rounded-lg bg-bg-secondary/60 p-3.5">
                            <div className="grid gap-3 sm:grid-cols-2">
                              <Field label="Skill Name" htmlFor={`edit_name_${sk.id}`}>
                                <Input
                                  id={`edit_name_${sk.id}`}
                                  value={editName}
                                  onChange={(e) => setEditName(e.target.value)}
                                  placeholder="Skill name"
                                />
                              </Field>
                              <Field
                                label="Icon URL"
                                htmlFor={`edit_icon_${sk.id}`}
                                optional
                              >
                                <Input
                                  id={`edit_icon_${sk.id}`}
                                  value={editIconUrl}
                                  onChange={(e) => setEditIconUrl(e.target.value)}
                                  placeholder="Icon URL (https://...)"
                                />
                              </Field>
                            </div>
                            <Field
                              label="Short Note"
                              htmlFor={`edit_desc_${sk.id}`}
                              optional
                            >
                              <Input
                                id={`edit_desc_${sk.id}`}
                                value={editDesc}
                                onChange={(e) => setEditDesc(e.target.value)}
                                placeholder="Short note"
                              />
                            </Field>
                            <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                              <div className="flex gap-2">
                                <Button
                                  type="button"
                                  variant="secondary"
                                  size="sm"
                                  onClick={() => setEditingId(null)}
                                >
                                  <X className="h-3.5 w-3.5" /> Cancel
                                </Button>
                                <Button
                                  type="button"
                                  variant="primary"
                                  size="sm"
                                  onClick={() => saveEditSkill(sk.id)}
                                >
                                  <Check className="h-3.5 w-3.5" /> Save
                                </Button>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                              {sk.icon_url ? (
                                /* eslint-disable-next-line @next/next/no-img-element */
                                <img
                                  src={sk.icon_url}
                                  alt=""
                                  className="h-5 w-5 shrink-0 object-contain"
                                />
                              ) : (
                                <span className="h-2 w-2 rounded-full bg-border-strong shrink-0" />
                              )}
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-medium text-text-primary">
                                    {sk.name}
                                  </span>
                                </div>
                                {sk.description && (
                                  <p className="text-xs text-text-muted truncate">
                                    {sk.description}
                                  </p>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon-sm"
                                onClick={() => startEditSkill(sk)}
                                aria-label={`Edit ${sk.name}`}
                              >
                                <Edit2 className="h-3.5 w-3.5" />
                              </Button>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon-sm"
                                disabled={idx === 0}
                                onClick={() => moveSkill(sk, -1)}
                                aria-label="Move up"
                              >
                                <ArrowUp className="h-3.5 w-3.5" />
                              </Button>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon-sm"
                                disabled={idx === catSkills.length - 1}
                                onClick={() => moveSkill(sk, 1)}
                                aria-label="Move down"
                              >
                                <ArrowDown className="h-3.5 w-3.5" />
                              </Button>
                              <Button
                                type="button"
                                variant="danger-ghost"
                                size="icon-sm"
                                onClick={() => deleteSkill(sk.id)}
                                aria-label={`Delete ${sk.name}`}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
