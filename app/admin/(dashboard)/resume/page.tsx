"use client";

import { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { Profile } from "@/types/database";
import { formatFullDate } from "@/lib/utils/format";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { Alert, LoadingState } from "@/components/ui/states";
import { FileUploadField } from "@/components/admin/file-upload-field";

export default function AdminResumePage() {
  const [profile, setProfile] = useState<Partial<Profile>>({});
  const [loading, setLoading] = useState(true);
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

  const handleResumeChange = async (url: string | null, filename?: string) => {
    setFeedback(null);
    const supabase = createClient();
    const payload = {
      resume_url: url,
      resume_filename: filename ?? (url ? "Resume.pdf" : null),
      resume_updated_at: url ? new Date().toISOString() : null,
    };

    const { error } = profile.id
      ? await supabase.from("profiles").update(payload).eq("id", profile.id)
      : await supabase.from("profiles").insert(payload);

    if (!error) {
      setProfile((p) => ({ ...p, ...payload }));
      setFeedback({
        type: "success",
        message: url
          ? "Resume updated and live on portfolio."
          : "Resume removed.",
      });
    } else {
      setFeedback({ type: "danger", message: error.message });
    }
  };

  if (loading) {
    return (
      <div className="max-w-2xl">
        <LoadingState label="Loading resume…" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-text-primary">
          Resume
        </h1>
        <p className="mt-1 text-[13px] text-text-muted">
          Upload or replace your resume PDF. The public &ldquo;Download Resume&rdquo; button always uses this file.
        </p>
      </div>

      <Card>
        <CardHeader
          title="Resume Document"
          description="Uploaded files are saved immediately and linked to your portfolio."
          actions={
            profile.resume_url ? (
              <Badge variant="success" dot>
                Live
              </Badge>
            ) : (
              <Badge variant="outline">Not uploaded</Badge>
            )
          }
        />
        <CardContent className="space-y-4">
          <Field
            label="Resume File"
            hint={
              profile.resume_updated_at
                ? `Last updated ${formatFullDate(profile.resume_updated_at)}`
                : "Accepted formats: PDF, DOC, DOCX."
            }
          >
            <FileUploadField
              bucket="resume"
              value={profile.resume_url}
              onChange={handleResumeChange}
              accept=".pdf,.doc,.docx,application/pdf"
              label="Upload Resume (PDF / DOCX)"
              isDocument
            />
          </Field>

          {feedback && (
            <Alert variant={feedback.type}>{feedback.message}</Alert>
          )}
        </CardContent>
        <CardFooter
          hint={
            profile.resume_filename
              ? `Current file: ${profile.resume_filename}`
              : "No active resume file"
          }
        >
          {profile.resume_url && (
            <a
              href={profile.resume_url}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "secondary", size: "sm" })}
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Open Resume
            </a>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
