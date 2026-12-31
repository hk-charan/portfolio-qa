"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PortraitScannerImage } from "@/components/public/portrait-scanner-image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Bug,
  Check,
  CheckCircle2,
  FileText,
  FolderGit2,
  GitBranch,
  Mail,
  Play,
  ScanEye,
  ShieldAlert,
  Wrench,
  Zap,
} from "lucide-react";
import { DEFAULT_HERO_METRICS } from "@/lib/data/defaults";
import type { HeroMetric, Profile, SocialLink } from "@/types/database";
import { SocialIcon } from "@/components/public/social-icon";
import { cn } from "@/lib/utils/cn";

type SimMode = "pass" | "fail";

interface PipelineStage {
  id: number;
  title: string;
  subtitle: string;
  align: "left" | "right";
  icon: typeof GitBranch;
  command: string;
  tone: "pass" | "warn" | "fail";
  logs: { text: string; kind: "info" | "ok" | "err" }[];
}

const PASS_STAGES: PipelineStage[] = [
  {
    id: 0,
    title: "CI/CD TRIGGER",
    subtitle: "Code push / Git commit",
    align: "left",
    icon: GitBranch,
    command: "$ git push origin main --verify",
    tone: "pass",
    logs: [
      { text: "Workflow queued on runner [ubuntu-latest]", kind: "info" },
      { text: "Typecheck & lint gate started...", kind: "info" },
    ],
  },
  {
    id: 1,
    title: "AI AGENT SCAN",
    subtitle: "Automated UI & Visual Audit",
    align: "right",
    icon: ScanEye,
    command: "$ playwright test --project=chromium",
    tone: "pass",
    logs: [
      { text: "Launching headless Chromium context", kind: "info" },
      { text: "Inspecting DOM states & layout assertions", kind: "info" },
    ],
  },
  {
    id: 2,
    title: "SELF-HEALING",
    subtitle: "Auto-remedies dynamic selectors",
    align: "left",
    icon: Wrench,
    command: "$ agent-heal --trace=retain-on-failure",
    tone: "pass",
    logs: [
      { text: "UI inspected: fallback role locator matched", kind: "info" },
      { text: "Re-running assertion with healed selector", kind: "info" },
    ],
  },
  {
    id: 3,
    title: "VERIFIED",
    subtitle: "Suite Passed • Ready to Deploy",
    align: "right",
    icon: CheckCircle2,
    command: "$ release-gate --status",
    tone: "pass",
    logs: [
      { text: "UI inspected: checkout flow verified", kind: "info" },
      { text: "Self-healing check passed [demo]", kind: "info" },
      { text: "Demo suite complete • ready to deploy", kind: "ok" },
    ],
  },
];

const FAIL_STAGES: PipelineStage[] = [
  {
    id: 0,
    title: "CI/CD TRIGGER",
    subtitle: "Code push / Git commit",
    align: "left",
    icon: GitBranch,
    command: "$ git push origin feat/checkout --verify",
    tone: "pass",
    logs: [
      { text: "Workflow queued on runner [ubuntu-latest]", kind: "info" },
      { text: "Regression suite triggered [demo]", kind: "info" },
    ],
  },
  {
    id: 1,
    title: "REGRESSION SCAN",
    subtitle: "Checkout API returned HTTP 500",
    align: "right",
    icon: ScanEye,
    command: "$ playwright test checkout.spec.ts",
    tone: "warn",
    logs: [
      { text: "POST /api/checkout responded with 500", kind: "err" },
      { text: "Capturing screenshot & network trace...", kind: "info" },
    ],
  },
  {
    id: 2,
    title: "ASSERTION FAILED",
    subtitle: "Expected 200 OK · trace captured",
    align: "left",
    icon: Bug,
    command: "$ expect(res.status()).toBe(200)",
    tone: "fail",
    logs: [
      { text: "AssertionError: expected 200, received 500", kind: "err" },
      { text: "Artifact saved: trace-checkout.zip [demo]", kind: "info" },
    ],
  },
  {
    id: 3,
    title: "RELEASE BLOCKED",
    subtitle: "Defect stopped before production",
    align: "right",
    icon: ShieldAlert,
    command: "$ release-gate --enforce",
    tone: "fail",
    logs: [
      { text: "Deployment halted by quality gate", kind: "err" },
      { text: "Alert dispatched with repro trace [demo]", kind: "info" },
      { text: "Production protected • 0 bad deploys", kind: "err" },
    ],
  },
];

