import { NextResponse } from "next/server";
import { verifyAdminApiRequest } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabase/server";
import { sendContactEmails } from "@/lib/email/mailer";

export async function POST(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { authorized } = await verifyAdminApiRequest();
  if (!authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 500 });
  }

  const { id } = await context.params;
  const { data: msg, error } = await supabase
    .from("contact_messages")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error || !msg) {
    return NextResponse.json({ error: "Message not found" }, { status: 404 });
  }

  const emailResult = await sendContactEmails({
    name: msg.name,
    email: msg.email,
    subject: msg.subject,
    message: msg.message,
    submittedAt: msg.created_at,
  });

  await supabase
    .from("contact_messages")
    .update({
      notification_email_sent: emailResult.notificationSent,
      acknowledgement_email_sent: emailResult.acknowledgementSent,
      email_error: emailResult.error,
    })
    .eq("id", id);

  return NextResponse.json(emailResult);
}
