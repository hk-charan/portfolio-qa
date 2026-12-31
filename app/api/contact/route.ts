import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations/portfolio";
import { createAdminClient } from "@/lib/supabase/admin";
import { createPublicClient } from "@/lib/supabase/public";
import { sendContactEmails } from "@/lib/email/mailer";
import { checkRateLimit, getClientIdentifier } from "@/lib/utils/rate-limit";

export async function POST(request: Request) {
  try {
    const clientIp = getClientIdentifier(request);
    const rate = checkRateLimit(`contact:${clientIp}`, 5, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a few minutes before trying again." },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = contactFormSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Please check your inputs." },
        { status: 400 }
      );
    }

    const { name, email, subject, message, website } = parsed.data;

    // Honeypot triggered -> pretend success without storing spam
    if (website && website.length > 0) {
      return NextResponse.json({
        success: true,
        message: "Thank you! Your message has been received.",
      });
    }

    // 1. Save message in Supabase first (decoupled from email delivery)
    const supabase = createAdminClient() ?? createPublicClient();
    let savedId: string | null = null;
    const submittedAt = new Date().toISOString();

    if (supabase) {
      const { data, error } = await supabase
        .from("contact_messages")
        .insert({
          name,
          email,
          subject,
          message,
        })
        .select("id")
        .single();

      if (error) {
        return NextResponse.json(
          { error: "Unable to save your message right now. Please try again." },
          { status: 500 }
        );
      }
      savedId = data?.id ?? null;
    }

    // 2. Send notification & acknowledgement emails separately
    const emailResult = await sendContactEmails({
      name,
      email,
      subject,
      message,
      submittedAt,
    });

    // 3. Update email delivery flags if saved in Supabase
    if (supabase && savedId) {
      await supabase
        .from("contact_messages")
        .update({
          notification_email_sent: emailResult.notificationSent,
          acknowledgement_email_sent: emailResult.acknowledgementSent,
          email_error: emailResult.error,
        })
        .eq("id", savedId);
    }

    if (!emailResult.notificationSent || !emailResult.acknowledgementSent) {
      return NextResponse.json({
        success: true,
        emailWarning: true,
        message:
          "Your message has been saved safely. Email notification is currently unavailable, so I will review it directly in the dashboard.",
      });
    }

    return NextResponse.json({
      success: true,
      message:
        "Thank you! Your message has been received and a confirmation email has been sent.",
    });
  } catch {
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
