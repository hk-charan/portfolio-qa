"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { DEFAULT_HERO_METRICS } from "@/lib/data/defaults";
import type { HeroMetric, SiteSettings } from "@/types/database";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { SwitchRow } from "@/components/ui/switch";
import { Alert, LoadingState, Spinner } from "@/components/ui/states";
import { FileUploadField } from "@/components/admin/file-upload-field";

export default function AdminSiteSettingsPage() {
  const [settings, setSettings] = useState<Partial<SiteSettings>>({
    show_blog: true,
    show_certifications: true,
    show_education: true,
    show_hero_image: true,
    show_hero_image_mobile: true,
    show_hero_workflow_mobile: true,
    hero_metrics: DEFAULT_HERO_METRICS,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "danger";
    message: string;
  } | null>(null);

  useEffect(() => {
    const load = async () => {
      const supabase = createClient();
      const { data } = await supabase
        .from("site_settings")
        .select("*")
        .limit(1)
        .maybeSingle();
      if (data) {
        const incoming = Array.isArray(data.hero_metrics)
          ? data.hero_metrics
          : [];
        const normalizedMetrics: HeroMetric[] = DEFAULT_HERO_METRICS.map(
          (fallback, idx) => ({
            label:
              incoming[idx]?.label !== undefined
                ? String(incoming[idx].label)
                : fallback.label,
            value:
              incoming[idx]?.value !== undefined
                ? String(incoming[idx].value)
                : fallback.value,
          })
        );
        setSettings({
          ...data,
          show_hero_image: data.show_hero_image ?? true,
          show_hero_image_mobile: data.show_hero_image_mobile ?? true,
          show_hero_workflow_mobile: data.show_hero_workflow_mobile ?? true,
          hero_metrics: normalizedMetrics,
        });
      }
      setLoading(false);
    };
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    const supabase = createClient();

    const payload = {
      site_title: settings.site_title || "",
      site_description: settings.site_description || "",
      logo_text: settings.logo_text || "Charan",
      footer_copyright: settings.footer_copyright || "",
      og_image_url: settings.og_image_url || null,
      show_blog: Boolean(settings.show_blog),
      show_certifications: Boolean(settings.show_certifications),
      show_education: Boolean(settings.show_education),
      show_hero_image: settings.show_hero_image ?? true,
      show_hero_image_mobile: settings.show_hero_image_mobile ?? true,
      show_hero_workflow_mobile: settings.show_hero_workflow_mobile ?? true,
      hero_metrics: (settings.hero_metrics ?? DEFAULT_HERO_METRICS).map(
        (m) => ({
          label: m.label.trim(),
          value: m.value.trim(),
        })
      ),
    };

    const { error } = settings.id
      ? await supabase
          .from("site_settings")
          .update(payload)
          .eq("id", settings.id)
      : await supabase.from("site_settings").insert(payload);

    setSaving(false);
    setFeedback(
      error
        ? { type: "danger", message: error.message }
        : { type: "success", message: "Site settings saved." }
    );
  };

  if (loading) {
    return (
      <div className="max-w-2xl">
        <LoadingState label="Loading site settings…" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-text-primary">
          Site Settings
        </h1>
        <p className="mt-1 text-[13px] text-text-muted">
          Configure global branding, footer text, default social image, and section visibility.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <Card>
          <CardHeader
            title="Branding & Metadata"
            description="Global brand name, fallback title, footer copy, and Open Graph image."
          />
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Logo / Brand Name" htmlFor="logo_text">
                <Input
                  id="logo_text"
                  value={settings.logo_text ?? ""}
                  onChange={(e) =>
                    setSettings((s) => ({ ...s, logo_text: e.target.value }))
                  }
                />
              </Field>
              <Field label="Default Site Title" htmlFor="site_title">
                <Input
                  id="site_title"
                  value={settings.site_title ?? ""}
                  onChange={(e) =>
                    setSettings((s) => ({ ...s, site_title: e.target.value }))
                  }
                />
              </Field>
            </div>

            <Field label="Default Site Description" htmlFor="site_description">
              <Textarea
                id="site_description"
                rows={3}
                value={settings.site_description ?? ""}
                onChange={(e) =>
                  setSettings((s) => ({
                    ...s,
                    site_description: e.target.value,
                  }))
                }
              />
            </Field>

            <Field label="Footer Copyright Text" htmlFor="footer_copyright">
              <Input
                id="footer_copyright"
                value={settings.footer_copyright ?? ""}
                onChange={(e) =>
                  setSettings((s) => ({
                    ...s,
                    footer_copyright: e.target.value,
                  }))
                }
              />
            </Field>

            <Field label="Default Social Sharing (OG) Image">
              <FileUploadField
                bucket="profile-images"
                value={settings.og_image_url}
                onChange={(url) =>
                  setSettings((s) => ({ ...s, og_image_url: url }))
                }
                label="Upload OG image"
              />
            </Field>
          </CardContent>
        </Card>

        <Card>
          <CardHeader
            title="Hero Metrics Strip"
            description="Customize the 4 QA metric cards shown at the bottom of the homepage hero section. Values support suffixes like +, %, or commas (e.g. 1,250+)."
          />
          <CardContent className="space-y-4">
            {(settings.hero_metrics ?? DEFAULT_HERO_METRICS).map(
              (metric, idx) => (
                <div
                  key={idx}
                  className="grid gap-3 rounded-lg border border-border bg-bg-secondary/40 p-3.5 sm:grid-cols-12"
                >
                  <div className="sm:col-span-4">
                    <Field
                      label={`Metric ${String(idx + 1).padStart(2, "0")} Value`}
                      htmlFor={`hero_metric_val_${idx}`}
                    >
                      <Input
                        id={`hero_metric_val_${idx}`}
                        placeholder="e.g. 500+"
                        value={metric.value}
                        onChange={(e) => {
                          const value = e.target.value;
                          setSettings((s) => {
                            const next = [
                              ...(s.hero_metrics ?? DEFAULT_HERO_METRICS),
                            ];
                            next[idx] = { ...next[idx], value };
                            return { ...s, hero_metrics: next };
                          });
                        }}
                      />
                    </Field>
                  </div>
                  <div className="sm:col-span-8">
                    <Field
                      label={`Metric ${String(idx + 1).padStart(2, "0")} Label`}
                      htmlFor={`hero_metric_label_${idx}`}
                    >
                      <Input
                        id={`hero_metric_label_${idx}`}
                        placeholder={DEFAULT_HERO_METRICS[idx]?.label}
                        value={metric.label}
                        onChange={(e) => {
                          const label = e.target.value;
                          setSettings((s) => {
                            const next = [
                              ...(s.hero_metrics ?? DEFAULT_HERO_METRICS),
                            ];
                            next[idx] = { ...next[idx], label };
                            return { ...s, hero_metrics: next };
                          });
                        }}
                      />
                    </Field>
                  </div>
                </div>
              )
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader
            title="Homepage Section Visibility"
            description="Show or hide optional sections on the public home page."
          />
          <CardContent className="divide-y divide-border py-1">
            <SwitchRow
              id="show_hero_image"
              title="Show Hero Portrait Image (Desktop)"
              description="Display your portrait card in the homepage hero section on desktop screens. When disabled, the desktop hero switches to a balanced two-column layout."
              checked={settings.show_hero_image ?? true}
              onCheckedChange={(checked) =>
                setSettings((s) => ({ ...s, show_hero_image: checked }))
              }
            />
            <SwitchRow
              id="show_hero_image_mobile"
              title="Show Hero Portrait Image (Mobile)"
              description="Display your portrait card in the homepage hero section on mobile and tablet screens."
              checked={settings.show_hero_image_mobile ?? true}
              onCheckedChange={(checked) =>
                setSettings((s) => ({ ...s, show_hero_image_mobile: checked }))
              }
            />
            <SwitchRow
              id="show_hero_workflow_mobile"
              title="Show Hero Workflow Animation (Mobile)"
              description="Display the interactive QA workflow pipeline & terminal on mobile and tablet screens. Turn off to keep mobile scrolling shorter."
              checked={settings.show_hero_workflow_mobile ?? true}
              onCheckedChange={(checked) =>
                setSettings((s) => ({ ...s, show_hero_workflow_mobile: checked }))
              }
            />
            <SwitchRow
              id="show_education"
              title="Show Education section"
              description="Display academic degrees and institutions on the home page."
              checked={Boolean(settings.show_education)}
              onCheckedChange={(checked) =>
                setSettings((s) => ({ ...s, show_education: checked }))
              }
            />
            <SwitchRow
              id="show_certifications"
              title="Show Certifications section"
              description="Display verified credentials and certificates on the home page."
              checked={Boolean(settings.show_certifications)}
              onCheckedChange={(checked) =>
                setSettings((s) => ({ ...s, show_certifications: checked }))
              }
            />
            <SwitchRow
              id="show_blog"
              title="Show Featured Blog section"
              description="Display recent published articles on the home page."
              checked={Boolean(settings.show_blog)}
              onCheckedChange={(checked) =>
                setSettings((s) => ({ ...s, show_blog: checked }))
              }
            />
          </CardContent>
          {feedback && (
            <div className="px-5 pb-4">
              <Alert variant={feedback.type}>{feedback.message}</Alert>
            </div>
          )}
          <CardFooter hint="Global settings apply across all public routes.">
            <Button type="submit" disabled={saving}>
              {saving ? (
                <>
                  <Spinner /> Saving…
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" /> Save Site Settings
                </>
              )}
            </Button>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}
