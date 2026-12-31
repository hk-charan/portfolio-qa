"use client";

import { useEffect, useState } from "react";
import {
  Plus,
  Trash2,
  Edit2,
  ArrowUp,
  ArrowDown,
  Star,
  FolderGit2,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { ProjectWithRelations } from "@/types/database";
import { slugify } from "@/lib/utils/format";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Field } from "@/components/ui/field";
import { SwitchRow } from "@/components/ui/switch";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { LoadingState, EmptyState, Spinner } from "@/components/ui/states";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { FileUploadField } from "@/components/admin/file-upload-field";
import { TipTapEditor } from "@/components/admin/tiptap-editor";

interface GalleryDraftImage {
  image_url: string;
  caption: string;
  alt_text: string;
}

const EMPTY_PROJECT = {
  title: "",
  slug: "",
  short_description: "",
  full_description: "",
  category: "Automation & QA",
  cover_image_url: null as string | null,
  technologiesText: "",
  github_url: "",
  live_demo_url: "",
  is_featured: false,
  status: "draft" as "draft" | "published" | "archived",
  seo_title: "",
  seo_description: "",
};

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<ProjectWithRelations[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_PROJECT);
  const [gallery, setGallery] = useState<GalleryDraftImage[]>([]);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const supabase = createClient();
    const { data: projs } = await supabase
      .from("projects")
      .select("*")
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false });

    const list = projs ?? [];
    if (list.length === 0) {
      setProjects([]);
      setLoading(false);
      return;
    }

    const ids = list.map((p) => p.id);
    const [{ data: imgs }, { data: techs }] = await Promise.all([
      supabase
        .from("project_images")
        .select("*")
        .in("project_id", ids)
        .order("display_order", { ascending: true }),
      supabase
        .from("project_technologies")
        .select("*")
        .in("project_id", ids)
        .order("display_order", { ascending: true }),
    ]);

    setProjects(
      list.map((p) => ({
        ...p,
        images: (imgs ?? []).filter((i) => i.project_id === p.id),
        technologies: (techs ?? []).filter((t) => t.project_id === p.id),
      }))
    );
    setLoading(false);
  };

  useEffect(() => {
    void Promise.resolve().then(() => load());
  }, []);

  const startCreate = () => {
    setEditingId(null);
    setForm(EMPTY_PROJECT);
    setGallery([]);
    setShowForm(true);
  };

  const startEdit = (p: ProjectWithRelations) => {
    setEditingId(p.id);
    setForm({
      title: p.title,
      slug: p.slug,
      short_description: p.short_description,
      full_description: p.full_description,
      category: p.category,
      cover_image_url: p.cover_image_url,
      technologiesText: p.technologies.map((t) => t.name).join(", "),
      github_url: p.github_url ?? "",
      live_demo_url: p.live_demo_url ?? "",
      is_featured: p.is_featured,
      status: p.status,
      seo_title: p.seo_title ?? "",
      seo_description: p.seo_description ?? "",
    });
    setGallery(
      p.images.map((i) => ({
        image_url: i.image_url,
        caption: i.caption,
        alt_text: i.alt_text,
      }))
    );
    setShowForm(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const supabase = createClient();

    const payload = {
      title: form.title.trim(),
      slug: (form.slug || slugify(form.title)).trim(),
      short_description: form.short_description.trim(),
      full_description: form.full_description.trim(),
      category: form.category.trim(),
      cover_image_url: form.cover_image_url,
      github_url: form.github_url.trim() || null,
      live_demo_url: form.live_demo_url.trim() || null,
      is_featured: form.is_featured,
      status: form.status,
      seo_title: form.seo_title.trim() || null,
      seo_description: form.seo_description.trim() || null,
    };

    let projectId = editingId;
    if (editingId) {
      await supabase.from("projects").update(payload).eq("id", editingId);
    } else {
      const { data } = await supabase
        .from("projects")
        .insert({ ...payload, display_order: projects.length + 1 })
        .select("id")
        .single();
      projectId = data?.id ?? null;
    }

    if (projectId) {
      await supabase
        .from("project_technologies")
        .delete()
        .eq("project_id", projectId);

      const techs = form.technologiesText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      if (techs.length > 0) {
        await supabase.from("project_technologies").insert(
          techs.map((name, idx) => ({
            project_id: projectId,
            name,
            display_order: idx + 1,
          }))
        );
      }

      await supabase
        .from("project_images")
        .delete()
        .eq("project_id", projectId);
      if (gallery.length > 0) {
        await supabase.from("project_images").insert(
          gallery.map((g, idx) => ({
            project_id: projectId,
            image_url: g.image_url,
            caption: g.caption,
            alt_text: g.alt_text,
            display_order: idx + 1,
          }))
        );
      }
    }

    setSaving(false);
    setShowForm(false);
    setEditingId(null);
    load();
  };

  const deleteProject = async (id: string) => {
    const supabase = createClient();
    await supabase.from("projects").delete().eq("id", id);
    load();
  };

  const togglePublish = async (p: ProjectWithRelations) => {
    const next = p.status === "published" ? "draft" : "published";
    const supabase = createClient();
    await supabase.from("projects").update({ status: next }).eq("id", p.id);
    load();
  };

  const moveGalleryImage = (idx: number, dir: -1 | 1) => {
    const next = [...gallery];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    setGallery(next);
  };

  if (loading) {
    return <LoadingState label="Loading projects..." />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-text-primary">
            Projects
          </h1>
          <p className="mt-1 text-[13px] text-text-muted">
            Create, edit, publish, and manage project galleries and technical case studies.
          </p>
        </div>
        {!showForm && (
          <Button variant="accent" onClick={startCreate}>
            <Plus className="h-4 w-4" /> New Project
          </Button>
        )}
      </div>

      {showForm && (
        <Card>
          <form onSubmit={handleSave}>
            <CardHeader
              title={editingId ? "Edit Project" : "New Project"}
              description="Configure case study copy, media gallery, stack, and visibility."
              actions={
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </Button>
              }
            />
            <CardContent className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Project Title" htmlFor="proj_title">
                  <Input
                    id="proj_title"
                    value={form.title}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        title: e.target.value,
                        slug: editingId ? form.slug : slugify(e.target.value),
                      })
                    }
                    required
                  />
                </Field>
                <Field label="Slug" htmlFor="proj_slug">
                  <Input
                    id="proj_slug"
                    value={form.slug}
                    onChange={(e) =>
                      setForm({ ...form, slug: e.target.value })
                    }
                    required
                  />
                </Field>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Category" htmlFor="proj_cat">
                  <Input
                    id="proj_cat"
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                  />
                </Field>
                <Field label="Status" htmlFor="proj_status">
                  <Select
                    id="proj_status"
                    value={form.status}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        status: e.target.value as
                          | "draft"
                          | "published"
                          | "archived",
                      })
                    }
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                  </Select>
                </Field>
              </div>

              <div className="border-y border-border">
                <SwitchRow
                  id="proj_featured"
                  title="Featured on Homepage"
                  description="Pin this project to the primary homepage showcase."
                  checked={form.is_featured}
                  onCheckedChange={(checked) =>
                    setForm({ ...form, is_featured: checked })
                  }
                />
              </div>

              <Field label="Short Description" htmlFor="proj_short">
                <Textarea
                  id="proj_short"
                  rows={2}
                  value={form.short_description}
                  onChange={(e) =>
                    setForm({ ...form, short_description: e.target.value })
                  }
                />
              </Field>

              <Field
                label="Case Study Content"
                hint="Use headings, lists, code blocks, inline images, or AI Assist to structure this project your way."
              >
                <TipTapEditor
                  key={editingId ?? "new-project"}
                  value={form.full_description}
                  onChange={(html) =>
                    setForm((f) => ({ ...f, full_description: html }))
                  }
                  imageBucket="project-images"
                  placeholder="Write your project case study with custom sections..."
                  aiContext={{
                    contentType: "project",
                    title: form.title,
                    category: form.category,
                    summary: form.short_description,
                    technologies: form.technologiesText,
                  }}
                />
              </Field>

              <Field label="Cover Image" optional>
                <FileUploadField
                  bucket="project-images"
                  value={form.cover_image_url}
                  onChange={(url) =>
                    setForm({ ...form, cover_image_url: url })
                  }
                  label="Upload cover image"
                />
              </Field>

              {/* Multi-image gallery */}
              <Field
                label="Project Gallery Screenshots (Ordered)"
                hint="Upload screenshots and reorder them for the case study gallery."
                optional
              >
                <div className="space-y-3 rounded-lg border border-border bg-bg-secondary/40 p-4">
                  <FileUploadField
                    bucket="project-images"
                    value={null}
                    onChange={(url) => {
                      if (url) {
                        setGallery((g) => [
                          ...g,
                          {
                            image_url: url,
                            caption: "",
                            alt_text: form.title,
                          },
                        ]);
                      }
                    }}
                    label="Add screenshot to gallery"
                  />

                  {gallery.length > 0 && (
                    <div className="divide-y divide-border rounded-lg border border-border bg-bg-elevated">
                      {gallery.map((img, idx) => (
                        <div
                          key={`${img.image_url}-${idx}`}
                          className="flex flex-wrap items-center gap-3 px-3 py-2.5 text-xs"
                        >
                          <span className="font-mono text-text-muted">
                            #{idx + 1}
                          </span>
                          <Input
                            placeholder="Caption (optional)"
                            value={img.caption}
                            onChange={(e) => {
                              const next = [...gallery];
                              next[idx].caption = e.target.value;
                              setGallery(next);
                            }}
                            className="h-8 flex-1 min-w-[160px]"
                          />
                          <div className="flex items-center gap-1">
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-sm"
                              disabled={idx === 0}
                              onClick={() => moveGalleryImage(idx, -1)}
                              aria-label="Move screenshot up"
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </Button>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-sm"
                              disabled={idx === gallery.length - 1}
                              onClick={() => moveGalleryImage(idx, 1)}
                              aria-label="Move screenshot down"
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </Button>
                            <Button
                              type="button"
                              variant="danger-ghost"
                              size="icon-sm"
                              onClick={() =>
                                setGallery((g) => g.filter((_, i) => i !== idx))
                              }
                              aria-label="Remove screenshot"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </Field>

              <Field
                label="Technologies"
                htmlFor="proj_tech"
                hint="Comma-separated"
              >
                <Input
                  id="proj_tech"
                  placeholder="Playwright, TypeScript, Next.js"
                  value={form.technologiesText}
                  onChange={(e) =>
                    setForm({ ...form, technologiesText: e.target.value })
                  }
                />
              </Field>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="GitHub URL" htmlFor="proj_gh" optional>
                  <Input
                    id="proj_gh"
                    type="url"
                    value={form.github_url}
                    onChange={(e) =>
                      setForm({ ...form, github_url: e.target.value })
                    }
                  />
                </Field>
                <Field label="Live Demo URL" htmlFor="proj_demo" optional>
                  <Input
                    id="proj_demo"
                    type="url"
                    value={form.live_demo_url}
                    onChange={(e) =>
                      setForm({ ...form, live_demo_url: e.target.value })
                    }
                  />
                </Field>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" disabled={saving}>
                {saving ? (
                  <>
                    <Spinner /> Saving...
                  </>
                ) : (
                  "Save Project"
                )}
              </Button>
            </CardFooter>
          </form>
        </Card>
      )}

      {projects.length === 0 && !showForm ? (
        <EmptyState
          icon={FolderGit2}
          title="No projects yet"
          description="Click New Project to create your first portfolio case study."
          action={
            <Button variant="accent" onClick={startCreate}>
              <Plus className="h-4 w-4" /> New Project
            </Button>
          }
        />
      ) : (
        projects.length > 0 && (
          <Card>
            <CardHeader
              title="All Projects"
              description={`${projects.length} project${projects.length === 1 ? "" : "s"}`}
            />
            <div className="divide-y divide-border">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold text-text-primary">
                        {p.title}
                      </h3>
                      <StatusBadge status={p.status} />
                      {p.is_featured && (
                        <Badge variant="accent">
                          <Star className="h-3 w-3 fill-current" /> Featured
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-text-muted truncate">
                      /projects/{p.slug} · {p.category} · {p.view_count} views
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => togglePublish(p)}
                    >
                      {p.status === "published" ? "Unpublish" : "Publish"}
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => startEdit(p)}
                    >
                      <Edit2 className="h-3.5 w-3.5" /> Edit
                    </Button>
                    <Button
                      variant="danger-ghost"
                      size="icon-sm"
                      onClick={() => deleteProject(p.id)}
                      aria-label={`Delete ${p.title}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )
      )}
    </div>
  );
}
