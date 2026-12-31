"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, ArrowUp, ArrowDown, Share2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { SocialLink } from "@/types/database";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Field } from "@/components/ui/field";
import { Badge } from "@/components/ui/badge";
import { LoadingState, EmptyState } from "@/components/ui/states";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

export default function AdminSocialLinksPage() {
  const [links, setLinks] = useState<SocialLink[]>([]);
  const [loading, setLoading] = useState(true);
  const [platform, setPlatform] = useState("");
  const [label, setLabel] = useState("");
  const [url, setUrl] = useState("");
  const [iconName, setIconName] = useState("github");

  const load = async () => {
    const supabase = createClient();
    const { data } = await supabase
      .from("social_links")
      .select("*")
      .order("display_order", { ascending: true });
    setLinks(data ?? []);
    setLoading(false);
  };

  useEffect(() => {
    void Promise.resolve().then(() => load());
  }, []);

  const addLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!platform.trim() || !url.trim()) return;
    const supabase = createClient();
    await supabase.from("social_links").insert({
      platform: platform.trim(),
      label: (label || platform).trim(),
      url: url.trim(),
      icon_name: iconName,
      display_order: links.length + 1,
      is_visible: true,
    });
    setPlatform("");
    setLabel("");
    setUrl("");
    load();
  };

  const toggleVisibility = async (link: SocialLink) => {
    const supabase = createClient();
    await supabase
      .from("social_links")
      .update({ is_visible: !link.is_visible })
      .eq("id", link.id);
    load();
  };

  const deleteLink = async (id: string) => {
    const supabase = createClient();
    await supabase.from("social_links").delete().eq("id", id);
    load();
  };

  const move = async (link: SocialLink, dir: -1 | 1) => {
    const idx = links.findIndex((l) => l.id === link.id);
    const swap = links[idx + dir];
    if (!swap) return;
    const supabase = createClient();
    await Promise.all([
      supabase
        .from("social_links")
        .update({ display_order: swap.display_order })
        .eq("id", link.id),
      supabase
        .from("social_links")
        .update({ display_order: link.display_order })
        .eq("id", swap.id),
    ]);
    load();
  };

  if (loading) {
    return <LoadingState label="Loading social links..." />;
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-text-primary">
          Social Links
        </h1>
        <p className="mt-1 text-[13px] text-text-muted">
          Manage LinkedIn, GitHub, and other professional links displayed on the public site.
        </p>
      </div>

      <Card>
        <form onSubmit={addLink}>
          <CardHeader
            title="Add Link"
            description="Connect a social profile or external contact URL."
          />
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Platform" htmlFor="sl_platform">
                <Input
                  id="sl_platform"
                  placeholder="e.g. LinkedIn"
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value)}
                  required
                />
              </Field>
              <Field label="Display Label" htmlFor="sl_label" optional>
                <Input
                  id="sl_label"
                  placeholder="e.g. LinkedIn"
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                />
              </Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="URL" htmlFor="sl_url" className="sm:col-span-2">
                <Input
                  id="sl_url"
                  type="url"
                  placeholder="https://linkedin.com/in/..."
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  required
                />
              </Field>
              <Field label="Icon" htmlFor="sl_icon">
                <Select
                  id="sl_icon"
                  value={iconName}
                  onChange={(e) => setIconName(e.target.value)}
                >
                  <option value="github">GitHub</option>
                  <option value="linkedin">LinkedIn</option>
                  <option value="twitter">Twitter / X</option>
                  <option value="instagram">Instagram</option>
                  <option value="whatsapp">WhatsApp</option>
                  <option value="telegram">Telegram</option>
                  <option value="youtube">YouTube</option>
                  <option value="discord">Discord</option>
                  <option value="snapchat">Snapchat</option>
                  <option value="facebook">Facebook</option>
                  <option value="leetcode">LeetCode</option>
                  <option value="hackerrank">HackerRank</option>
                  <option value="globe">Website</option>
                  <option value="mail">Email</option>
                  <option value="link">External Link</option>
                </Select>
              </Field>
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" variant="primary" size="sm">
              <Plus className="h-3.5 w-3.5" /> Add Social Link
            </Button>
          </CardFooter>
        </form>
      </Card>

      {links.length === 0 ? (
        <EmptyState
          icon={Share2}
          title="No social links added yet"
          description="Add your GitHub, LinkedIn, or website link above."
        />
      ) : (
        <Card>
          <CardHeader
            title="Configured Links"
            description={`${links.length} link${links.length === 1 ? "" : "s"}`}
          />
          <div className="divide-y divide-border">
            {links.map((link, idx) => (
              <div
                key={link.id}
                className="flex flex-col gap-3 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-medium text-text-primary">
                      {link.label}
                    </p>
                    <Badge variant="default">{link.icon_name}</Badge>
                    <Badge
                      variant={link.is_visible ? "success" : "outline"}
                      dot
                    >
                      {link.is_visible ? "Visible" : "Hidden"}
                    </Badge>
                  </div>
                  <p className="text-xs text-text-muted truncate">{link.url}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => toggleVisibility(link)}
                  >
                    {link.is_visible ? "Hide" : "Show"}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    disabled={idx === 0}
                    onClick={() => move(link, -1)}
                    aria-label="Move up"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    disabled={idx === links.length - 1}
                    onClick={() => move(link, 1)}
                    aria-label="Move down"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    type="button"
                    variant="danger-ghost"
                    size="icon-sm"
                    onClick={() => deleteLink(link.id)}
                    aria-label={`Delete ${link.label}`}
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
