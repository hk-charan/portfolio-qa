"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Check,
  Inbox,
  Mail,
  RefreshCw,
  Search,
  Trash2,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { ContactMessage } from "@/types/database";
import { formatFullDate } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Alert, EmptyState, LoadingState } from "@/components/ui/states";

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "unread" | "replied">("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<ContactMessage | null>(null);
  const [retryingId, setRetryingId] = useState<string | null>(null);

  const load = async () => {
    const supabase = createClient();
    const { data } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });
    const rows = data ?? [];
    setMessages(rows);
    setSelected((prev) =>
      prev ? (rows.find((m) => m.id === prev.id) ?? null) : null
    );
    setLoading(false);
  };

  useEffect(() => {
    void Promise.resolve().then(() => load());
  }, []);

  const counts = useMemo(() => {
    let unread = 0;
    let replied = 0;
    for (const m of messages) {
      if (!m.is_read) unread += 1;
      if (m.is_replied) replied += 1;
    }
    return { all: messages.length, unread, replied };
  }, [messages]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return messages.filter((m) => {
      if (filter === "unread" && m.is_read) return false;
      if (filter === "replied" && !m.is_replied) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.subject.toLowerCase().includes(q) ||
        m.message.toLowerCase().includes(q)
      );
    });
  }, [messages, filter, search]);

  const openMessage = async (msg: ContactMessage) => {
    setSelected(msg.is_read ? msg : { ...msg, is_read: true });
    if (!msg.is_read) {
      const supabase = createClient();
      await supabase
        .from("contact_messages")
        .update({ is_read: true })
        .eq("id", msg.id);
      load();
    }
  };

  const toggleField = async (
    msg: ContactMessage,
    field: "is_read" | "is_replied"
  ) => {
    const supabase = createClient();
    await supabase
      .from("contact_messages")
      .update({ [field]: !msg[field] })
      .eq("id", msg.id);
    if (selected?.id === msg.id) {
      setSelected({ ...msg, [field]: !msg[field] });
    }
    load();
  };

  const deleteMessage = async (id: string) => {
    const supabase = createClient();
    await supabase.from("contact_messages").delete().eq("id", id);
    if (selected?.id === id) setSelected(null);
    load();
  };

  const retryEmail = async (id: string) => {
    setRetryingId(id);
    try {
      await fetch(`/api/admin/messages/${id}/retry-email`, { method: "POST" });
      await load();
    } finally {
      setRetryingId(null);
    }
  };

  if (loading) {
    return <LoadingState label="Loading messages…" />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-text-primary">
            Messages
          </h1>
          <p className="mt-1 text-[13px] text-text-muted">
            Review contact form submissions, manage status, and retry failed email notifications.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {counts.unread > 0 && (
            <Badge variant="accent" dot>
              {counts.unread} unread
            </Badge>
          )}
          <Badge variant="default">{counts.all} total</Badge>
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:min-h-[600px]">
          {/* Left Pane: Search, Filter & Message List */}
          <div className="flex flex-col border-b border-border lg:col-span-5 lg:border-b-0 lg:border-r">
            <div className="space-y-2.5 border-b border-border bg-bg-secondary/40 p-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-text-muted" />
                <Input
                  type="search"
                  placeholder="Search sender, subject, or body…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="h-8 pl-8 text-[13px]"
                />
              </div>

              <div className="grid grid-cols-3 gap-1 rounded-lg border border-border bg-bg-inset p-0.5">
                {(["all", "unread", "replied"] as const).map((f) => {
                  const active = filter === f;
                  const label = f.charAt(0).toUpperCase() + f.slice(1);
                  return (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFilter(f)}
                      aria-pressed={active}
                      className={cn(
                        "flex cursor-pointer items-center justify-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-all",
                        active
                          ? "bg-bg-elevated text-text-primary shadow-card"
                          : "text-text-muted hover:text-text-primary"
                      )}
                    >
                      <span>{label}</span>
                      <span className="text-[11px] tabular-nums opacity-75">
                        {counts[f]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="max-h-[400px] flex-1 divide-y divide-border overflow-y-auto scroll-thin lg:max-h-[560px]">
              {filtered.length === 0 ? (
                <div className="p-5">
                  <EmptyState
                    icon={Mail}
                    title="No messages found"
                    description={
                      search
                        ? "Try adjusting your search query or status filter."
                        : "Contact form submissions will appear here."
                    }
                  />
                </div>
              ) : (
                filtered.map((msg) => {
                  const isSelected = selected?.id === msg.id;
                  return (
                    <button
                      key={msg.id}
                      type="button"
                      onClick={() => openMessage(msg)}
                      className={cn(
                        "relative w-full cursor-pointer px-4 py-3 text-left transition-colors hover:bg-bg-secondary/50",
                        isSelected && "bg-bg-secondary/80"
                      )}
                    >
                      {isSelected && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-y-0 left-0 w-0.5 bg-accent"
                        />
                      )}
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-2">
                          {!msg.is_read && (
                            <span
                              aria-label="Unread"
                              className="h-2 w-2 shrink-0 rounded-full bg-accent"
                            />
                          )}
                          <span
                            className={cn(
                              "truncate text-[13px] text-text-primary",
                              !msg.is_read ? "font-semibold" : "font-medium"
                            )}
                          >
                            {msg.name}
                          </span>
                        </div>
                        <span className="shrink-0 text-[11px] tabular-nums text-text-muted">
                          {formatFullDate(msg.created_at)}
                        </span>
                      </div>

                      <div className="mt-1 flex items-center justify-between gap-2">
                        <p className="truncate text-xs font-medium text-text-secondary">
                          {msg.subject}
                        </p>
                        {msg.is_replied && (
                          <Badge variant="success" className="shrink-0">
                            Replied
                          </Badge>
                        )}
                      </div>

                      <p className="mt-1 truncate text-xs text-text-muted">
                        {msg.message}
                      </p>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Pane: Message Reading View */}
          <div className="flex flex-col bg-bg-elevated lg:col-span-7">
            {selected ? (
              <>
                <div className="space-y-3 border-b border-border px-5 py-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-base font-semibold tracking-tight text-text-primary">
                          {selected.subject}
                        </h2>
                        {!selected.is_read ? (
                          <StatusBadge status="unread" />
                        ) : selected.is_replied ? (
                          <Badge variant="success" dot>
                            Replied
                          </Badge>
                        ) : (
                          <Badge variant="default" dot>
                            Read
                          </Badge>
                        )}
                      </div>
                      <p className="text-[13px] text-text-secondary">
                        From{" "}
                        <span className="font-medium text-text-primary">
                          {selected.name}
                        </span>{" "}
                        (
                        <a
                          href={`mailto:${selected.email}`}
                          className="text-accent hover:underline"
                        >
                          {selected.email}
                        </a>
                        )
                      </p>
                      <p className="text-xs text-text-muted">
                        {new Date(selected.created_at).toLocaleString()}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => toggleField(selected, "is_read")}
                      >
                        {selected.is_read ? "Mark Unread" : "Mark Read"}
                      </Button>
                      <Button
                        size="sm"
                        variant={selected.is_replied ? "primary" : "secondary"}
                        onClick={() => toggleField(selected, "is_replied")}
                      >
                        <Check className="h-3.5 w-3.5" />
                        {selected.is_replied ? "Replied" : "Mark Replied"}
                      </Button>
                      <Button
                        size="sm"
                        variant="danger-ghost"
                        onClick={() => deleteMessage(selected.id)}
                        aria-label="Delete message"
                        title="Delete message"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto px-5 py-5 scroll-thin">
                  <div className="whitespace-pre-wrap text-sm leading-relaxed text-text-primary">
                    {selected.message}
                  </div>
                </div>

                <div className="space-y-3 border-t border-border bg-bg-secondary/50 px-5 py-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge
                        variant={
                          selected.notification_email_sent
                            ? "success"
                            : "warning"
                        }
                        dot
                      >
                        Notification{" "}
                        {selected.notification_email_sent ? "sent" : "not sent"}
                      </Badge>
                      <Badge
                        variant={
                          selected.acknowledgement_email_sent
                            ? "success"
                            : "warning"
                        }
                        dot
                      >
                        Acknowledgement{" "}
                        {selected.acknowledgement_email_sent
                          ? "sent"
                          : "not sent"}
                      </Badge>
                    </div>

                    <Button
                      size="sm"
                      variant="outline"
                      disabled={retryingId === selected.id}
                      onClick={() => retryEmail(selected.id)}
                    >
                      <RefreshCw
                        className={cn(
                          "h-3.5 w-3.5",
                          retryingId === selected.id && "animate-spin"
                        )}
                      />
                      {retryingId === selected.id ? "Retrying…" : "Retry Email"}
                    </Button>
                  </div>

                  {selected.email_error && (
                    <Alert variant="danger">{selected.email_error}</Alert>
                  )}
                </div>
              </>
            ) : (
              <div className="flex flex-1 items-center justify-center p-6">
                <EmptyState
                  icon={Inbox}
                  title="Select a message"
                  description="Choose a contact submission from the inbox list to read its contents and manage email delivery."
                  className="w-full max-w-md"
                />
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