function parseMetricValue(raw: string): {
  prefix: string;
  target: number;
  decimals: number;
  hasCommas: boolean;
  suffix: string;
} | null {
  const match = raw.trim().match(/^([^0-9.-]*)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, prefix, numStr, suffix] = match;
  const hasCommas = numStr.includes(",");
  const cleanNum = numStr.replace(/,/g, "");
  const target = Number(cleanNum);
  if (!Number.isFinite(target)) return null;
  const decimalPart = cleanNum.split(".")[1];
  const decimals = decimalPart ? decimalPart.length : 0;
  return { prefix, target, decimals, hasCommas, suffix };
}

function formatMetricNumber(
  value: number,
  decimals: number,
  hasCommas: boolean
): string {
  const fixed = decimals > 0 ? value.toFixed(decimals) : String(Math.round(value));
  if (!hasCommas) return fixed;
  const [intPart, decPart] = fixed.split(".");
  const withCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return decPart !== undefined ? `${withCommas}.${decPart}` : withCommas;
}

function AnimatedMetricValue({ rawValue }: { rawValue: string }) {
  const parsed = parseMetricValue(rawValue);
  const [display, setDisplay] = useState(rawValue);

  useEffect(() => {
    const p = parseMetricValue(rawValue);
    if (!p) {
      const id = requestAnimationFrame(() => setDisplay(rawValue));
      return () => cancelAnimationFrame(id);
    }

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const id = requestAnimationFrame(() => setDisplay(rawValue));
      return () => cancelAnimationFrame(id);
    }

    let rafId = 0;
    const duration = 750;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * p.target;
      setDisplay(
        `${p.prefix}${formatMetricNumber(current, p.decimals, p.hasCommas)}${p.suffix}`
      );
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [rawValue]);

  return <>{parsed ? display : rawValue}</>;
}

function splitHeadlineTwoParts(headline: string): {
  lead: string;
  accent: string;
} {
  const words = headline.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 4) {
    return {
      lead: words.slice(0, -2).join(" "),
      accent: words.slice(-2).join(" "),
    };
  }
  if (words.length >= 2) {
    return {
      lead: words.slice(0, -1).join(" "),
      accent: words.slice(-1).join(" "),
    };
  }
  return { lead: headline, accent: "" };
}

function ElbowConnector({
  direction,
  active,
  variant = "pass",
}: {
  direction: "right" | "left";
  active: boolean;
  variant?: "pass" | "fail";
}) {
  const path =
    direction === "right"
      ? "M 28 0 L 28 10 Q 28 16 34 16 L 190 16 Q 196 16 196 22 L 196 30"
      : "M 196 0 L 196 10 Q 196 16 190 16 L 34 16 Q 28 16 28 22 L 28 30";

  return (
    <div
      className={cn(
        "relative h-7 w-full select-none transition-colors",
        variant === "fail"
          ? "text-[#DC2626] dark:text-[#F87171]"
          : "text-[#059669] dark:text-[#2EE686]"
      )}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 224 30"
        preserveAspectRatio="none"
        className="h-full w-full overflow-visible"
        fill="none"
      >
        <path
          d={path}
          stroke="currentColor"
          strokeOpacity={0.22}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {active && (
          <motion.path
            d={path}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0.45 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{
              filter: "drop-shadow(0 0 5px currentColor)",
            }}
          />
        )}
      </svg>
    </div>
  );
}

