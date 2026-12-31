"use client";

import { useEffect, useState } from "react";
import { Save, Search } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { SeoMetadata } from "@/types/database";
import { cn } from "@/lib/utils/cn";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import {
  Alert,
  EmptyState,
  LoadingState,
  Spinner,
} from "@/components/ui/states";
import { FileUploadField } from "@/components/admin/file-upload-field";

export default function AdminSeoPage() {
  const [routes, setRoutes] = useState<SeoMetadata[]>([]);
  const [selectedKey, setSelectedKey] = useState<string>("home");
  const [form, setForm] = useState<Partial<SeoMetadata>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "danger";
    message: string;
  } | null>(null);

  const load = async () => {
    const supabase = createClient();
    const { data } = await supabase
      .from("seo_metadata")
      .select("*")
      .order("route_key", { ascending: true });
    const list = (data as SeoMetadata[] | null) ?? [];
    setRoutes(list);
    const initial = list.find((r) => r.route_key === selectedKey) ?? list[0];
    if (initial) {
      setSelectedKey(initial.route_key);
      setForm(initial);
    }
    setLoading(false);
  };

  useEffect(() => {
    void Promise.resolve().then(() => load());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectRoute = (key: string) => {
    setSelectedKey(key);
    setFeedback(null);
    const found = routes.find((r) => r.route_key === key);
    if (found) setForm(found);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.id) return;
    setSaving(true);
    setFeedback(null);
    const supabase = createClient();
    const { error } = await supabase
      .from("seo_metadata")
      .update({
        seo_title: form.seo_title || "",
        meta_description: form.meta_description || "",
        canonical_url: form.canonical_url || null,
        og_title: form.og_title || null,
        og_description: form.og_description || null,
        og_image_url: form.og_image_url || null,
      })
      .eq("id", form.id);

    setSaving(false);
    setFeedback(
      error
        ? { type: "danger", message: error.message }
        : { type: "success", message: "SEO metadata updated." }
    );
    load();
  };

  if (loading) {
    return (
      <div className="max-w-3xl">
        <LoadingState label="Loading SEO settings…" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-text-primary">
          SEO Settings
        </h1>
        <p className="mt-1 text-[13px] text-text-muted">
          Customize title tags, meta descriptions, canonical URLs, and Open Graph tags per page.
        </p>
      </div>

      {routes.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No SEO routes configured"
          description="Routes from seo_metadata will appear here once seeded."
        />
      ) : (
        <>
          <div className="inline-flex flex-wrap gap-1 rounded-xl border border-border bg-bg-secondary/60 p-1">
            {routes.map((r) => {
              const active = selectedKey === r.route_key;
              return (
                <button
                  key={r.route_key}
                  type="button"
                  onClick={() => selectRoute(r.route_key)}
                  aria-pressed={active}
                  className={cn(
                    "cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-all",
                    active
                      ? "bg-bg-elevated text-text-primary shadow-card"
                      : "text-text-muted hover:text-text-primary"
                  )}
                >
                  {r.page_label}
                </button>
              );
            })}
          </div>

          <form onSubmit={handleSave}>
            <Card>
              <CardHeader
                title={form.page_label || "Page Metadata"}
                description="Search engine and social link preview metadata for this route."
                actions={
                  form.route_key && (
                    <Badge variant="outline" className="font-mono">
                      {form.route_key}
                    </Badge>
                  )
                }
              />
              <CardContent className="space-y-4">
                <Field
                  label="SEO Title"
                  htmlFor="seo_title"
                  hint={`${(form.seo_title ?? "").length} characters · Recommended 50–60`}
                >
                  <Input
                    id="seo_title"
                    value={form.seo_title ?? ""}
                    onChange={(e) =>
                      setForm({ ...form, seo_title: e.target.value })
                    }
                  />
                </Field>

                <Field
                  label="Meta Description"
                  htmlFor="meta_desc"
                  hint={`${(form.meta_description ?? "").length} characters · Recommended 140–160`}
                >
                  <Textarea
                    id="meta_desc"
                    rows={3}
                    value={form.meta_description ?? ""}
                    onChange={(e) =>
                      setForm({ ...form, meta_description: e.target.value })
                    }
                  />
                </Field>

                <Field label="Canonical URL" htmlFor="canonical" optional>
                  <Input
                    id="canonical"
                    type="url"
                    placeholder="https://yourdomain.com/..."
                    value={form.canonical_url ?? ""}
                    onChange={(e) =>
                      setForm({ ...form, canonical_url: e.target.value })
                    }
                  />
                </Field>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Open Graph Title" htmlFor="og_title">
                    <Input
                      id="og_title"
                      value={form.og_title ?? ""}
                      onChange={(e) =>
                        setForm({ ...form, og_title: e.target.value })
                      }
                    />
                  </Field>
                  <Field label="Open Graph Description" htmlFor="og_desc">
                    <Input
                      id="og_desc"
                      value={form.og_description ?? ""}
                      onChange={(e) =>
                        setForm({ ...form, og_description: e.target.value })
                      }
                    />
                  </Field>
                </div>

                <Field label="Social Sharing (OG) Image">
                  <FileUploadField
                    bucket="profile-images"
                    value={form.og_image_url}
                    onChange={(url) => setForm({ ...form, og_image_url: url })}
                    label="Upload OG image"
                  />
                </Field>

                {feedback && (
                  <Alert variant={feedback.type}>{feedback.message}</Alert>
                )}
              </CardContent>
              <CardFooter hint="Saved tags update metadata for crawlers and link previews.">
                <Button type="submit" disabled={saving}>
                  {saving ? (
                    <>
                      <Spinner /> Saving…
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4" /> Save SEO Metadata
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
          </form>
        </>
      )}
    </div>
  );
}
