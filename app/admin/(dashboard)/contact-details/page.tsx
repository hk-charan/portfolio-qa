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

export default function AdminContactDetailsPage() {
  const [profile, setProfile] = useState<Partial<Profile>>({});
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
      if (data) setProfile(data);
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
      email: profile.email || "",
      phone: profile.phone || "",
      location: profile.location || "",
      contact_heading: profile.contact_heading || "Get in touch",
      contact_description: profile.contact_description || "",
      email_reply_subject:
        profile.email_reply_subject || "Thanks for reaching out — H K Charan",
      email_reply_heading: profile.email_reply_heading || "Message Received",
      email_reply_body:
        profile.email_reply_body ||
        'Hi {{name}},\n\nThank you for reaching out! I have received your message regarding "{{subject}}" and will review it shortly.',
      email_reply_signature:
        profile.email_reply_signature ||
        "H K Charan\nSDET / QA Automation Engineer",
    };

    const { error } = profile.id
      ? await supabase.from("profiles").update(payload).eq("id", profile.id)
      : await supabase.from("profiles").insert(payload);

    setSaving(false);
    setFeedback(
      error
        ? { type: "danger", message: error.message }
        : { type: "success", message: "Contact details updated." }
    );
  };

  if (loading) {
    return (
      <div className="max-w-2xl">
        <LoadingState label="Loading contact details…" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-text-primary">
          Contact Details
        </h1>
        <p className="mt-1 text-[13px] text-text-muted">
          Edit the public contact section heading, description, and direct details.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <Card>
          <CardHeader
            title="Contact Section Copy"
            description="Heading and introductory text shown alongside your contact form."
          />
          <CardContent className="space-y-4">
            <Field label="Contact Heading" htmlFor="contact_heading">
              <Input
                id="contact_heading"
                value={profile.contact_heading ?? ""}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, contact_heading: e.target.value }))
                }
              />
            </Field>

            <Field label="Contact Description" htmlFor="contact_description">
              <Textarea
                id="contact_description"
                rows={3}
                value={profile.contact_description ?? ""}
                onChange={(e) =>
                  setProfile((p) => ({
                    ...p,
                    contact_description: e.target.value,
                  }))
                }
              />
            </Field>
          </CardContent>
        </Card>

        <Card>
          <CardHeader
            title="Direct Channels"
            description="Email address, phone number, and location displayed publicly."
          />
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Public Email" htmlFor="c_email">
                <Input
                  id="c_email"
                  type="email"
                  value={profile.email ?? ""}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, email: e.target.value }))
                  }
                />
              </Field>
              <Field label="Phone" htmlFor="c_phone" optional>
                <Input
                  id="c_phone"
                  value={profile.phone ?? ""}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, phone: e.target.value }))
                  }
                />
              </Field>
            </div>

            <Field label="Location" htmlFor="c_location">
              <Input
                id="c_location"
                value={profile.location ?? ""}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, location: e.target.value }))
                }
              />
            </Field>
          </CardContent>
        </Card>

        <Card>
          <CardHeader
            title="Auto-Reply Email Template"
            description="Customize the confirmation email automatically sent to visitors who submit the contact form."
          />
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Email Subject" htmlFor="email_reply_subject">
                <Input
                  id="email_reply_subject"
                  placeholder="Thanks for reaching out — H K Charan"
                  value={profile.email_reply_subject ?? ""}
                  onChange={(e) =>
                    setProfile((p) => ({
                      ...p,
                      email_reply_subject: e.target.value,
                    }))
                  }
                />
              </Field>
              <Field label="Email Heading" htmlFor="email_reply_heading">
                <Input
                  id="email_reply_heading"
                  placeholder="Message Received"
                  value={profile.email_reply_heading ?? ""}
                  onChange={(e) =>
                    setProfile((p) => ({
                      ...p,
                      email_reply_heading: e.target.value,
                    }))
                  }
                />
              </Field>
            </div>

            <Field
              label="Email Message"
              htmlFor="email_reply_body"
              hint="Supports {{name}} and {{subject}} placeholders."
            >
              <Textarea
                id="email_reply_body"
                rows={5}
                placeholder={'Hi {{name}},\n\nThank you for reaching out regarding "{{subject}}"...'}
                value={profile.email_reply_body ?? ""}
                onChange={(e) =>
                  setProfile((p) => ({
                    ...p,
                    email_reply_body: e.target.value,
                  }))
                }
              />
            </Field>

            <Field
              label="Email Signature"
              htmlFor="email_reply_signature"
              hint="First line appears in bold; additional lines appear below it."
            >
              <Textarea
                id="email_reply_signature"
                rows={2}
                placeholder={"H K Charan\nSDET / QA Automation Engineer"}
                value={profile.email_reply_signature ?? ""}
                onChange={(e) =>
                  setProfile((p) => ({
                    ...p,
                    email_reply_signature: e.target.value,
                  }))
                }
              />
            </Field>

            {feedback && (
              <Alert variant={feedback.type}>{feedback.message}</Alert>
            )}
          </CardContent>
          <CardFooter hint="Displayed on your public contact page and used for auto-reply emails.">
            <Button type="submit" disabled={saving}>
              {saving ? (
                <>
                  <Spinner /> Saving…
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" /> Save Contact Details
                </>
              )}
            </Button>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}
