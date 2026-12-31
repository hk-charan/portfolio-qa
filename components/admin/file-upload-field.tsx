"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Upload, X, FileText, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Alert, Spinner } from "@/components/ui/states";

export function FileUploadField({
  bucket,
  value,
  onChange,
  accept = "image/*",
  label = "Upload file",
  isDocument = false,
}: {
  bucket:
    | "profile-images"
    | "project-images"
    | "blog-images"
    | "certifications"
    | "resume";
  value: string | null | undefined;
  onChange: (url: string | null, filename?: string) => void;
  accept?: string;
  label?: string;
  isDocument?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("bucket", bucket);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Upload failed");
        return;
      }
      onChange(json.url, json.filename);
    } catch {
      setError("Network error while uploading");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const isImagePreview = Boolean(value && !isDocument && !value.endsWith(".pdf"));

  return (
    <div className="space-y-3">
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleFile}
        className="hidden"
      />

      {isImagePreview && value ? (
        <div className="group relative h-40 w-64 overflow-hidden rounded-xl border border-border bg-bg-inset shadow-card">
          <Image src={value} alt={label} fill sizes="256px" className="object-cover" />
          <button
            type="button"
            onClick={() => onChange(null)}
            aria-label="Remove file"
            title="Remove file"
            className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-bg-elevated/90 text-text-primary shadow-card backdrop-blur-sm transition-colors hover:border-danger/40 hover:text-danger"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : value ? (
        <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-bg-inset px-3 py-2 text-xs shadow-card">
          <a
            href={value}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-w-0 items-center gap-2 font-mono text-xs text-text-primary hover:text-accent"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded border border-border bg-bg-elevated text-accent">
              <FileText className="h-3.5 w-3.5" />
            </span>
            <span className="truncate">{value}</span>
            <ExternalLink className="h-3 w-3 shrink-0 text-text-muted" />
          </a>
          <button
            type="button"
            onClick={() => onChange(null)}
            aria-label="Remove file"
            title="Remove file"
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-text-muted transition-colors hover:bg-danger-soft hover:text-danger"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : null}

      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
        >
          {uploading ? (
            <>
              <Spinner className="h-3.5 w-3.5" />
              <span>Uploading...</span>
            </>
          ) : (
            <>
              <Upload className="h-3.5 w-3.5" />
              <span>{value ? `Replace (${label})` : label}</span>
            </>
          )}
        </Button>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}
    </div>
  );
}
