"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Terminal } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const QA_STAGES = [
  {
    code: "01",
    name: "Static Check",
    detail: "tsc · eslint",
  },
  {
    code: "02",
    name: "API Contracts",
    detail: "schema · rls",
  },
  {
    code: "03",
    name: "E2E Suite",
    detail: "playwright",
  },
  {
    code: "04",
    name: "Release Gate",
    detail: "verified",
  },
];

export function QualityPipeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % QA_STAGES.length);
    }, 1900);
    return () => clearInterval(timer);
  }, [paused]);

  const activeStage = QA_STAGES[activeIndex];
  const isComplete = activeIndex === QA_STAGES.length - 1;

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="rounded-xl border border-border bg-bg-elevated p-4 shadow-card sm:p-5"
    >
      {/* Pipeline Header */}
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Terminal className="h-3.5 w-3.5 text-accent" />
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-muted">
            QA Automation Pipeline
          </span>
        </div>

        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider transition-colors",
            isComplete
              ? "border-success/30 bg-success-soft text-success"
              : "border-accent/30 bg-accent-soft text-accent"
          )}
        >
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              isComplete ? "bg-success" : "bg-accent animate-pulse"
            )}
          />
          {isComplete
            ? "All Gates Passed"
            : `Running ${activeStage.code}: ${activeStage.name}`}
        </span>
      </div>

      {/* Smooth Progress Track */}
      <div className="relative mb-4 h-1 w-full overflow-hidden rounded-full bg-bg-inset">
        <motion.div
          className={cn(
            "absolute inset-y-0 left-0 rounded-full",
            isComplete ? "bg-success" : "bg-accent"
          )}
          animate={{
            width: `${((activeIndex + 1) / QA_STAGES.length) * 100}%`,
          }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      {/* Stage Nodes */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {QA_STAGES.map((stage, idx) => {
          const isPassed = idx < activeIndex || isComplete;
          const isActive = idx === activeIndex && !isComplete;

          return (
            <button
              key={stage.code}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={cn(
                "relative cursor-pointer rounded-lg border px-3.5 py-2.5 text-left transition-colors",
                isActive
                  ? "border-accent/60 bg-bg-inset/75"
                  : isPassed
                    ? "border-border-strong bg-bg-primary"
                    : "border-border bg-bg-primary/60 opacity-75 hover:opacity-100"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="qaPipelineActive"
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  className="pointer-events-none absolute inset-x-3 top-0 h-[2px] rounded-full bg-accent"
                />
              )}

              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-text-muted">
                  {stage.code}
                </span>

                {isPassed ? (
                  <Check className="h-3 w-3 text-success" />
                ) : isActive ? (
                  <span className="h-2 w-2 animate-ping rounded-full bg-accent" />
                ) : (
                  <span className="h-1.5 w-1.5 rounded-full bg-border-strong" />
                )}
              </div>

              <p className="mt-1.5 truncate text-xs font-semibold text-text-primary">
                {stage.name}
              </p>
              <p className="truncate font-mono text-[10px] text-text-muted">
                {stage.detail}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
