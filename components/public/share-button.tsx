"use client";

import { useState } from "react";
import { Check, Loader2, Share2 } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export function ShareButton({
  title,
  className,
}: {
  title: string;
  className?: string;
}) {
  const [state, setState] = useState<"idle" | "sharing" | "copied">("idle");

  const handleShare = async () => {
    if (state === "sharing") return;
    setState("sharing");
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        setState("idle");
        return;
      } catch {
        // fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setState("copied");
      setTimeout(() => setState("idle"), 2000);
    } catch {
      setState("idle");
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label={state === "copied" ? "Link copied" : "Share this case study"}
      className={cn(
        "group relative inline-flex shrink-0 cursor-pointer items-center gap-1.5 py-1 text-xs font-semibold text-[#047857] transition-colors duration-200 hover:text-[#059669] dark:text-[#2EE686] dark:hover:text-[#47F098]",
        className
      )}
    >
      {state === "sharing" ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
      ) : state === "copied" ? (
        <Check className="h-3.5 w-3.5" />
      ) : (
        <Share2 className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-110" />
      )}
      <span className="relative">
        {state === "copied" ? "Link Copied" : "Share"}
        <span
          aria-hidden="true"
          className="absolute -bottom-0.5 left-0 right-0 h-[1px] bg-[#059669]/25 dark:bg-[#2EE686]/25"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-0.5 left-0 right-0 h-[2px] origin-left scale-x-0 rounded-full bg-[#059669] transition-transform duration-300 ease-out group-hover:scale-x-100 dark:bg-[#2EE686]"
        />
      </span>
    </button>
  );
}
