"use client";

import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Send, Trash2, Pause, Play } from "lucide-react";
import type { ChatbotSettings } from "@/types/database";
import { QaBotFaceAvatar, QaMascot } from "@/components/chatbot/qa-mascot";
import { cn } from "@/lib/utils/cn";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

function renderInlineMarkdown(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong
          key={idx}
          className="font-semibold text-[#0B1411] dark:text-white"
        >
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={idx}
          className="rounded bg-[#ECFDF5] px-1 py-0.5 font-mono text-[11.5px] text-[#047857] dark:bg-white/10 dark:text-[#6EE7B7]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function FormattedChatMessage({ content }: { content: string }) {
  const lines = content.split(/\r?\n/);

  return (
    <div className="space-y-1.5 break-words">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) {
          return <div key={idx} className="h-1" />;
        }

        const bulletMatch = line.match(/^[-*•]\s+(.*)$/);
        if (bulletMatch) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-0.5">
              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#059669] dark:bg-[#2EE686]" />
              <span className="flex-1 leading-relaxed">
                {renderInlineMarkdown(bulletMatch[1])}
              </span>
            </div>
          );
        }

        const numMatch = line.match(/^(\d+\.)\s+(.*)$/);
        if (numMatch) {
          return (
            <div key={idx} className="flex items-start gap-1.5 pl-0.5">
              <span className="shrink-0 font-mono text-[11px] font-semibold text-[#059669] dark:text-[#2EE686]">
                {numMatch[1]}
              </span>
              <span className="flex-1 leading-relaxed">
                {renderInlineMarkdown(numMatch[2])}
              </span>
            </div>
          );
        }

        return (
          <p key={idx} className="leading-relaxed">
            {renderInlineMarkdown(line)}
          </p>
        );
      })}
    </div>
  );
}

