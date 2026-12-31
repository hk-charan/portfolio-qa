"use client";

import { useEffect, useRef, useState } from "react";
import {
  Mark,
  mergeAttributes,
  useEditor,
  EditorContent,
} from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import ImageExtension from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import {
  Bold,
  Italic,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Code,
  Link2,
  ImagePlus,
  Undo,
  Redo,
  Sparkles,
  Wand2,
  Check,
  Plus,
  X,
  Baseline,
  ChevronDown,
  RotateCcw,
} from "lucide-react";
import { Alert, Skeleton, Spinner } from "@/components/ui/states";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils/cn";

const PRESET_TEXT_COLORS = [
  { label: "Emerald", value: "#10B981" },
  { label: "Mint", value: "#2EE686" },
  { label: "Teal", value: "#14B8A6" },
  { label: "Sky", value: "#3B82F6" },
  { label: "Indigo", value: "#6366F1" },
  { label: "Violet", value: "#8B5CF6" },
  { label: "Amber", value: "#F59E0B" },
  { label: "Orange", value: "#F97316" },
  { label: "Rose", value: "#EF4444" },
  { label: "Slate", value: "#64748B" },
];

const TextColor = Mark.create({
  name: "textColor",
  addAttributes() {
    return {
      color: {
        default: null,
        parseHTML: (element) =>
          (element as HTMLElement).style?.color || null,
        renderHTML: (attributes) => {
          if (!attributes.color) return {};
          return { style: `color: ${attributes.color}` };
        },
      },
    };
  },
  parseHTML() {
    return [
      {
        tag: "span",
        getAttrs: (element) =>
          (element as HTMLElement).style?.color ? {} : false,
      },
    ];
  },
  renderHTML({ HTMLAttributes }) {
    return ["span", mergeAttributes(HTMLAttributes), 0];
  },
});

type AiMode = "outline" | "polish" | "expand" | "grammar" | "custom";

export interface TipTapAiContext {
  contentType: "project" | "blog";
  title?: string;
  category?: string;
  summary?: string;
  technologies?: string;
}

const AI_QUICK_ACTIONS: { mode: Exclude<AiMode, "custom">; label: string }[] = [
  { mode: "outline", label: "Suggest Outline" },
  { mode: "polish", label: "Polish & Clarify" },
  { mode: "expand", label: "Expand Draft" },
  { mode: "grammar", label: "Fix Grammar" },
];

function ToolbarButton({
  onClick,
  active = false,
  label,
  children,
}: {
  onClick: () => void;
  active?: boolean;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      title={label}
      className={cn(
        "inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-text-secondary transition-colors hover:bg-bg-inset hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
        active && "bg-accent-soft text-accent"
      )}
    >
      {children}
    </button>
  );
}

function ToolbarDivider() {
  return <span aria-hidden="true" className="mx-1 h-4 w-px bg-border" />;
}

