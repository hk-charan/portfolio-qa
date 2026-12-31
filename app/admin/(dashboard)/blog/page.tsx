"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Edit2, Eye, X, FileText } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type {
  BlogCategory,
  BlogPostWithRelations,
  BlogTag,
} from "@/types/database";
import {
  calculateReadingTime,
  formatFullDate,
  slugify,
} from "@/lib/utils/format";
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

const EMPTY_BLOG = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  cover_image_url: null as string | null,
  category_id: "",
  tagsText: "",
  is_featured: false,
  status: "draft" as "draft" | "published" | "archived",
  seo_title: "",
  seo_description: "",
};

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPostWithRelations[]>([]);
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_BLOG);
  const [newCategory, setNewCategory] = useState("");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const supabase = createClient();
    const [{ data: postRows }, { data: cats }, { data: tags }, { data: pt }] =
      await Promise.all([
        supabase
          .from("blog_posts")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase.from("blog_categories").select("*").order("name"),
        supabase.from("blog_tags").select("*"),
        supabase.from("blog_post_tags").select("*"),
      ]);

    const catMap = new Map((cats ?? []).map((c) => [c.id, c]));
    const tagMap = new Map((tags ?? []).map((t) => [t.id, t]));

    setCategories(cats ?? []);
    setPosts(
      (postRows ?? []).map((p) => ({
        ...p,
        category: p.category_id ? catMap.get(p.category_id) ?? null : null,
        tags: (pt ?? [])
          .filter((x) => x.post_id === p.id)
          .map((x) => tagMap.get(x.tag_id))
          .filter(Boolean) as BlogTag[],
      }))
    );
    setLoading(false);
  };

  useEffect(() => {
    void Promise.resolve().then(() => load());
  }, []);

  const addCategory = async () => {
    if (!newCategory.trim()) return;
    const supabase = createClient();
    const { data } = await supabase
      .from("blog_categories")
      .insert({ name: newCategory.trim(), slug: slugify(newCategory) })
      .select("*")
      .single();
    if (data) {
      setCategories((c) => [...c, data]);
      setForm((f) => ({ ...f, category_id: data.id }));
      setNewCategory("");
    }
  };

  const startCreate = () => {
    setEditingId(null);
    setForm(EMPTY_BLOG);
    setShowForm(true);
  };

  const startEdit = (p: BlogPostWithRelations) => {
    setEditingId(p.id);
    setForm({
      title: p.title,
      slug: p.slug,
      excerpt: p.excerpt,
      content: p.content,
      cover_image_url: p.cover_image_url,
      category_id: p.category_id ?? "",
      tagsText: p.tags.map((t) => t.name).join(", "),
      is_featured: p.is_featured,
      status: p.status,
      seo_title: p.seo_title ?? "",
      seo_description: p.seo_description ?? "",
    });
    setShowForm(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const supabase = createClient();

    const readingTime = calculateReadingTime(form.content);
    const payload = {
      title: form.title.trim(),
      slug: (form.slug || slugify(form.title)).trim(),
      excerpt: form.excerpt.trim(),
      content: form.content,
      cover_image_url: form.cover_image_url,
      category_id: form.category_id || null,
      reading_time_minutes: readingTime,
      is_featured: form.is_featured,
      status: form.status,
      published_at:
        form.status === "published" ? new Date().toISOString() : null,
      seo_title: form.seo_title.trim() || null,
      seo_description: form.seo_description.trim() || null,
    };

    let postId = editingId;
    if (editingId) {
      await supabase.from("blog_posts").update(payload).eq("id", editingId);
    } else {
      const { data } = await supabase
        .from("blog_posts")
        .insert(payload)
        .select("id")
        .single();
      postId = data?.id ?? null;
    }

    if (postId) {
      await supabase.from("blog_post_tags").delete().eq("post_id", postId);
      const tagNames = form.tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      for (const tagName of tagNames) {
        const tagSlug = slugify(tagName);
        let { data: tagRow } = await supabase
          .from("blog_tags")
          .select("id")
          .eq("slug", tagSlug)
          .maybeSingle();

        if (!tagRow) {
          const { data: created } = await supabase
            .from("blog_tags")
            .insert({ name: tagName, slug: tagSlug })
            .select("id")
            .single();
          tagRow = created;
        }
        if (tagRow) {
          await supabase
            .from("blog_post_tags")
            .insert({ post_id: postId, tag_id: tagRow.id });
        }
      }
    }

    setSaving(false);
    setShowForm(false);
    setEditingId(null);
    load();
  };

  const togglePublish = async (p: BlogPostWithRelations) => {
    const next = p.status === "published" ? "draft" : "published";
    const supabase = createClient();
    await supabase
      .from("blog_posts")
      .update({
        status: next,
        published_at: next === "published" ? new Date().toISOString() : null,
      })
      .eq("id", p.id);
    load();
  };

  const deletePost = async (id: string) => {
    const supabase = createClient();
    await supabase.from("blog_posts").delete().eq("id", id);
    load();
  };

  if (loading) {
    return <LoadingState label="Loading blog posts..." />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-text-primary">
            Blog
          </h1>
          <p className="mt-1 text-[13px] text-text-muted">
            Write, preview, and publish articles with rich-text formatting and image uploads.
          </p>
        </div>
        {!showForm && (
          <Button variant="accent" onClick={startCreate}>
            <Plus className="h-4 w-4" /> New Article
          </Button>
        )}
      </div>

      {showForm && (
        <Card>
          <form onSubmit={handleSave}>
            <CardHeader
              title={editingId ? "Edit Article" : "New Article"}
              description="Draft, preview, and configure article metadata."
              actions={
                <>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => setPreviewOpen(true)}
                  >
                    <Eye className="h-3.5 w-3.5" /> Preview
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </Button>
                </>
              }
            />
            <CardContent className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Article Title" htmlFor="blog_title">
                  <Input
                    id="blog_title"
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
                <Field label="Slug" htmlFor="blog_slug">
                  <Input
                    id="blog_slug"
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    required
                  />
                </Field>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <Field label="Category" htmlFor="blog_cat">
                  <Select
                    id="blog_cat"
                    value={form.category_id}
                    onChange={(e) =>
                      setForm({ ...form, category_id: e.target.value })
                    }
                  >
                    <option value="">Uncategorized</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </Select>
                </Field>
                <Field
                  label="Or Create Category"
                  htmlFor="new_blog_cat"
                  optional
                >
                  <div className="flex gap-2">
                    <Input
                      id="new_blog_cat"
                      placeholder="e.g. Playwright"
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                    />
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={addCategory}
                    >
                      Add
                    </Button>
                  </div>
                </Field>
                <Field label="Status" htmlFor="blog_status">
                  <Select
                    id="blog_status"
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

              <Field
                label="Tags"
                htmlFor="blog_tags"
                hint="Comma-separated"
                optional
              >
                <Input
                  id="blog_tags"
                  placeholder="Playwright, TypeScript, Testing"
                  value={form.tagsText}
                  onChange={(e) =>
                    setForm({ ...form, tagsText: e.target.value })
                  }
                />
              </Field>

              <div className="border-y border-border">
                <SwitchRow
                  id="blog_featured"
                  title="Featured Article"
                  description="Highlight this article at the top of the blog index."
                  checked={form.is_featured}
                  onCheckedChange={(checked) =>
                    setForm({ ...form, is_featured: checked })
                  }
                />
              </div>

              <Field label="Excerpt" htmlFor="blog_excerpt">
                <Textarea
                  id="blog_excerpt"
                  rows={2}
                  value={form.excerpt}
                  onChange={(e) =>
                    setForm({ ...form, excerpt: e.target.value })
                  }
                />
              </Field>

              <Field label="Cover Image" optional>
                <FileUploadField
                  bucket="blog-images"
                  value={form.cover_image_url}
                  onChange={(url) =>
                    setForm({ ...form, cover_image_url: url })
                  }
                  label="Upload cover image"
                />
              </Field>

              <Field
                label="Article Content"
                hint="Use headings, code blocks, inline images, or AI Assist to structure your article."
              >
                <TipTapEditor
                  key={editingId ?? "new-blog"}
                  value={form.content}
                  onChange={(html) => setForm((f) => ({ ...f, content: html }))}
                  imageBucket="blog-images"
                  aiContext={{
                    contentType: "blog",
                    title: form.title,
                    summary: form.excerpt,
                    technologies: form.tagsText,
                  }}
                />
              </Field>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="SEO Title" htmlFor="blog_seo_title" optional>
                  <Input
                    id="blog_seo_title"
                    value={form.seo_title}
                    onChange={(e) =>
                      setForm({ ...form, seo_title: e.target.value })
                    }
                  />
                </Field>
                <Field
                  label="SEO Description"
                  htmlFor="blog_seo_desc"
                  optional
                >
                  <Input
                    id="blog_seo_desc"
                    value={form.seo_description}
                    onChange={(e) =>
                      setForm({ ...form, seo_description: e.target.value })
                    }
                  />
                </Field>
              </div>
            </CardContent>
            <CardFooter
              hint={`${calculateReadingTime(form.content)} min estimated read`}
            >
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
                  "Save Article"
                )}
              </Button>
            </CardFooter>
          </form>
        </Card>
      )}

      {/* Preview Modal */}
      {previewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
        >
          <div className="max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-border bg-bg-elevated p-6 sm:p-8 shadow-pop">
            <div className="mb-6 flex items-center justify-between border-b border-border pb-4">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                Article Preview
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => setPreviewOpen(false)}
                aria-label="Close preview"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-text-primary">
              {form.title || "Untitled Article"}
            </h1>
            <p className="mt-2 text-xs text-text-muted">
              {calculateReadingTime(form.content)} min read
            </p>
            <div
              className="prose-editorial mt-6"
              dangerouslySetInnerHTML={{ __html: form.content }}
            />
          </div>
        </div>
      )}

      {posts.length === 0 && !showForm ? (
        <EmptyState
          icon={FileText}
          title="No blog articles yet"
          description="Click New Article to start writing and publishing."
          action={
            <Button variant="accent" onClick={startCreate}>
              <Plus className="h-4 w-4" /> New Article
            </Button>
          }
        />
      ) : (
        posts.length > 0 && (
          <Card>
            <CardHeader
              title="Articles"
              description={`${posts.length} article${posts.length === 1 ? "" : "s"}`}
            />
            <div className="divide-y divide-border">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold text-text-primary">
                        {post.title}
                      </h3>
                      <StatusBadge status={post.status} />
                      {post.is_featured && (
                        <Badge variant="accent">Featured</Badge>
                      )}
                    </div>
                    <p className="text-xs text-text-muted truncate">
                      /blog/{post.slug} · {post.reading_time_minutes} min read
                      · {post.view_count} views
                      {post.published_at
                        ? ` · Published ${formatFullDate(post.published_at)}`
                        : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => togglePublish(post)}
                    >
                      {post.status === "published" ? "Unpublish" : "Publish"}
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => startEdit(post)}
                    >
                      <Edit2 className="h-3.5 w-3.5" /> Edit
                    </Button>
                    <Button
                      variant="danger-ghost"
                      size="icon-sm"
                      onClick={() => deletePost(post.id)}
                      aria-label={`Delete ${post.title}`}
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
