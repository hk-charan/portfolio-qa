"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { Profile } from "@/types/database";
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
import { Alert, LoadingState, Spinner } from "@/components/ui/states";
import { FileUploadField } from "@/components/admin/file-upload-field";

export default function AdminProfilePage() {
  const [profile, setProfile] = useState<Partial<Profile>>({});
  const [strengthsText, setStrengthsText] = useState("");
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
        .from("profiles")
        .select("*")
        .limit(1)
        .maybeSingle();
      if (data) {
        setProfile(data);
        setStrengthsText((data.professional_strengths ?? []).join("\n"));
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
      full_name: profile.full_name || "Charan",
      professional_title: profile.professional_title || "",
      headline: profile.headline || "",
      about_headline: profile.about_headline || "",
      short_intro: profile.short_intro || "",
      full_bio: profile.full_bio || "",
      career_interests: profile.career_interests || "",
      technical_interests: profile.technical_interests || "",
      professional_strengths: strengthsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      location: profile.location || "",
      email: profile.email || "",
      phone: profile.phone || "",
      availability_status: profile.availability_status || "",
      profile_image_url: profile.profile_image_url || null,
    };

    const { error } = profile.id
      ? await supabase.from("profiles").update(payload).eq("id", profile.id)
      : await supabase.from("profiles").insert(payload);

    setSaving(false);
    setFeedback(
      error
        ? { type: "danger", message: error.message }
        : { type: "success", message: "Profile updated successfully." }
    );
  };

  if (loading) {
    return (
      <div className="max-w-3xl">
        <LoadingState label="Loading profile…" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-text-primary">
          Profile
        </h1>
        <p className="mt-1 text-[13px] text-text-muted">
          Manage your public identity, headline, portrait, and biography.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <Card>
          <CardHeader
            title="Identity & Portrait"
            description="Your public name, role, portrait, and hero introduction."
          />
          <CardContent className="space-y-5">
            <Field label="Profile Portrait">
              <FileUploadField
                bucket="profile-images"
                value={profile.profile_image_url}
                onChange={(url) =>
                  setProfile((p) => ({ ...p, profile_image_url: url }))
                }
                label="Upload portrait"
              />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full Name" htmlFor="full_name">
                <Input
                  id="full_name"
                  value={profile.full_name ?? ""}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, full_name: e.target.value }))
                  }
                  required
                />
              </Field>
              <Field label="Professional Title" htmlFor="professional_title">
                <Input
                  id="professional_title"
                  value={profile.professional_title ?? ""}
                  onChange={(e) =>
                    setProfile((p) => ({
                      ...p,
                      professional_title: e.target.value,
                    }))
                  }
                  required
                />
              </Field>
            </div>

            <Field label="Hero Headline" htmlFor="headline">
              <Input
                id="headline"
                value={profile.headline ?? ""}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, headline: e.target.value }))
                }
                required
              />
            </Field>

            <Field
              label="About Section Headline"
              htmlFor="about_headline"
              hint="Shown as the main heading in the homepage About section."
            >
              <Input
                id="about_headline"
                placeholder="Quality isn't an afterthought — it's engineered into every release."
                value={profile.about_headline ?? ""}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, about_headline: e.target.value }))
                }
              />
            </Field>

            <Field label="Short Introduction" htmlFor="short_intro">
              <Textarea
                id="short_intro"
                rows={3}
                value={profile.short_intro ?? ""}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, short_intro: e.target.value }))
                }
              />
            </Field>
          </CardContent>
        </Card>

        <Card>
          <CardHeader
            title="Biography & Focus"
            description="Long-form biography, interests, and key strengths shown on your portfolio."
          />
          <CardContent className="space-y-5">
            <Field label="Full Biography" htmlFor="full_bio">
              <Textarea
                id="full_bio"
                rows={6}
                value={profile.full_bio ?? ""}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, full_bio: e.target.value }))
                }
              />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Career Interests" htmlFor="career_interests">
                <Input
                  id="career_interests"
                  value={profile.career_interests ?? ""}
                  onChange={(e) =>
                    setProfile((p) => ({
                      ...p,
                      career_interests: e.target.value,
                    }))
                  }
                />
              </Field>
              <Field label="Technical Interests" htmlFor="technical_interests">
                <Input
                  id="technical_interests"
                  value={profile.technical_interests ?? ""}
                  onChange={(e) =>
                    setProfile((p) => ({
                      ...p,
                      technical_interests: e.target.value,
                    }))
                  }
                />
              </Field>
            </div>

            <Field
              label="Professional Strengths"
              htmlFor="strengths"
              hint="Enter one strength per line."
            >
              <Textarea
                id="strengths"
                rows={4}
                value={strengthsText}
                onChange={(e) => setStrengthsText(e.target.value)}
              />
            </Field>
          </CardContent>
        </Card>

        <Card>
          <CardHeader
            title="Contact & Availability"
            description="Location, public email, phone, and current availability status."
          />
          <CardContent className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Location" htmlFor="location">
                <Input
                  id="location"
                  value={profile.location ?? ""}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, location: e.target.value }))
                  }
                />
              </Field>
              <Field label="Availability Status" htmlFor="availability">
                <Input
                  id="availability"
                  value={profile.availability_status ?? ""}
                  onChange={(e) =>
                    setProfile((p) => ({
                      ...p,
                      availability_status: e.target.value,
                    }))
                  }
                />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Public Email" htmlFor="email">
                <Input
                  id="email"
                  type="email"
                  value={profile.email ?? ""}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, email: e.target.value }))
                  }
                />
              </Field>
              <Field label="Phone" htmlFor="phone" optional>
                <Input
                  id="phone"
                  value={profile.phone ?? ""}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, phone: e.target.value }))
                  }
                />
              </Field>
            </div>

            {feedback && (
              <Alert variant={feedback.type}>{feedback.message}</Alert>
            )}
          </CardContent>
          <CardFooter hint="Changes publish immediately to your public portfolio.">
            <Button type="submit" disabled={saving}>
              {saving ? (
                <>
                  <Spinner /> Saving…
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" /> Save Profile
                </>
              )}
            </Button>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}