export function TipTapEditor({
  value,
  onChange,
  placeholder = "Write your article content...",
  imageBucket = "blog-images",
  aiContext,
}: {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  imageBucket?: "blog-images" | "project-images";
  aiContext?: TipTapAiContext;
}) {
  const imageInputRef = useRef<HTMLInputElement>(null);
  const colorPickerRef = useRef<HTMLDivElement>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [colorOpen, setColorOpen] = useState(false);

  const [aiOpen, setAiOpen] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [customInstruction, setCustomInstruction] = useState("");
  const [suggestion, setSuggestion] = useState<string | null>(null);

  useEffect(() => {
    if (!colorOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        colorPickerRef.current &&
        !colorPickerRef.current.contains(e.target as Node)
      ) {
        setColorOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [colorOpen]);

  const editor = useEditor({
    immediatelyRender: false,
    shouldRerenderOnTransaction: true,
    extensions: [
      StarterKit.configure({
        link: {
          openOnClick: false,
        },
      }),
      ImageExtension,
      TextColor,
      Placeholder.configure({
        placeholder,
      }),
    ],
    content: value,
    onUpdate: ({ editor: ed }) => {
      onChange(ed.getHTML());
    },
    editorProps: {
      attributes: {
        class:
          "prose-editorial min-h-[280px] max-w-none p-5 focus:outline-none",
      },
    },
  });

  if (!editor) {
    return (
      <div className="rounded-xl border border-border bg-bg-elevated shadow-card">
        <div className="rounded-t-xl border-b border-border bg-bg-secondary/60 px-3 py-2">
          <Skeleton className="h-6 w-64" />
        </div>
        <div className="space-y-3 p-5">
          <Skeleton className="h-5 w-1/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      </div>
    );
  }

  const activeColor =
    (editor.getAttributes("textColor")?.color as string | undefined) || null;

  const applyColor = (color: string) => {
    editor.chain().focus().setMark("textColor", { color }).run();
  };

  const resetColor = () => {
    editor.chain().focus().unsetMark("textColor").run();
    setColorOpen(false);
  };

  const addLink = () => {
    const url = window.prompt("Enter URL");
    if (!url) return;
    editor.chain().focus().setLink({ href: url }).run();
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("bucket", imageBucket);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (res.ok && json.url) {
        editor.chain().focus().setImage({ src: json.url }).run();
      }
    } finally {
      setUploadingImage(false);
      if (imageInputRef.current) imageInputRef.current.value = "";
    }
  };

  const runAiAssist = async (mode: AiMode) => {
    if (!aiContext) return;
    setAiError(null);
    setAiLoading(true);
    try {
      const res = await fetch("/api/admin/ai-assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          contentType: aiContext.contentType,
          title: aiContext.title ?? "",
          category: aiContext.category ?? "",
          summary: aiContext.summary ?? "",
          technologies: aiContext.technologies ?? "",
          currentHtml: editor.getHTML(),
          customInstruction:
            mode === "custom" ? customInstruction.trim() : "",
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setAiError(json.error || "Unable to generate suggestion right now.");
        return;
      }
      setSuggestion(json.html || "");
    } catch {
      setAiError("Network error while contacting Gemini AI.");
    } finally {
      setAiLoading(false);
    }
  };

  const applyReplace = () => {
    if (!suggestion) return;
    editor.commands.setContent(suggestion);
    onChange(editor.getHTML());
    setSuggestion(null);
  };

  const applyAppend = () => {
    if (!suggestion) return;
    const current = editor.getHTML();
    const isEmpty = !current.replace(/<[^>]*>/g, "").trim();
    const merged = isEmpty ? suggestion : `${current}${suggestion}`;
    editor.commands.setContent(merged);
    onChange(editor.getHTML());
    setSuggestion(null);
  };

  return (
    <div className="rounded-xl border border-border bg-bg-elevated shadow-card transition-colors focus-within:border-border-strong">
      <input
        ref={imageInputRef}
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="hidden"
      />

      {/* Sticky Formatting Toolbar */}
      <div className="sticky top-14 z-20 flex flex-wrap items-center gap-0.5 rounded-t-xl border-b border-border bg-bg-secondary/95 px-2.5 py-1.5 backdrop-blur-md">
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBold().run()}
          active={editor.isActive("bold")}
          label="Bold"
        >
          <Bold className="h-3.5 w-3.5" />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleItalic().run()}
          active={editor.isActive("italic")}
          label="Italic"
        >
          <Italic className="h-3.5 w-3.5" />
        </ToolbarButton>

        {/* Text Color Picker */}
        <div ref={colorPickerRef} className="relative">
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => setColorOpen((o) => !o)}
            aria-label="Text color"
            aria-expanded={colorOpen}
            title="Text color"
            className={cn(
              "inline-flex h-7 cursor-pointer items-center gap-1 rounded-md px-1.5 text-[11px] font-medium text-text-secondary transition-colors hover:bg-bg-inset hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
              (colorOpen || activeColor) && "bg-accent-soft text-text-primary"
            )}
          >
            <span className="flex flex-col items-center justify-center">
              <Baseline className="h-3.5 w-3.5" />
              <span
                aria-hidden="true"
                className="h-[2.5px] w-4 rounded-full"
                style={{ backgroundColor: activeColor || "currentColor" }}
              />
            </span>
            <span>Color</span>
            <ChevronDown className="h-3 w-3 opacity-70" />
          </button>

          {colorOpen && (
            <div
              role="dialog"
              aria-label="Choose text color"
              className="absolute left-0 top-9 z-30 w-60 rounded-xl border border-border-strong bg-bg-elevated p-3 shadow-pop"
            >
              <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-text-muted">
                Text Color
              </p>

              <div className="grid grid-cols-5 gap-2">
                {PRESET_TEXT_COLORS.map((swatch) => {
                  const selected =
                    activeColor?.toLowerCase() === swatch.value.toLowerCase();
                  return (
                    <button
                      key={swatch.value}
                      type="button"
                      title={swatch.label}
                      aria-label={`Set text color to ${swatch.label}`}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        applyColor(swatch.value);
                        setColorOpen(false);
                      }}
                      className={cn(
                        "flex h-7 w-full cursor-pointer items-center justify-center rounded-lg border transition-transform hover:scale-105",
                        selected
                          ? "border-text-primary ring-2 ring-accent/40"
                          : "border-border"
                      )}
                      style={{ backgroundColor: swatch.value }}
                    >
                      {selected && (
                        <Check className="h-3.5 w-3.5 text-white drop-shadow" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-2.5">
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-text-secondary hover:text-text-primary">
                  <input
                    type="color"
                    aria-label="Custom text color"
                    value={
                      activeColor && /^#[0-9a-f]{6}$/i.test(activeColor)
                        ? activeColor
                        : "#10B981"
                    }
                    onChange={(e) => applyColor(e.target.value)}
                    className="h-6 w-7 cursor-pointer rounded border border-border bg-transparent p-0"
                  />
                  <span>Custom</span>
                </label>

                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={resetColor}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-text-secondary transition-colors hover:bg-bg-inset hover:text-text-primary"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          )}
        </div>

        <ToolbarDivider />

        <ToolbarButton
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
          active={editor.isActive("heading", { level: 2 })}
          label="Heading 2"
        >
          <Heading2 className="h-3.5 w-3.5" />
        </ToolbarButton>
        <ToolbarButton
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 3 }).run()
          }
          active={editor.isActive("heading", { level: 3 })}
          label="Heading 3"
        >
          <Heading3 className="h-3.5 w-3.5" />
        </ToolbarButton>

        <ToolbarDivider />

        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          active={editor.isActive("bulletList")}
          label="Bullet list"
        >
          <List className="h-3.5 w-3.5" />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          active={editor.isActive("orderedList")}
          label="Numbered list"
        >
          <ListOrdered className="h-3.5 w-3.5" />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          active={editor.isActive("blockquote")}
          label="Blockquote"
        >
          <Quote className="h-3.5 w-3.5" />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          active={editor.isActive("codeBlock")}
          label="Code block"
        >
          <Code className="h-3.5 w-3.5" />
        </ToolbarButton>

        <ToolbarDivider />

        <ToolbarButton
          onClick={addLink}
          active={editor.isActive("link")}
          label="Insert link"
        >
          <Link2 className="h-3.5 w-3.5" />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => imageInputRef.current?.click()}
          label="Upload image"
        >
          {uploadingImage ? (
            <Spinner className="h-3.5 w-3.5" />
          ) : (
            <ImagePlus className="h-3.5 w-3.5" />
          )}
        </ToolbarButton>

        <div className="ml-auto flex items-center gap-0.5">
          {aiContext && (
            <>
              <button
                type="button"
                onClick={() => setAiOpen((o) => !o)}
                aria-expanded={aiOpen}
                className={cn(
                  "mr-1 inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-md border px-2.5 text-[11px] font-medium transition-colors",
                  aiOpen
                    ? "border-accent/50 bg-accent-soft text-accent"
                    : "border-border bg-bg-elevated text-text-secondary hover:border-accent/40 hover:text-accent"
                )}
              >
                <Sparkles className="h-3 w-3" />
                <span>AI Assist</span>
              </button>
              <ToolbarDivider />
            </>
          )}
          <ToolbarButton
            onClick={() => editor.chain().focus().undo().run()}
            label="Undo"
          >
            <Undo className="h-3.5 w-3.5" />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().redo().run()}
            label="Redo"
          >
            <Redo className="h-3.5 w-3.5" />
          </ToolbarButton>
        </div>
      </div>

      {/* Collapsible Gemini AI Assist Panel */}
      {aiContext && aiOpen && (
        <div className="space-y-3 border-b border-border bg-accent-soft/35 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
              <Wand2 className="h-3.5 w-3.5" />
              <span>Gemini Writing Assistant</span>
            </p>
            <span className="text-[11px] text-text-muted">
              Uses your title, summary, and draft — never fabricates metrics.
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {AI_QUICK_ACTIONS.map((action) => (
              <Button
                key={action.mode}
                type="button"
                variant="secondary"
                size="sm"
                disabled={aiLoading}
                onClick={() => runAiAssist(action.mode)}
              >
                {action.label}
              </Button>
            ))}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <Input
              placeholder="Custom instruction (e.g. Add a short testing strategy section from my notes)"
              value={customInstruction}
              onChange={(e) => setCustomInstruction(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  if (!aiLoading && customInstruction.trim()) {
                    void runAiAssist("custom");
                  }
                }
              }}
              className="h-9 flex-1 bg-bg-elevated text-xs"
            />
            <Button
              type="button"
              variant="accent"
              size="sm"
              disabled={aiLoading || !customInstruction.trim()}
              onClick={() => runAiAssist("custom")}
            >
              {aiLoading ? (
                <>
                  <Spinner className="h-3.5 w-3.5" /> Generating…
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5" /> Generate
                </>
              )}
            </Button>
          </div>

          {aiLoading && (
            <p className="inline-flex items-center gap-2 text-xs text-text-secondary">
              <Spinner className="h-3.5 w-3.5" /> Thinking with Gemini…
            </p>
          )}

          {aiError && <Alert variant="danger">{aiError}</Alert>}

          {suggestion && (
            <div className="overflow-hidden rounded-lg border border-border-strong bg-bg-elevated shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-bg-secondary/60 px-3.5 py-2">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
                  AI Suggestion Preview
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  <Button
                    type="button"
                    variant="accent"
                    size="sm"
                    onClick={applyReplace}
                  >
                    <Check className="h-3.5 w-3.5" /> Replace Content
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={applyAppend}
                  >
                    <Plus className="h-3.5 w-3.5" /> Append to End
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setSuggestion(null)}
                  >
                    <X className="h-3.5 w-3.5" /> Discard
                  </Button>
                </div>
              </div>
              <div
                className="prose-editorial max-h-72 overflow-y-auto p-4 text-sm"
                dangerouslySetInnerHTML={{ __html: suggestion }}
              />
            </div>
          )}
        </div>
      )}

      {/* Independently Scrollable Editor Area */}
      <div className="scroll-thin max-h-[420px] min-h-[280px] overflow-y-auto rounded-b-xl">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