export function PortfolioChatbot({
  settings,
}: {
  settings: ChatbotSettings;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [userAnimationsDisabled, setUserAnimationsDisabled] = useState(true);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const idCounterRef = useRef(0);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  if (!settings.is_enabled) {
    return null;
  }

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    setError(null);
    idCounterRef.current += 1;
    const userMsg: ChatMessage = {
      id: `user-${idCounterRef.current}`,
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const res = await fetch("/api/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          message: trimmed,
          history: messages.slice(-10).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await res.json();

      if (controller.signal.aborted) return;

      if (!res.ok) {
        setError(data.error || "Unable to get a response right now.");
        return;
      }

      idCounterRef.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${idCounterRef.current}`,
          role: "assistant",
          content: data.reply,
        },
      ]);
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === "AbortError") {
        return;
      }
      if (!controller.signal.aborted) {
        setError("Network error. Please try again.");
      }
    } finally {
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
        setIsLoading(false);
      }
    }
  };

  const clearConversation = () => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsLoading(false);
    setMessages([]);
    setError(null);
  };

  const adminAnimationEnabled = settings.enable_bot_animation ?? true;
  const effectiveAnimationsEnabled =
    adminAnimationEnabled && !userAnimationsDisabled;

  return (
    <div className="fixed bottom-3.5 right-3.5 z-50 flex flex-col items-end sm:bottom-5 sm:right-5">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label={settings.assistant_name}
            className="mb-2 flex h-[min(540px,calc(100dvh-7.5rem))] w-[min(395px,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-2xl border border-[#CFE0D8] bg-[#F7FBF9]/98 text-[#0B1411] shadow-lg backdrop-blur-xl dark:border-white/12 dark:bg-[#090F14]/98 dark:text-[#F3F6F8]"
          >
            {/* Top Emerald Accent Hairline */}
            <div
              aria-hidden="true"
              className="h-[2px] w-full shrink-0 bg-gradient-to-r from-[#059669] via-[#10B981]/60 to-transparent dark:from-[#2EE686] dark:via-[#2EE686]/50"
            />

            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[#DDE9E3] bg-[#EFF6F2]/90 px-4 py-2.5 dark:border-white/10 dark:bg-[#0C141B]/95">
              <div className="flex min-w-0 items-center gap-2.5">
                <QaBotFaceAvatar className="h-9 w-10 shrink-0" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold leading-tight text-[#0B1411] dark:text-white">
                    {settings.assistant_name}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 truncate font-mono text-[10px] uppercase tracking-[0.08em] text-[#4A5E56] dark:text-[#8A96A8]">
                    <span className="relative flex h-1.5 w-1.5 shrink-0">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#059669] opacity-75 dark:bg-[#2EE686]" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#059669] dark:bg-[#2EE686]" />
                    </span>
                    <span className="truncate">
                      Online · {settings.accent_label || "AI Assistant"}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={clearConversation}
                    aria-label="Clear conversation"
                    title="Clear conversation"
                    className="rounded-lg p-1.5 text-[#566C63] transition-colors hover:bg-white hover:text-[#059669] dark:text-[#8A96A8] dark:hover:bg-white/10 dark:hover:text-[#2EE686]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                  className="rounded-lg p-1.5 text-[#566C63] transition-colors hover:bg-white hover:text-[#0B1411] dark:text-[#8A96A8] dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Dedicated Mascot Animation Control Bar (Desktop) */}
            {adminAnimationEnabled && (
              <div className="hidden items-center justify-between gap-3 border-b border-[#DDE9E3] bg-[#F4F9F6] px-4 py-2 dark:border-white/10 dark:bg-[#0A1117] md:flex">
                <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[#4A5E56] dark:text-[#8A96A8]">
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full",
                      userAnimationsDisabled
                        ? "bg-[#EF4444] shadow-[0_0_8px_rgba(239,68,68,0.6)] dark:bg-[#F87171]"
                        : "bg-[#059669] shadow-[0_0_8px_rgba(5,150,105,0.5)] dark:bg-[#2EE686]"
                    )}
                  />
                  <span>
                    {userAnimationsDisabled
                      ? "Animation: Disabled"
                      : "Animation: Enabled"}
                  </span>
                </span>

                <button
                  type="button"
                  onClick={() => setUserAnimationsDisabled((prev) => !prev)}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors",
                    userAnimationsDisabled
                      ? "border-[#EF4444]/35 bg-[#FEF2F2] text-[#DC2626] hover:border-[#059669]/45 hover:bg-[#ECFDF5] hover:text-[#047857] dark:border-[#F87171]/35 dark:bg-[#2A1116] dark:text-[#F87171] dark:hover:border-[#2EE686]/45 dark:hover:bg-[#0D211B] dark:hover:text-[#2EE686]"
                      : "border-[#059669]/35 bg-[#ECFDF5] text-[#047857] hover:border-[#EF4444]/40 hover:bg-[#FEF2F2] hover:text-[#DC2626] dark:border-[#2EE686]/35 dark:bg-[#0D211B] dark:text-[#2EE686] dark:hover:border-[#F87171]/40 dark:hover:bg-[#2A1116] dark:hover:text-[#F87171]"
                  )}
                >
                  {userAnimationsDisabled ? (
                    <>
                      <Play className="h-2.5 w-2.5" />
                      <span>Enable Animation</span>
                    </>
                  ) : (
                    <>
                      <Pause className="h-2.5 w-2.5" />
                      <span>Disable Animation</span>
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Messages */}
            <div
              ref={scrollRef}
              className="scroll-thin hero-grid flex-1 space-y-3.5 overflow-y-auto bg-[#F4F9F6]/70 p-4 text-sm dark:bg-[#070B0F]/70"
            >
              {/* Welcome message */}
              <div className="max-w-[90%] rounded-2xl rounded-tl-sm border border-[#CFE0D8] bg-white/95 px-3.5 py-2.5 text-[13px] leading-relaxed text-[#0B1411] dark:border-white/10 dark:bg-[#0C1319]/95 dark:text-[#E2E8F0]">
                {settings.welcome_message}
              </div>

              {/* Suggested Questions */}
              {messages.length === 0 &&
                settings.suggested_questions &&
                settings.suggested_questions.length > 0 && (
                  <div className="space-y-2 pt-1">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#566C63] dark:text-[#7D8A9C]">
                      Suggested questions
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {settings.suggested_questions.map((q, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => sendMessage(q)}
                          className="cursor-pointer rounded-full border border-[#CFE0D8] bg-white/90 px-3 py-1.5 text-left text-xs font-medium text-[#2E4039] transition-colors hover:border-[#059669]/50 hover:bg-[#ECFDF5] hover:text-[#047857] dark:border-white/12 dark:bg-[#101820]/90 dark:text-[#C5CFD9] dark:hover:border-[#2EE686]/45 dark:hover:bg-[#0D211B] dark:hover:text-[#2EE686]"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed",
                    msg.role === "user"
                      ? "ml-auto whitespace-pre-wrap rounded-tr-sm bg-[#059669] text-white dark:bg-[#2EE686] dark:text-[#05120C]"
                      : "mr-auto rounded-tl-sm border border-[#CFE0D8] bg-white/95 text-[#0B1411] dark:border-white/10 dark:bg-[#0C1319]/95 dark:text-[#E2E8F0]"
                  )}
                >
                  {msg.role === "assistant" ? (
                    <FormattedChatMessage content={msg.content} />
                  ) : (
                    msg.content
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="mr-auto inline-flex items-center gap-2 rounded-2xl rounded-tl-sm border border-[#CFE0D8] bg-white/95 px-3.5 py-2.5 dark:border-white/10 dark:bg-[#0C1319]/95">
                  <span className="flex items-center gap-1">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#059669] [animation-delay:-0.3s] dark:bg-[#2EE686]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#059669] [animation-delay:-0.15s] dark:bg-[#2EE686]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#059669] dark:bg-[#2EE686]" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#566C63] dark:text-[#8A96A8]">
                    Thinking
                  </span>
                </div>
              )}

              {error && (
                <div className="rounded-xl border border-danger/30 bg-danger-soft px-3 py-2 text-xs text-danger">
                  {error}
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="border-t border-[#DDE9E3] bg-white/95 p-3 dark:border-white/10 dark:bg-[#0C1319]/95"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Charan's work..."
                  maxLength={600}
                  disabled={isLoading}
                  aria-label="Ask a question about Charan's portfolio"
                  className="h-10 flex-1 rounded-xl border border-[#CFE0D8] bg-[#F8FCFA] px-3.5 text-sm text-[#0B1411] placeholder:text-[#6B8178] transition-colors focus:border-[#059669] focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#101820] dark:text-[#F3F6F8] dark:placeholder:text-[#64748B] dark:focus:border-[#2EE686] dark:focus:bg-[#0B1117]"
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  aria-label="Send message"
                  className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#059669] text-white transition-colors hover:bg-[#047857] disabled:opacity-40 dark:bg-[#2EE686] dark:text-[#05120C] dark:hover:bg-[#47F098]"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Autonomous QA Robot Mascot (or blinking face-only when animations disabled / mobile) */}
      <QaMascot
        isOpen={isOpen}
        isThinking={isLoading}
        animationsEnabled={effectiveAnimationsEnabled}
        assistantName={settings.assistant_name}
        onToggle={() => setIsOpen((prev) => !prev)}
      />
    </div>
  );
}
