"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Plus, Trash2, Edit2, Briefcase } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { Experience } from "@/types/database";
import { formatDate } from "@/lib/utils/format";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { SwitchRow } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { LoadingState, EmptyState, Spinner } from "@/components/ui/states";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { FileUploadField } from "@/components/admin/file-upload-field";
import {
  SkillMultiSelect,
  type SelectableSkill,
} from "@/components/admin/skill-multi-select";

const EMPTY_FORM = {
  company: "",
  company_logo_url: null as string | null,
  job_title: "",
  employment_type: "Full-time",
  location: "",
  start_date: "",
  end_date: "",
  is_current: false,
  description: "",
  responsibilities: "",
  technologies: [] as string[],
  achievements: "",
};

export default function AdminExperiencePage() {
  const [items, setItems] = useState<Experience[]>([]);
  const [availableSkills, setAvailableSkills] = useState<SelectableSkill[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const supabase = createClient();
    const [{ data: expData }, { data: catData }, { data: skillData }] =
      await Promise.all([
        supabase
          .from("experience")
          .select("*")
          .order("created_at", { ascending: false })
          .order("start_date", { ascending: false }),
        supabase
          .from("skill_categories")
          .select("id, name, display_order")
          .order("display_order", { ascending: true }),
        supabase
          .from("skills")
          .select("id, name, icon_url, category_id, display_order")
          .order("display_order", { ascending: true }),
      ]);

    const catOrder = new Map<string, { name: string; order: number }>();
    for (const c of catData ?? []) {
      catOrder.set(c.id, { name: c.name, order: c.display_order ?? 0 });
    }

    const mappedSkills: SelectableSkill[] = (skillData ?? [])
      .map((s) => ({
        id: s.id,
        name: s.name,
        icon_url: s.icon_url ?? null,
        category_name: catOrder.get(s.category_id)?.name ?? "Skills",
        _catOrder: catOrder.get(s.category_id)?.order ?? 999,
        _skillOrder: s.display_order ?? 0,
      }))
      .sort((a, b) =>
        a._catOrder !== b._catOrder
          ? a._catOrder - b._catOrder
          : a._skillOrder - b._skillOrder
      )
      .map(({ id, name, icon_url, category_name }) => ({
        id,
        name,
        icon_url,
        category_name,
      }));

    setItems(expData ?? []);
    setAvailableSkills(mappedSkills);
    setLoading(false);
  };

  useEffect(() => {
    void Promise.resolve().then(() => load());
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const supabase = createClient();

    const payload = {
      company: form.company.trim(),
      company_logo_url: form.company_logo_url || null,
      job_title: form.job_title.trim(),
      employment_type: form.employment_type.trim(),
      location: form.location.trim(),
      start_date: form.start_date,
      end_date: form.is_current || !form.end_date ? null : form.end_date,
      is_current: form.is_current,
      description: form.description.trim(),
      responsibilities: form.responsibilities
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      technologies: form.technologies,
      achievements: form.achievements
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
    };

    if (editingId) {
      await supabase.from("experience").update(payload).eq("id", editingId);
    } else {
      await supabase.from("experience").insert({
        ...payload,
        display_order: items.length + 1,
      });
    }

    setForm(EMPTY_FORM);
    setEditingId(null);
    setSaving(false);
    load();
  };

  const startEdit = (item: Experience) => {
    setEditingId(item.id);
    setForm({
      company: item.company,
      company_logo_url: item.company_logo_url ?? null,
      job_title: item.job_title,
      employment_type: item.employment_type,
      location: item.location,
      start_date: item.start_date,
      end_date: item.end_date ?? "",
      is_current: item.is_current,
      description: item.description,
      responsibilities: (item.responsibilities ?? []).join("\n"),
      technologies: item.technologies ?? [],
      achievements: (item.achievements ?? []).join("\n"),
    });
  };

  const handleDelete = async (id: string) => {
    const supabase = createClient();
    await supabase.from("experience").delete().eq("id", id);
    load();
  };

  if (loading) {
    return <LoadingState label="Loading experience..." />;
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-text-primary">
          Experience
        </h1>
        <p className="mt-1 text-[13px] text-text-muted">
          Add and manage your professional roles, responsibilities, and technologies.
        </p>
      </div>

      <Card>
        <form onSubmit={handleSubmit}>
          <CardHeader
            title={editingId ? "Edit Experience" : "Add Experience"}
            description="Record a role, timeline, key responsibilities, and stack."
          />
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Company" htmlFor="exp_company">
                <Input
                  id="exp_company"
                  value={form.company}
                  onChange={(e) =>
                    setForm({ ...form, company: e.target.value })
                  }
                  required
                />
              </Field>
              <Field label="Job Title" htmlFor="exp_title">
                <Input
                  id="exp_title"
                  value={form.job_title}
                  onChange={(e) =>
                    setForm({ ...form, job_title: e.target.value })
                  }
                  required
                />
              </Field>
            </div>

            <Field
              label="Company Logo"
              hint="Upload a PNG, JPG, or WebP company logo (stored in Supabase Storage)."
              optional
            >
              <FileUploadField
                bucket="profile-images"
                value={form.company_logo_url}
                onChange={(url) =>
                  setForm({ ...form, company_logo_url: url })
                }
                label="Upload company logo"
              />
            </Field>

            <div className="grid gap-4 sm:grid-cols-4">
              <Field label="Employment Type" htmlFor="exp_type">
                <Input
                  id="exp_type"
                  value={form.employment_type}
                  onChange={(e) =>
                    setForm({ ...form, employment_type: e.target.value })
                  }
                />
              </Field>
              <Field label="Location" htmlFor="exp_loc" optional>
                <Input
                  id="exp_loc"
                  value={form.location}
                  onChange={(e) =>
                    setForm({ ...form, location: e.target.value })
                  }
                />
              </Field>
              <Field label="Start Date" htmlFor="exp_start">
                <Input
                  id="exp_start"
                  type="date"
                  value={form.start_date}
                  onChange={(e) =>
                    setForm({ ...form, start_date: e.target.value })
                  }
                  required
                />
              </Field>
              <Field label="End Date" htmlFor="exp_end" optional>
                <Input
                  id="exp_end"
                  type="date"
                  disabled={form.is_current}
                  value={form.end_date}
                  onChange={(e) =>
                    setForm({ ...form, end_date: e.target.value })
                  }
                />
              </Field>
            </div>

            <div className="border-y border-border">
              <SwitchRow
                id="exp_current"
                title="I currently work here"
                description="Displays Present instead of an end date on your timeline."
                checked={form.is_current}
                onCheckedChange={(checked) =>
                  setForm({ ...form, is_current: checked })
                }
              />
            </div>

            <Field label="Role Description" htmlFor="exp_desc" optional>
              <Textarea
                id="exp_desc"
                rows={3}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Responsibilities"
                htmlFor="exp_resp"
                hint="One item per line"
                optional
              >
                <Textarea
                  id="exp_resp"
                  rows={4}
                  value={form.responsibilities}
                  onChange={(e) =>
                    setForm({ ...form, responsibilities: e.target.value })
                  }
                />
              </Field>
              <Field
                label="Achievements"
                htmlFor="exp_ach"
                hint="One item per line"
                optional
              >
                <Textarea
                  id="exp_ach"
                  rows={4}
                  value={form.achievements}
                  onChange={(e) =>
                    setForm({ ...form, achievements: e.target.value })
                  }
                />
              </Field>
            </div>

            <Field
              label="Skills & Technologies"
              hint="Select skills from your Skills database."
              optional
            >
              <SkillMultiSelect
                skills={availableSkills}
                selected={form.technologies}
                onChange={(next) =>
                  setForm({ ...form, technologies: next })
                }
              />
            </Field>
          </CardContent>
          <CardFooter>
            {editingId && (
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => {
                  setEditingId(null);
                  setForm(EMPTY_FORM);
                }}
              >
                Cancel
              </Button>
            )}
            <Button type="submit" variant="primary" size="sm" disabled={saving}>
              {saving ? (
                <>
                  <Spinner /> Saving...
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" />
                  {editingId ? "Update Experience" : "Add Experience"}
                </>
              )}
            </Button>
          </CardFooter>
        </form>
      </Card>

      {items.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title="No experience added yet"
          description="Add your first professional role using the form above."
        />
      ) : (
        <Card>
          <CardHeader
            title="Work History"
            description={`${items.length} role${items.length === 1 ? "" : "s"}`}
          />
          <div className="divide-y divide-border">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-center gap-3">
                  {item.company_logo_url && (
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-white p-1 shadow-card">
                      <Image
                        src={item.company_logo_url}
                        alt={`${item.company} logo`}
                        width={40}
                        height={40}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  )}
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold text-text-primary">
                        {item.job_title}
                      </h3>
                      <span className="text-sm font-medium text-accent">
                        @ {item.company}
                      </span>
                      {item.is_current && (
                        <Badge variant="success" dot>
                          Current
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-text-muted">
                      {formatDate(item.start_date)} —{" "}
                      {item.is_current ? "Present" : formatDate(item.end_date)}
                      {item.employment_type ? ` · ${item.employment_type}` : ""}
                      {item.location ? ` · ${item.location}` : ""}
                    </p>
                    {item.technologies && item.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-1">
                        {item.technologies.map((tech) => {
                          const iconUrl = availableSkills.find(
                            (s) =>
                              s.name.trim().toLowerCase() ===
                              tech.trim().toLowerCase()
                          )?.icon_url;
                          return (
                            <span
                              key={tech}
                              className="inline-flex items-center gap-1 rounded border border-border bg-bg-inset px-1.5 py-0.5 font-mono text-[10px] text-text-secondary"
                            >
                              {iconUrl && (
                                <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-sm bg-white p-0.5">
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                    src={iconUrl}
                                    alt=""
                                    aria-hidden="true"
                                    className="h-2.5 w-2.5 object-contain"
                                  />
                                </span>
                              )}
                              <span>{tech}</span>
                            </span>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => startEdit(item)}
                  >
                    <Edit2 className="h-3.5 w-3.5" /> Edit
                  </Button>
                  <Button
                    variant="danger-ghost"
                    size="icon-sm"
                    onClick={() => handleDelete(item.id)}
                    aria-label={`Delete ${item.job_title}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
