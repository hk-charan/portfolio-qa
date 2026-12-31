import dns from "node:dns";
import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { verifyAdminApiRequest } from "@/lib/supabase/auth";
import { adminAiAssistSchema } from "@/lib/validations/portfolio";
import { checkRateLimit, getClientIdentifier } from "@/lib/utils/rate-limit";

dns.setDefaultResultOrder("ipv4first");

const SYSTEM_INSTRUCTION = `You are a senior technical editor helping Charan (an SDET / QA Automation Engineer & Full-Stack Developer) write portfolio project case studies and technical blog articles.

Strict rules:
1. Output ONLY a clean HTML fragment suitable for a TipTap rich-text editor.
2. Allowed HTML tags: <h2>, <h3>, <p>, <ul>, <ol>, <li>, <strong>, <em>, <blockquote>, <pre><code>, <a>.
3. Do NOT wrap output in markdown code fences (no \`\`\`html) and do NOT include <html>, <head>, <body>, or <script> tags.
4. NEVER invent metrics, percentages, user counts, company names, or achievements that were not provided by the author.
5. Where specific facts or numbers are missing in an outline or expanded draft, insert concise clear placeholders like [add your result/detail here].
6. Keep prose sharp, authentic, and recruiter/engineer friendly — avoid marketing hype.`;

function buildModePrompt(mode: string, customInstruction: string): string {
  switch (mode) {
    case "outline":
      return "Create a well-structured custom outline using <h2> and <h3> headings tailored specifically to this topic, with brief bullet prompts telling the author what to fill in under each heading.";
    case "polish":
      return "Rewrite and polish the current draft HTML for clarity, flow, and technical tone while strictly preserving all facts and structure. Do not add invented claims.";
    case "expand":
      return "Expand the brief notes or bullet points in the current draft into fuller, well-organized sections using headings, paragraphs, and lists. Keep any missing details as [placeholder] notes rather than inventing facts.";
    case "grammar":
      return "Perform a light grammar, spelling, and punctuation copy-edit on the current draft HTML while preserving the author's exact wording, structure, and formatting as closely as possible.";
    case "custom":
      return `Follow this specific author instruction carefully:\n${customInstruction}`;
    default:
      return "Improve the clarity and structure of the content.";
  }
}

function sanitizeAiHtml(raw: string): string {
  return raw
    .trim()
    .replace(/^```(?:html)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/\son\w+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .trim();
}

export async function POST(request: Request) {
  const { authorized } = await verifyAdminApiRequest();
  if (!authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const contentLength = Number(request.headers.get("content-length") || "0");
    if (contentLength > 64_000) {
      return NextResponse.json(
        { error: "Request payload too large." },
        { status: 413 }
      );
    }

    const clientIp = getClientIdentifier(request);
    const rate = checkRateLimit(`admin-ai:${clientIp}`, 30, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Rate limit reached. Please wait a few minutes and try again." },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = adminAiAssistSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid request." },
        { status: 400 }
      );
    }

    const {
      mode,
      contentType,
      title,
      category,
      summary,
      technologies,
      currentHtml,
      customInstruction,
    } = parsed.data;

    if (mode === "custom" && !customInstruction.trim()) {
      return NextResponse.json(
        { error: "Please enter a custom instruction." },
        { status: 400 }
      );
    }

    if (
      (mode === "polish" || mode === "expand" || mode === "grammar") &&
      !currentHtml.replace(/<[^>]*>/g, "").trim()
    ) {
      return NextResponse.json(
        {
          error:
            "Add a short draft or notes in the editor first, or click Suggest Outline to start from scratch.",
        },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    const modelName = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini AI is not configured (missing GEMINI_API_KEY)." },
        { status: 503 }
      );
    }

    const contextLines = [
      `Content Type: ${contentType === "project" ? "Portfolio Project Case Study" : "Technical Blog Article"}`,
      title ? `Title: ${title}` : "",
      category ? `Category: ${category}` : "",
      summary ? `Short Summary / Excerpt: ${summary}` : "",
      technologies
        ? `${contentType === "project" ? "Technologies" : "Tags"}: ${technologies}`
        : "",
    ]
      .filter(Boolean)
      .join("\n");

    const prompt = [
      "TASK:",
      buildModePrompt(mode, customInstruction),
      "",
      "CONTEXT:",
      contextLines || "No metadata provided yet.",
      "",
      currentHtml.trim()
        ? `CURRENT DRAFT HTML:\n${currentHtml}`
        : "CURRENT DRAFT HTML:\n(empty)",
    ].join("\n");

    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: mode === "grammar" ? 0.2 : 0.6,
        maxOutputTokens: 2048,
      },
    });

    const rawText = response.text || "";
    const html = sanitizeAiHtml(rawText);

    if (!html) {
      return NextResponse.json(
        { error: "AI returned an empty response. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ html });
  } catch (error) {
    console.error("Admin AI assist error:", error);
    return NextResponse.json(
      { error: "Unable to generate AI suggestion right now." },
      { status: 500 }
    );
  }
}
