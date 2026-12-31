import { NextResponse } from "next/server";
import { analyticsEventSchema } from "@/lib/validations/portfolio";
import { createAdminClient } from "@/lib/supabase/admin";
import { createPublicClient } from "@/lib/supabase/public";

function parseUserAgentFamily(ua: string | null): string {
  if (!ua) return "Other";
  if (/mobile|android|iphone/i.test(ua)) return "Mobile";
  if (/tablet|ipad/i.test(ua)) return "Tablet";
  return "Desktop";
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const parsed = analyticsEventSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    const supabase = createAdminClient() ?? createPublicClient();
    if (!supabase) {
      return NextResponse.json({ ok: true, skipped: true });
    }

    const { path, entity_type, entity_slug, referrer, session_token } =
      parsed.data;
    const uaFamily = parseUserAgentFamily(request.headers.get("user-agent"));

    // Find or create visitor session (no IP addresses stored)
    let sessionId: string | null = null;
    const { data: existingSession } = await supabase
      .from("visitor_sessions")
      .select("id")
      .eq("session_token", session_token)
      .maybeSingle();

    if (existingSession?.id) {
      sessionId = existingSession.id;
      await supabase
        .from("visitor_sessions")
        .update({ last_seen_at: new Date().toISOString() })
        .eq("id", sessionId);
    } else {
      const { data: createdSession } = await supabase
        .from("visitor_sessions")
        .insert({
          session_token,
          first_path: path,
          referrer: referrer || null,
          user_agent_family: uaFamily,
        })
        .select("id")
        .maybeSingle();
      sessionId = createdSession?.id ?? null;
    }

    await supabase.from("page_views").insert({
      session_id: sessionId,
      path,
      entity_type,
      entity_slug: entity_slug || null,
      referrer: referrer || null,
    });

    // Increment view_count on published project or blog post
    if (entity_type === "project" && entity_slug) {
      const { data: proj } = await supabase
        .from("projects")
        .select("id, view_count")
        .eq("slug", entity_slug)
        .eq("status", "published")
        .maybeSingle();
      if (proj) {
        await supabase
          .from("projects")
          .update({ view_count: (proj.view_count || 0) + 1 })
          .eq("id", proj.id);
      }
    } else if (entity_type === "blog" && entity_slug) {
      const { data: post } = await supabase
        .from("blog_posts")
        .select("id, view_count")
        .eq("slug", entity_slug)
        .eq("status", "published")
        .maybeSingle();
      if (post) {
        await supabase
          .from("blog_posts")
          .update({ view_count: (post.view_count || 0) + 1 })
          .eq("id", post.id);
      }
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
