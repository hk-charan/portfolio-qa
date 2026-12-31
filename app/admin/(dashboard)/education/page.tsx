"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Edit2, GraduationCap } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { Education } from "@/types/database";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Badge } from "@/components/ui/badge";
import { LoadingState, EmptyState } from "@/components/ui/states";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

const EMPTY = {
  institution: "",
  degree: "",
  specialization: "",
  start_year: new Date().getFullYear() - 4,
  graduation_year: new Date().getFullYear(),
  grade: "",
  description: "",
};

export default function AdminEducationPage() {
  const [items, setItems] = useState<Education[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY);

  const load = async () => {
    const supabase = createClient();
    const { data } = await supabase
      .from("education")
      .select("*")
      .order("display_order", { ascending: true })
      .order("start_year", { ascending: false });
    setItems(data ?? []);
    setLoading(false);
  };

  useEffect(() => {
    void Promise.resolve().then(() => load());
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    const payload = {
      institution: form.institution.trim(),
      degree: form.degree.trim(),
      specialization: form.specialization.trim(),
      start_year: Number(form.start_year),
      graduation_year: form.graduation_year
        ? Number(form.graduation_year)
        : null,
      grade: form.grade.trim(),
      description: form.description.trim(),
    };

    if (editingId) {
      await supabase.from("education").update(payload).eq("id", editingId);
    } else {
      await supabase.from("education").insert({
        ...payload,
        display_order: items.length + 1,
      });
    }

    setForm(EMPTY);
    setEditingId(null);
    load();
  };

  const handleDelete = async (id: string) => {
    const supabase = createClient();
    await supabase.from("education").delete().eq("id", id);
    load();
  };

  if (loading) {
    return <LoadingState label="Loading education..." />;
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-text-primary">
          Education
        </h1>
        <p className="mt-1 text-[13px] text-text-muted">
          Manage your degrees, institutions, and academic details.
        </p>
      </div>

      <Card>
        <form onSubmit={handleSubmit}>
          <CardHeader
            title={editingId ? "Edit Education" : "Add Education"}
            description="Add a degree, university, and study period."
          />
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Institution" htmlFor="edu_inst">
                <Input
                  id="edu_inst"
                  value={form.institution}
                  onChange={(e) =>
                    setForm({ ...form, institution: e.target.value })
                  }
                  required
                />
              </Field>
              <Field label="Degree" htmlFor="edu_deg">
                <Input
                  id="edu_deg"
                  value={form.degree}
                  onChange={(e) => setForm({ ...form, degree: e.target.value })}
                  required
                />
              </Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-4">
              <Field
                label="Specialization"
                htmlFor="edu_spec"
                optional
                className="sm:col-span-2"
              >
                <Input
                  id="edu_spec"
                  value={form.specialization}
                  onChange={(e) =>
                    setForm({ ...form, specialization: e.target.value })
                  }
                />
              </Field>
              <Field label="Start Year" htmlFor="edu_start">
                <Input
                  id="edu_start"
                  type="number"
                  value={form.start_year}
                  onChange={(e) =>
                    setForm({ ...form, start_year: Number(e.target.value) })
                  }
                  required
                />
              </Field>
              <Field label="Graduation Year" htmlFor="edu_grad" optional>
                <Input
                  id="edu_grad"
                  type="number"
                  value={form.graduation_year ?? ""}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      graduation_year: Number(e.target.value),
                    })
                  }
                />
              </Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="CGPA / Grade" htmlFor="edu_grade" optional>
                <Input
                  id="edu_grade"
                  value={form.grade}
                  onChange={(e) => setForm({ ...form, grade: e.target.value })}
                />
              </Field>
            </div>
            <Field label="Description" htmlFor="edu_desc" optional>
              <Textarea
                id="edu_desc"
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
            <Button type="submit" variant="primary" size="sm">
              <Plus className="h-3.5 w-3.5" />
              {editingId ? "Update Education" : "Add Education"}
            </Button>
          </CardFooter>
        </form>
      </Card>

      {items.length === 0 ? (
        <EmptyState
          icon={GraduationCap}
          title="No education entries yet"
          description="Add your degrees and academic credentials using the form above."
        />
      ) : (
        <Card>
          <CardHeader
            title="Academic History"
            description={`${items.length} entr${items.length === 1 ? "y" : "ies"}`}
          />
          <div className="divide-y divide-border">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-text-primary">
                      {item.degree}
                      {item.specialization ? ` · ${item.specialization}` : ""}
                    </p>
                    {item.grade && (
                      <Badge variant="default">{item.grade}</Badge>
                    )}
                  </div>
                  <p className="text-xs text-text-muted">
                    {item.institution} ({item.start_year} —{" "}
                    {item.graduation_year ?? "Present"})
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setEditingId(item.id);
                      setForm({
                        institution: item.institution,
                        degree: item.degree,
                        specialization: item.specialization,
                        start_year: item.start_year,
                        graduation_year:
                          item.graduation_year ?? new Date().getFullYear(),
                        grade: item.grade,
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
                    aria-label={`Delete ${item.degree}`}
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
