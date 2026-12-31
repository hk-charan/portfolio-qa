"use client";

import Link from "next/link";
import { PendingArrowLeft } from "@/components/public/link-pending-feedback";
import { cn } from "@/lib/utils/cn";

export function PageBackBar({
  href = "/",
  label = "Back to Home",
  mobileCrumb,
  crumb,
  className,
}: {
  href?: string;
  label?: string;
  mobileCrumb?: string;
  crumb?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-4 flex items-center justify-between gap-3 border-b border-[#D7E3DD] pb-2.5 dark:border-white/10 sm:mb-8 sm:pb-4",
        className
      )}
    >
      <Link
        href={href}
        className="group inline-flex shrink-0 items-center gap-1 font-mono text-[10px] uppercase tracking-[0.06em] text-[#4A5E56] transition-colors hover:text-[#059669] dark:text-[#8A96A8] dark:hover:text-[#2EE686] sm:gap-2 sm:text-xs sm:tracking-[0.12em]"
      >
        <PendingArrowLeft className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
        <span>{label}</span>
      </Link>

      {(mobileCrumb || crumb) && (
        <div className="min-w-0 text-right font-mono uppercase text-[#566C63] dark:text-[#647181]">
          {mobileCrumb && (
            <span className="text-[10px] tracking-[0.06em] sm:hidden">
              {mobileCrumb}
            </span>
          )}
          {crumb && (
            <span
              className={cn(
                "text-[11px] tracking-[0.12em]",
                mobileCrumb ? "hidden sm:inline" : "inline"
              )}
            >
              {crumb}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
