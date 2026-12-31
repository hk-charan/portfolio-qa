"use client";

import Link from "next/link";
import { PendingArrowRight } from "@/components/public/link-pending-feedback";
import { cn } from "@/lib/utils/cn";

export function SectionActionLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative inline-flex shrink-0 items-center gap-2 self-start py-1 text-sm font-semibold text-[#047857] transition-colors duration-200 hover:text-[#059669] dark:text-[#2EE686] dark:hover:text-[#47F098] sm:self-auto",
        className
      )}
    >
      <span className="relative">
        {children}
        {/* Subtle resting underline track */}
        <span
          aria-hidden="true"
          className="absolute -bottom-1 left-0 right-0 h-[1px] bg-[#059669]/25 dark:bg-[#2EE686]/25"
        />
        {/* Animated emerald sweep underline on hover */}
        <span
          aria-hidden="true"
          className="absolute -bottom-1 left-0 right-0 h-[2px] origin-left scale-x-0 rounded-full bg-[#059669] transition-transform duration-300 ease-out group-hover:scale-x-100 dark:bg-[#2EE686]"
        />
      </span>
      <PendingArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1" />
    </Link>
  );
}
