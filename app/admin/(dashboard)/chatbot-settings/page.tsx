"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { ChatbotSettings } from "@/types/database";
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

export default function AdminChatbotSettingsPage() {
  const [settings, setSettings] = useState<Partial<ChatbotSettings>>({
    is_enabled: true,
    enable_bot_animation: true,
    assistant_name: "Charan's Assistant",
    welcome_message: "",
    accent_label: "Portfolio Assistant",
  });
  const [questionsText, setQuestionsText] = useState("");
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
        .from("chatbot_settings")
        .select("*")
        .limit(1)
        .maybeSingle();
      if (data) {
        setSettings(data);
        setQuestionsText((data.suggested_questions ?? []).join("\n"));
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
      is_enabled: Boolean(settings.is_enabled),
      enable_bot_animation: settings.enable_bot_animation ?? true,
      assistant_name: settings.assistant_name || "Charan's Assistant",
      welcome_message: settings.welcome_message || "",
      accent_label: settings.accent_label || "Portfolio Assistant",
      suggested_questions: questionsText
        .split("\n")
        .map((q) => q.trim())
        .filter(Boolean),
    };

    const { error } = settings.id
      ? await supabase
          .from("chatbot_settings")
          .update(payload)
          .eq("id", settings.id)
      : await supabase.from("chatbot_settings").insert(payload);

    setSaving(false);
    setFeedback(
      error
        ? { type: "danger", message: error.message }
        : { type: "success", message: "Chatbot settings saved." }
    );
  };

  if (loading) {
    return (
      <div className="max-w-2xl">
        <LoadingState label="Loading chatbot settings…" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-text-primary">
          Chatbot Settings
        </h1>
        <p className="mt-1 text-[13px] text-text-muted">
          Enable or disable the public AI assistant and customize its welcome message and suggested prompts.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <Card>
          <CardHeader
            title="Assistant Availability"
            description="Control visibility and access to the portfolio AI endpoint."
          />
          <CardContent className="divide-y divide-border py-1">
            <SwitchRow
              id="chatbot_enabled"
              title="Enable Public AI Chatbot"
              description="When disabled, the launcher is hidden and the /api/chatbot endpoint rejects requests."
              checked={Boolean(settings.is_enabled)}
              onCheckedChange={(checked) =>
                setSettings((s) => ({ ...s, is_enabled: checked }))
              }
            />
            <SwitchRow
              id="chatbot_animation_enabled"
              title="Enable QA Bot Animation"
              description="When enabled (default), the QA robot patrols, inspects bugs, and animates on desktop. Mobile always uses the calm blinking-face bot."
              checked={settings.enable_bot_animation ?? true}
              onCheckedChange={(checked) =>
                setSettings((s) => ({ ...s, enable_bot_animation: checked }))
              }
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader
            title="Persona & Prompts"
            description="Configure the assistant display name, welcome message, and quick-start prompts."
          />
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Assistant Name" htmlFor="assistant_name">
                <Input
                  id="assistant_name"
                  value={settings.assistant_name ?? ""}
                  onChange={(e) =>
                    setSettings((s) => ({
                      ...s,
                      assistant_name: e.target.value,
                    }))
                  }
                />
              </Field>
              <Field label="Subtitle Label" htmlFor="accent_label">
                <Input
                  id="accent_label"
                  value={settings.accent_label ?? ""}
                  onChange={(e) =>
                    setSettings((s) => ({ ...s, accent_label: e.target.value }))
                  }
                />
              </Field>
            </div>

            <Field label="Welcome Message" htmlFor="welcome_message">
              <Textarea
                id="welcome_message"
                rows={3}
                value={settings.welcome_message ?? ""}
                onChange={(e) =>
                  setSettings((s) => ({
                    ...s,
                    welcome_message: e.target.value,
                  }))
                }
              />
            </Field>

            <Field
              label="Suggested Questions"
              htmlFor="suggested_questions"
              hint="Enter one prompt per line."
            >
              <Textarea
                id="suggested_questions"
                rows={5}
                value={questionsText}
                onChange={(e) => setQuestionsText(e.target.value)}
              />
            </Field>

            {feedback && (
              <Alert variant={feedback.type}>{feedback.message}</Alert>
            )}
          </CardContent>
          <CardFooter hint="Applies immediately to new chat sessions.">
            <Button type="submit" disabled={saving}>
              {saving ? (
                <>
                  <Spinner /> Saving…
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" /> Save Chatbot Settings
                </>
              )}
            </Button>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}
