"use client";

import { useLinkStatus } from "next/link";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export function PendingArrowLeft({ className }: { className?: string }) {
  const { pending } = useLinkStatus();
  if (pending) {
    return (
      <Loader2
        aria-hidden="true"
        className={cn(
          "h-3.5 w-3.5 animate-spin text-[#059669] dark:text-[#2EE686]",
          className
        )}
      />
    );
  }
  return (
    <ArrowLeft
      aria-hidden="true"
      className={cn(
        "h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5",
        className
      )}
    />
  );
}

export function PendingArrowRight({ className }: { className?: string }) {
  const { pending } = useLinkStatus();
  if (pending) {
    return (
      <Loader2
        aria-hidden="true"
        className={cn(
          "h-3.5 w-3.5 animate-spin text-[#059669] dark:text-[#2EE686]",
          className
        )}
      />
    );
  }
  return (
    <ArrowRight
      aria-hidden="true"
      className={cn(
        "h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover/link:translate-x-0.5",
        className
      )}
    />
  );
}

export function PendingCardOverlay() {
  const { pending } = useLinkStatus();
  if (!pending) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-[#0B1411]/15 backdrop-blur-[2px] dark:bg-[#070B0F]/45"
    >
      {/* Top indeterminate emerald scanner beam */}
      <div className="absolute inset-x-0 top-0 h-[3px] overflow-hidden bg-[#059669]/15 dark:bg-[#2EE686]/15">
        <div className="animate-scan-sweep h-full w-2/5 rounded-full bg-gradient-to-r from-transparent via-[#059669] to-transparent dark:via-[#2EE686]" />
      </div>

      {/* Concentric emerald pulse + arc ring */}
      <span className="relative flex h-11 w-11 items-center justify-center">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#059669]/25 dark:bg-[#2EE686]/25" />
        <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#059669]/40 bg-white/85 shadow-sm backdrop-blur-sm dark:border-[#2EE686]/45 dark:bg-[#0C1319]/90">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#059669]/25 border-t-[#059669] dark:border-[#2EE686]/25 dark:border-t-[#2EE686]" />
        </span>
      </span>
    </div>
  );
}

export function PendingTitleIndicator() {
  const { pending } = useLinkStatus();
  return (
    <span
      aria-hidden="true"
      className={cn(
        "ml-2 inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center align-middle transition-opacity duration-150",
        pending ? "opacity-100" : "opacity-0"
      )}
    >
      <span className="h-3 w-3 animate-spin rounded-full border-[1.75px] border-[#059669]/25 border-t-[#059669] dark:border-[#2EE686]/25 dark:border-t-[#2EE686]" />
    </span>
  );
}