export function HeroSection({
  profile,
  socialLinks,
  showHeroImage = true,
  showHeroImageMobile = true,
  showHeroWorkflowMobile = true,
  heroMetrics,
}: {
  profile: Profile;
  socialLinks: SocialLink[];
  showHeroImage?: boolean;
  showHeroImageMobile?: boolean;
  showHeroWorkflowMobile?: boolean;
  heroMetrics?: HeroMetric[];
}) {
  const [simMode, setSimMode] = useState<SimMode>("pass");
  const [activeStage, setActiveStage] = useState(0);
  const [paused, setPaused] = useState(false);
  const [runKey, setRunKey] = useState(0);

  const stages = simMode === "fail" ? FAIL_STAGES : PASS_STAGES;

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % stages.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [paused, stages.length, runKey]);

  const triggerSimulation = (mode: SimMode) => {
    setSimMode(mode);
    setActiveStage(0);
    setPaused(false);
    setRunKey((k) => k + 1);
  };

  const { lead, accent } = splitHeadlineTwoParts(profile.headline);
  const portraitSrc =
    profile.profile_image_url || "/images/charan-portrait.png";
  const stage = stages[activeStage] ?? stages[0];
  const isFinalStage = activeStage === stages.length - 1;

  const cleanLocation =
    profile.location && !profile.location.startsWith("[")
      ? profile.location
      : null;

  const renderPortrait = showHeroImage || showHeroImageMobile;
  const portraitVisibilityClass =
    showHeroImage && showHeroImageMobile
      ? "lg:col-span-3"
      : showHeroImage
        ? "hidden lg:block lg:col-span-3"
        : "block lg:hidden";

  return (
    <section className="hero-grid relative overflow-hidden border-b border-border bg-[#F4F9F6] text-[#0B1411] transition-colors duration-200 dark:border-white/10 dark:bg-[#070B0F] dark:text-[#F3F6F8]">
      {/* Ambient Emerald Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-[420px] w-[420px] rounded-full bg-[#10B981]/12 blur-[120px] dark:bg-[#2EE686]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-[460px] w-[460px] rounded-full bg-[#10B981]/12 blur-[130px] dark:bg-[#2EE686]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F4F9F6]/40 via-transparent to-[#F4F9F6]/85 dark:from-[#070B0F]/30 dark:via-transparent dark:to-[#070B0F]/80"
      />

      <div className="relative mx-auto flex max-w-[1440px] flex-col justify-between lg:min-h-[calc(100vh-4rem)]">
        {/* MAIN HERO GRID (3 columns with portrait, 2 columns without) */}
        <div className="my-auto grid grid-cols-1 items-center gap-12 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-14 xl:gap-14 xl:px-16">
          {/* 1. LEFT COLUMN — Framed Portrait Card (lg:col-span-3) */}
          {renderPortrait && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className={portraitVisibilityClass}
            >
              <div className="relative mx-auto w-full max-w-[310px] overflow-hidden rounded-2xl border border-[#059669]/25 bg-gradient-to-b from-[#DFF2E9] via-[#EDF7F2] to-[#F7FBF9] shadow-[0_22px_50px_-16px_rgba(5,150,105,0.22)] dark:border-[#2EE686]/25 dark:from-[#0E201D] dark:via-[#0B1618] dark:to-[#081014] dark:shadow-[0_0_50px_rgba(46,230,134,0.12)] lg:max-w-none">
                {/* Subtle HUD Accents */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-4 z-10 h-1 w-8 rounded-full bg-[#059669]/80 shadow-[0_0_10px_rgba(5,150,105,0.45)] dark:bg-[#2EE686]/80 dark:shadow-[0_0_10px_rgba(46,230,134,0.65)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-4 z-10 h-5 w-5 border-r border-t border-[#059669]/45 dark:border-[#2EE686]/50"
                />

                {/* Portrait Image */}
                <div className="relative aspect-[3/4] w-full">
                  <PortraitScannerImage
                    src={portraitSrc}
                    alt={`${profile.full_name} — ${profile.professional_title}`}
                    sizes="(max-width: 1024px) 310px, 24vw"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-20 bg-gradient-to-t from-[#070B0F]/18 via-transparent to-transparent dark:h-28 dark:from-[#070B0F]/88 dark:via-[#070B0F]/45"
                  />
                </div>

                {/* Redesigned Compact HUD Info Plate */}
                <div className="absolute inset-x-3 bottom-3 z-[4] overflow-hidden rounded-xl border border-[#059669]/25 bg-white/80 px-3.5 py-2.5 text-[#0B1411] shadow-sm backdrop-blur-md dark:border-[#2EE686]/25 dark:bg-[#081014]/82 dark:text-[#F3F6F8] dark:shadow-none">
                  <div className="flex items-center justify-between gap-2">
                    <p className="flex min-w-0 items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.08em]">
                      <span className="relative flex h-2 w-2 shrink-0">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#059669] opacity-75 dark:bg-[#2EE686]" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#059669] dark:bg-[#2EE686]" />
                      </span>
                      <span className="truncate">{profile.full_name}</span>
                    </p>
                    {cleanLocation && (
                      <span className="shrink-0 rounded-full border border-[#059669]/20 bg-[#ECFDF5]/90 px-2 py-0.5 font-mono text-[9px] font-medium text-[#047857] dark:border-[#2EE686]/25 dark:bg-[#0D211B]/80 dark:text-[#2EE686]">
                        {cleanLocation}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 border-t border-[#059669]/12 pt-1.5 font-mono text-[10px] leading-snug text-[#3F524B] dark:border-white/10 dark:text-[#98A4B3]">
                    {profile.professional_title || "SDET / QA Automation Engineer"}
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* 2. CENTER COLUMN — Headline, PASS Badge, Intro, CTAs, Socials */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={cn(
              "space-y-6 lg:space-y-7",
              showHeroImage ? "lg:col-span-5" : "lg:col-span-7"
            )}
          >
            {/* Eyebrow Role Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#047857] shadow-xs dark:border-[#2EE686]/35 dark:bg-[#0D211B]/85 dark:text-[#2EE686] dark:shadow-none">
              <Zap className="h-3 w-3 shrink-0" />
              <span>{profile.professional_title}</span>
            </div>

            {/* Stacked Display Headline with Animated Underline + PASS Badge */}
            <h1 className="text-4xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0B1411] dark:text-white sm:text-5xl xl:text-[3.25rem]">
              <span>{lead}</span>
              {accent && (
                <>
                  {" "}
                  <span className="relative inline-block text-[#059669] dark:text-[#2EE686]">
                    <span>{accent}</span>
                    <svg
                      viewBox="0 0 220 12"
                      fill="none"
                      aria-hidden="true"
                      preserveAspectRatio="none"
                      className="absolute -bottom-1.5 left-0 h-3 w-full text-[#059669] dark:text-[#2EE686]"
                    >
                      <motion.path
                        d="M2 8.5C58 2.5 152 2.5 218 7.5"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{
                          duration: 0.85,
                          delay: 0.35,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    </svg>
                  </span>
                </>
              )}
              <span className="ml-2.5 inline-flex items-center gap-1 rounded border border-[#059669]/30 bg-[#ECFDF5] px-2 py-0.5 align-middle font-mono text-[11px] font-semibold uppercase tracking-wider text-[#047857] dark:border-[#2EE686]/40 dark:bg-[#0D241C] dark:text-[#2EE686]">
                <Check className="h-3 w-3" />
                PASS
              </span>
            </h1>

            {/* Short Introduction */}
            {profile.short_intro && (
              <p className="max-w-lg text-[15px] leading-[1.7] text-[#3F524B] dark:text-[#98A4B3]">
                {profile.short_intro}
              </p>
            )}

            {/* 2-Row CTAs */}
            <div className="space-y-4 pt-2">
              {/* Row 1: Primary View Resume (opens in new tab) + Handwritten Annotation */}
              <div className="flex flex-wrap items-center gap-4">
                {profile.resume_url ? (
                  <motion.a
                    href={profile.resume_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#059669] px-5 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(5,150,105,0.45)] transition-colors hover:bg-[#047857] dark:bg-[#2EE686] dark:text-[#05120C] dark:shadow-[0_0_28px_rgba(46,230,134,0.32)] dark:hover:bg-[#47F098]"
                  >
                    <FileText className="h-4 w-4" />
                    <span>View Resume</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </motion.a>
                ) : (
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                    <Link
                      href="/contact"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#059669] px-5 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(5,150,105,0.45)] transition-colors hover:bg-[#047857] dark:bg-[#2EE686] dark:text-[#05120C] dark:shadow-[0_0_28px_rgba(46,230,134,0.32)] dark:hover:bg-[#47F098]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Request Resume</span>
                    </Link>
                  </motion.div>
                )}

                <span className="hidden font-script text-base leading-tight text-[#546A61] dark:text-[#8D9AAA] sm:inline-block">
                  ↙ click to open my latest
                  <br />
                  resume in a new tab
                </span>
              </div>

              {/* Row 2: Two Equal Outlined Secondary Buttons */}
              <div className="grid grid-cols-1 gap-3.5 sm:max-w-md sm:grid-cols-2">
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#C6D6CE] bg-white px-4 text-xs font-medium text-[#0B1411] shadow-card transition-colors hover:border-[#059669] hover:text-[#059669] dark:border-white/15 dark:bg-[#101820] dark:text-[#F3F6F8] dark:shadow-none dark:hover:border-[#2EE686]/50 dark:hover:text-[#2EE686]"
                >
                  <span>Contact Me</span>
                  <Mail className="h-3.5 w-3.5 text-[#546A61] dark:text-[#98A4B3]" />
                </Link>

                <Link
                  href="/projects"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#C6D6CE] bg-white px-4 text-xs font-medium text-[#0B1411] shadow-card transition-colors hover:border-[#059669] hover:text-[#059669] dark:border-white/15 dark:bg-[#101820] dark:text-[#F3F6F8] dark:shadow-none dark:hover:border-[#2EE686]/50 dark:hover:text-[#2EE686]"
                >
                  <span>View Projects</span>
                  <FolderGit2 className="h-3.5 w-3.5 text-[#546A61] dark:text-[#98A4B3]" />
                </Link>
              </div>
            </div>

            {/* Social Links Row */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-[#D7E3DD] pt-6 text-xs text-[#4A5E56] dark:border-white/10 dark:text-[#8A96A8]">
              {socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#059669] dark:hover:text-[#2EE686]"
                >
                  <SocialIcon
                    name={link.icon_name || link.platform}
                    className="h-3.5 w-3.5"
                  />
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
              ))}

              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#059669] dark:hover:text-[#2EE686]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Email</span>
              </Link>
            </div>
          </motion.div>

          {/* 3. RIGHT COLUMN — Zigzag 4-Step Pipeline + Live Terminal */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className={cn(
              "space-y-5",
              showHeroImage ? "lg:col-span-4" : "lg:col-span-5",
              !showHeroWorkflowMobile && "hidden lg:block"
            )}
          >
            {/* Zigzag Staircase Pipeline */}
            <div className="flex flex-col">
              {stages.map((item, idx) => {
                const Icon = item.icon;
                const isActive = idx === activeStage;
                const isCompleted = idx < activeStage;
                const isTerminalStage = idx === stages.length - 1;
                const isFailCard =
                  item.tone === "fail" && (isActive || isCompleted);
                const isWarnCard =
                  item.tone === "warn" && (isActive || isCompleted);
                const isVerifiedFinal =
                  isTerminalStage && isActive && simMode === "pass";
                const isBlockedFinal =
                  isTerminalStage && isActive && simMode === "fail";

                return (
                  <div key={`${simMode}-${item.id}`}>
                    <button
                      type="button"
                      onClick={() => setActiveStage(idx)}
                      className={cn(
                        "flex w-[86%] cursor-pointer items-center gap-3.5 rounded-xl border px-4 py-3 text-left transition-all",
                        item.align === "right" ? "ml-auto" : "mr-auto",
                        isBlockedFinal
                          ? "border-[#DC2626] bg-[#FEF2F2] shadow-[0_12px_28px_-10px_rgba(220,38,38,0.28)] dark:border-[#F87171] dark:bg-[#2A1116] dark:shadow-[0_0_28px_rgba(248,113,113,0.26)]"
                          : isFailCard
                            ? isActive
                              ? "border-[#DC2626]/80 bg-white shadow-[0_10px_24px_-10px_rgba(220,38,38,0.22)] dark:border-[#F87171]/80 dark:bg-[#221216] dark:shadow-[0_0_20px_rgba(248,113,113,0.16)]"
                              : "border-[#DC2626]/35 bg-[#FEF2F2]/60 dark:border-[#F87171]/35 dark:bg-[#1A1115]"
                            : isWarnCard
                              ? isActive
                                ? "border-[#D97706]/80 bg-[#FFFBEB] shadow-[0_10px_24px_-10px_rgba(217,119,6,0.2)] dark:border-[#FBBF24]/75 dark:bg-[#221A0E] dark:shadow-[0_0_20px_rgba(251,191,36,0.14)]"
                                : "border-[#D97706]/35 bg-[#FFFBEB]/60 dark:border-[#FBBF24]/30 dark:bg-[#1A150E]"
                              : isVerifiedFinal
                                ? "border-[#059669] bg-[#ECFDF5] shadow-[0_12px_28px_-10px_rgba(5,150,105,0.28)] dark:border-[#2EE686] dark:bg-[#0D2B22] dark:shadow-[0_0_28px_rgba(46,230,134,0.28)]"
                                : isActive
                                  ? "border-[#059669]/80 bg-white shadow-[0_10px_24px_-10px_rgba(5,150,105,0.22)] dark:border-[#2EE686]/80 dark:bg-[#0E1E1D] dark:shadow-[0_0_20px_rgba(46,230,134,0.16)]"
                                  : isCompleted
                                    ? "border-[#059669]/35 bg-[#F4FBF7] dark:border-[#2EE686]/35 dark:bg-[#0C1519]"
                                    : "border-[#D5E2DC] bg-white/90 hover:border-[#059669]/45 dark:border-white/12 dark:bg-[#0C1319]/90 dark:hover:border-white/25"
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors",
                          isBlockedFinal
                            ? "border-[#DC2626] bg-[#DC2626] text-white dark:border-[#F87171] dark:bg-[#F87171] dark:text-[#1F0B0E]"
                            : isFailCard
                              ? "border-[#DC2626]/40 bg-[#FEE2E2] text-[#DC2626] dark:border-[#F87171]/45 dark:bg-[#F87171]/15 dark:text-[#F87171]"
                              : isWarnCard
                                ? "border-[#D97706]/40 bg-[#FEF3C7] text-[#B45309] dark:border-[#FBBF24]/45 dark:bg-[#FBBF24]/15 dark:text-[#FBBF24]"
                                : isVerifiedFinal
                                  ? "border-[#059669] bg-[#059669] text-white dark:border-[#2EE686] dark:bg-[#2EE686] dark:text-[#05120C]"
                                  : isActive
                                    ? "border-[#059669]/40 bg-[#ECFDF5] text-[#059669] dark:border-[#2EE686]/50 dark:bg-[#2EE686]/15 dark:text-[#2EE686]"
                                    : "border-[#D5E2DC] bg-[#F2F7F4] text-[#4A5E56] dark:border-white/12 dark:bg-white/[0.04] dark:text-[#98A4B3]"
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p
                          className={cn(
                            "truncate font-mono text-[11px] font-semibold tracking-wider",
                            isActive || isVerifiedFinal || isBlockedFinal
                              ? "text-[#0B1411] dark:text-[#F3F6F8]"
                              : "text-[#2E4039] dark:text-[#C5CFD9]"
                          )}
                        >
                          {item.title}
                        </p>
                        <p className="truncate text-[11px] text-[#566C63] dark:text-[#8A96A8]">
                          {item.subtitle}
                        </p>
                      </div>
                    </button>

                    {idx < stages.length - 1 && (
                      <ElbowConnector
                        direction={item.align === "left" ? "right" : "left"}
                        active={activeStage >= idx + 1}
                        variant={
                          simMode === "fail" && idx >= 1 ? "fail" : "pass"
                        }
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Live Demo Terminal Card */}
            <div className="overflow-hidden rounded-xl border border-[#CFE0D8] bg-white shadow-card dark:border-white/12 dark:bg-[#090F15]/95 dark:shadow-lg">
              <div className="flex items-center justify-between border-b border-[#DDE9E3] bg-[#EFF6F2] px-3.5 py-2 font-mono text-[10px] text-[#4A5E56] dark:border-white/10 dark:bg-transparent dark:text-[#647181]">
                <span className="truncate">{stage.command}</span>
                <span
                  className={cn(
                    "ml-2 shrink-0 rounded px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-wider",
                    simMode === "fail" && stage.tone === "fail"
                      ? "bg-[#FEE2E2] text-[#B91C1C] dark:bg-[#F87171]/15 dark:text-[#F87171]"
                      : simMode === "fail" && stage.tone === "warn"
                        ? "bg-[#FEF3C7] text-[#B45309] dark:bg-[#FBBF24]/15 dark:text-[#FBBF24]"
                        : isFinalStage && simMode === "pass"
                          ? "bg-[#ECFDF5] text-[#047857] dark:bg-[#2EE686]/15 dark:text-[#2EE686]"
                          : "bg-[#E2ECE7] text-[#3F524B] dark:bg-white/5 dark:text-[#98A4B3]"
                  )}
                >
                  {simMode === "fail"
                    ? isFinalStage
                      ? "BLOCKED"
                      : stage.tone === "fail"
                        ? "FAIL"
                        : stage.tone === "warn"
                          ? "WARN"
                          : "DEMO"
                    : isFinalStage
                      ? "PASS"
                      : "DEMO"}
                </span>
              </div>

              <div className="h-[112px] overflow-hidden px-4 py-3.5 font-mono text-[11px] leading-relaxed">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${simMode}-${stage.id}-${runKey}`}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-1.5"
                  >
                    {stage.logs.map((line) => (
                      <p
                        key={line.text}
                        className="flex items-start gap-2 text-[#3F524B] dark:text-[#98A4B3]"
                      >
                        <span
                          className={cn(
                            line.kind === "err"
                              ? "text-[#DC2626] dark:text-[#F87171]"
                              : "text-[#059669] dark:text-[#2EE686]"
                          )}
                        >
                          {line.kind === "err"
                            ? "✗"
                            : line.kind === "ok"
                              ? "✓"
                              : "›"}
                        </span>
                        <span
                          className={cn(
                            line.kind === "ok" &&
                              "font-medium text-[#0B1411] dark:font-normal dark:text-[#F3F6F8]",
                            line.kind === "err" &&
                              "font-medium text-[#991B1B] dark:font-normal dark:text-[#FCA5A5]"
                          )}
                        >
                          {line.text}
                        </span>
                      </p>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Interactive Workflow Trigger Buttons */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <motion.button
                type="button"
                aria-pressed={simMode === "pass"}
                onClick={() => triggerSimulation("pass")}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors",
                  simMode === "pass"
                    ? "border-[#059669] bg-[#ECFDF5] text-[#047857] shadow-2xs dark:border-[#2EE686]/65 dark:bg-[#0D241C] dark:text-[#2EE686]"
                    : "border-[#CFDCD5] bg-white text-[#4A5E56] hover:border-[#059669]/50 hover:text-[#047857] dark:border-white/12 dark:bg-[#0C1319] dark:text-[#8A96A8] dark:hover:border-[#2EE686]/45 dark:hover:text-[#2EE686]"
                )}
              >
                <Play className="h-3.5 w-3.5 shrink-0 fill-current" />
                <span className="truncate">Simulate Pass</span>
              </motion.button>

              <motion.button
                type="button"
                aria-pressed={simMode === "fail"}
                onClick={() => triggerSimulation("fail")}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors",
                  simMode === "fail"
                    ? "border-[#DC2626] bg-[#FEF2F2] text-[#B91C1C] shadow-2xs dark:border-[#F87171]/65 dark:bg-[#2A1116] dark:text-[#FCA5A5]"
                    : "border-[#CFDCD5] bg-white text-[#4A5E56] hover:border-[#DC2626]/50 hover:text-[#B91C1C] dark:border-white/12 dark:bg-[#0C1319] dark:text-[#8A96A8] dark:hover:border-[#F87171]/45 dark:hover:text-[#FCA5A5]"
                )}
              >
                <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">Simulate Failure</span>
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* BOTTOM FULL-WIDTH ADMIN-EDITABLE QA METRICS BAND */}
        {(() => {
          const sourceMetrics =
            heroMetrics && heroMetrics.length > 0
              ? heroMetrics
              : DEFAULT_HERO_METRICS;
          const visibleMetrics = sourceMetrics.filter(
            (m) => m.label.trim() !== "" || m.value.trim() !== ""
          );
          if (visibleMetrics.length === 0) return null;

          return (
            <div className="border-t border-[#D7E3DD] bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-[#080E13]/88">
              <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-y divide-[#D7E3DD]/80 dark:divide-white/8 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
                {visibleMetrics.map((item, idx) => (
                  <motion.div
                    key={`${idx}-${item.label}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.2 + idx * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative flex flex-col items-center justify-center gap-2.5 overflow-hidden px-5 py-6 text-center transition-colors duration-200 hover:bg-[#ECFDF5]/55 dark:hover:bg-[#0D211B]/35 sm:items-start sm:px-8 sm:py-7 sm:text-left lg:px-12"
                  >
                    {/* Subtle Bottom-Edge Emerald Glow Wash on Hover */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#059669]/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:from-[#2EE686]/12"
                    />

                    <p className="relative text-3xl font-bold leading-none tracking-[-0.03em] text-[#0B1411] tabular-nums transition-colors duration-200 group-hover:text-[#059669] dark:text-[#F3F6F8] dark:group-hover:text-[#2EE686] sm:text-[2.15rem]">
                      <AnimatedMetricValue rawValue={item.value || "0"} />
                    </p>

                    <span
                      aria-hidden="true"
                      className="relative h-[2px] w-7 rounded-full bg-[#059669]/45 transition-all duration-300 group-hover:w-12 group-hover:bg-[#059669] dark:bg-[#2EE686]/45 dark:group-hover:bg-[#2EE686]"
                    />

                    <p className="relative text-xs font-medium text-[#4A5E56] transition-colors duration-200 group-hover:text-[#0B1411] dark:text-[#8A96A8] dark:group-hover:text-[#E2E8F0] sm:text-[13px]">
                      {item.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })()}
      </div>
    </section>
  );
}
