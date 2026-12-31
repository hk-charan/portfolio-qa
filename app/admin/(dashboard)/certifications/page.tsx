"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Plus, Trash2, Edit2, Award, Eye, EyeOff } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { Certification } from "@/types/database";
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

const EMPTY = {
  title: "",
  issuing_organization: "",
  provider_logo_url: null as string | null,
  show_on_home: true,
  issue_date: "",
  expiration_date: "",
  credential_id: "",
  credential_url: "",
  certificate_file_url: null as string | null,
  description: "",
};

export default function AdminCertificationsPage() {
  const [items, setItems] = useState<Certification[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY);

  const load = async () => {
    const supabase = createClient();
    const { data } = await supabase
      .from("certifications")
      .select("*")
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false });
    setItems(data ?? []);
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
      title: form.title.trim(),
      issuing_organization: form.issuing_organization.trim(),
      provider_logo_url: form.provider_logo_url || null,
      show_on_home: form.show_on_home,
      issue_date: form.issue_date || null,
      expiration_date: form.expiration_date || null,
      credential_id: form.credential_id.trim(),
      credential_url: form.credential_url.trim() || null,
      certificate_file_url: form.certificate_file_url,
      description: form.description.trim(),
    };

    if (editingId) {
      await supabase.from("certifications").update(payload).eq("id", editingId);
    } else {
      await supabase.from("certifications").insert({
        ...payload,
        display_order: items.length + 1,
      });
    }

    setForm(EMPTY);
    setEditingId(null);
    setSaving(false);
    load();
  };

  const toggleHomeVisibility = async (item: Certification) => {
    const next = !(item.show_on_home ?? true);
    const supabase = createClient();
    await supabase
      .from("certifications")
      .update({ show_on_home: next })
      .eq("id", item.id);
    setItems((prev) =>
      prev.map((row) =>
        row.id === item.id ? { ...row, show_on_home: next } : row
      )
    );
  };

  const handleDelete = async (id: string) => {
    const supabase = createClient();
    await supabase.from("certifications").delete().eq("id", id);
    load();
  };

  if (loading) {
    return <LoadingState label="Loading certifications & badges..." />;
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-text-primary">
          Certifications &amp; Badges
        </h1>
        <p className="mt-1 text-[13px] text-text-muted">
          Add certifications and badges, upload provider logos, and choose which ones appear on the homepage.
        </p>
      </div>

      <Card>
        <form onSubmit={handleSubmit}>
          <CardHeader
            title={
              editingId
                ? "Edit Certification / Badge"
                : "Add Certification / Badge"
            }
            description="Store issuer logos, credential IDs, verification links, and certificate documents."
          />
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Title" htmlFor="cert_title">
                <Input
                  id="cert_title"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  required
                />
              </Field>
              <Field label="Issuing Organization" htmlFor="cert_org">
                <Input
                  id="cert_org"
                  value={form.issuing_organization}
                  onChange={(e) =>
                    setForm({ ...form, issuing_organization: e.target.value })
                  }
                  required
                />
              </Field>
            </div>

            <Field
              label="Provider Logo"
              hint="Upload issuer logo (e.g., Google, OpenAI, Anthropic, AWS)."
              optional
            >
              <FileUploadField
                bucket="profile-images"
                value={form.provider_logo_url}
                onChange={(url) =>
                  setForm({ ...form, provider_logo_url: url })
                }
                label="Upload provider logo"
              />
            </Field>

            <div className="border-y border-border">
              <SwitchRow
                id="cert_show_on_home"
                title="Show on Homepage"
                description="Display this certification or badge in the homepage section. All items always appear on the Experience page."
                checked={form.show_on_home}
                onCheckedChange={(checked) =>
                  setForm({ ...form, show_on_home: checked })
                }
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Issue Date" htmlFor="cert_issue" optional>
                <Input
                  id="cert_issue"
                  type="date"
                  value={form.issue_date}
                  onChange={(e) =>
                    setForm({ ...form, issue_date: e.target.value })
                  }
                />
              </Field>
              <Field label="Expiration Date" htmlFor="cert_exp" optional>
                <Input
                  id="cert_exp"
                  type="date"
                  value={form.expiration_date}
                  onChange={(e) =>
                    setForm({ ...form, expiration_date: e.target.value })
                  }
                />
              </Field>
              <Field label="Credential ID" htmlFor="cert_id" optional>
                <Input
                  id="cert_id"
                  value={form.credential_id}
                  onChange={(e) =>
                    setForm({ ...form, credential_id: e.target.value })
                  }
                />
              </Field>
            </div>

            <Field
              label="Credential Verification URL"
              htmlFor="cert_url"
              optional
            >
              <Input
                id="cert_url"
                type="url"
                placeholder="https://..."
                value={form.credential_url}
                onChange={(e) =>
                  setForm({ ...form, credential_url: e.target.value })
                }
              />
            </Field>

            <Field label="Certificate Image or PDF" optional>
              <FileUploadField
                bucket="certifications"
                value={form.certificate_file_url}
                onChange={(url) =>
                  setForm({ ...form, certificate_file_url: url })
                }
                accept="image/*,.pdf,application/pdf"
                label="Upload certificate"
                isDocument
              />
            </Field>

            <Field label="Description" htmlFor="cert_desc" optional>
              <Textarea
                id="cert_desc"
                rows={2}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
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
                  setForm(EMPTY);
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
                  {editingId ? "Update Entry" : "Add Entry"}
                </>
              )}
            </Button>
          </CardFooter>
        </form>
      </Card>

      {items.length === 0 ? (
        <EmptyState
          icon={Award}
          title="No certifications or badges yet"
          description="Add your certifications, badges, and credentials above."
        />
      ) : (
        <Card>
          <CardHeader
            title="Credentials"
            description={`${items.length} item${items.length === 1 ? "" : "s"} · ${
              items.filter((i) => i.show_on_home !== false).length
            } shown on homepage`}
          />
          <div className="divide-y divide-border">
            {items.map((item) => {
              const shownOnHome = item.show_on_home !== false;
              return (
                <div
                  key={item.id}
                  className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    {item.provider_logo_url ? (
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-white p-1 shadow-card">
                        <Image
                          src={item.provider_logo_url}
                          alt={`${item.issuing_organization} logo`}
                          width={40}
                          height={40}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-bg-inset font-mono text-xs font-semibold uppercase text-text-secondary">
                        {item.issuing_organization.slice(0, 2)}
                      </div>
                    )}

                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-semibold text-text-primary">
                          {item.title}
                        </p>
                        <Badge variant={shownOnHome ? "success" : "default"}>
                          {shownOnHome ? "Homepage" : "Experience only"}
                        </Badge>
                        {item.certificate_file_url && (
                          <Badge variant="default">File attached</Badge>
                        )}
                        {item.credential_url && (
                          <Badge variant="accent">Verified URL</Badge>
                        )}
                      </div>
                      <p className="text-xs text-text-muted">
                        {item.issuing_organization}
                        {item.issue_date ? ` · Issued ${item.issue_date}` : ""}
                        {item.credential_id ? ` · ID ${item.credential_id}` : ""}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => toggleHomeVisibility(item)}
                      title={
                        shownOnHome
                          ? "Hide from homepage"
                          : "Show on homepage"
                      }
                    >
                      {shownOnHome ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" />
                          <span className="hidden sm:inline">Hide</span>
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" />
                          <span className="hidden sm:inline">Show</span>
                        </>
                      )}
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        setEditingId(item.id);
                        setForm({
                          title: item.title,
                          issuing_organization: item.issuing_organization,
                          provider_logo_url: item.provider_logo_url ?? null,
                          show_on_home: item.show_on_home !== false,
                          issue_date: item.issue_date ?? "",
                          expiration_date: item.expiration_date ?? "",
                          credential_id: item.credential_id,
                          credential_url: item.credential_url ?? "",
                          certificate_file_url: item.certificate_file_url,
                          description: item.description,
                        });
                      }}
                    >
                      <Edit2 className="h-3.5 w-3.5" /> Edit
                    </Button>
                    <Button
                      variant="danger-ghost"
                      size="icon-sm"
                      onClick={() => handleDelete(item.id)}
                      aria-label={`Delete ${item.title}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      )}
    </div>
  );
}
