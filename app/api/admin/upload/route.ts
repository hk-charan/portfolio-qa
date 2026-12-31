import { NextResponse } from "next/server";
import { verifyAdminApiRequest } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabase/server";

const ALLOWED_BUCKETS = new Set([
  "profile-images",
  "project-images",
  "blog-images",
  "certifications",
  "resume",
]);

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

const ALLOWED_MIMES: Record<string, string[]> = {
  "profile-images": ["image/jpeg", "image/png", "image/webp", "image/avif"],
  "project-images": ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"],
  "blog-images": ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"],
  certifications: ["image/jpeg", "image/png", "image/webp", "application/pdf"],
  resume: [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ],
};

export async function POST(request: Request) {
  const { authorized } = await verifyAdminApiRequest();
  if (!authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase is not configured." },
      { status: 500 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const bucket = String(formData.get("bucket") || "");

    if (!ALLOWED_BUCKETS.has(bucket)) {
      return NextResponse.json({ error: "Invalid storage bucket." }, { status: 400 });
    }

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided." }, { status: 400 });
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "File exceeds 10MB limit." },
        { status: 400 }
      );
    }

    const allowedTypes = ALLOWED_MIMES[bucket] ?? [];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: `Unsupported file type: ${file.type}` },
        { status: 400 }
      );
    }

    const ext = file.name.split(".").pop()?.toLowerCase() || "bin";
    const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(safeName, file, {
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      return NextResponse.json(
        { error: uploadError.message },
        { status: 500 }
      );
    }

    const { data: publicUrlData } = supabase.storage
      .from(bucket)
      .getPublicUrl(safeName);

    return NextResponse.json({
      url: publicUrlData.publicUrl,
      filename: file.name,
      path: safeName,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to upload file." },
      { status: 500 }
    );
  }
}
