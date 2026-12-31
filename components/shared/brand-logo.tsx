import { useId } from "react";
import { cn } from "@/lib/utils/cn";

export function BrandLogo({
  name = "CHARAN",
  badge,
  subtitle,
  forceDark = false,
}: {
  name?: string;
  badge?: string;
  subtitle?: string;
  forceDark?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const frameGradId = `hk-frame-${uid}`;
  const triGradId = `hk-tri-${uid}`;

  return (
    <span className="group/logo inline-flex shrink-0 items-center gap-2 select-none sm:gap-2.5">
      {/* Transparent emblem — fixed 36x36 footprint so hover never shifts navbar */}
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center">
        <svg
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-9 w-9 overflow-visible"
        >
          <defs>
            <linearGradient
              id={frameGradId}
              x1="2"
              y1="2"
              x2="38"
              y2="38"
              gradientUnits="userSpaceOnUse"
            >
              <stop
                offset="0%"
                stopColor={forceDark ? "#6EE7B7" : "#059669"}
                className={forceDark ? undefined : "dark:[stop-color:#6EE7B7]"}
              />
              <stop
                offset="50%"
                stopColor={forceDark ? "#2EE686" : "#10B981"}
                className={forceDark ? undefined : "dark:[stop-color:#2EE686]"}
              />
              <stop
                offset="100%"
                stopColor={forceDark ? "#059669" : "#047857"}
                className={forceDark ? undefined : "dark:[stop-color:#059669]"}
              />
            </linearGradient>
            <linearGradient
              id={triGradId}
              x1="4"
              y1="4"
              x2="36"
              y2="36"
              gradientUnits="userSpaceOnUse"
            >
              <stop
                offset="0%"
                stopColor={forceDark ? "#2EE686" : "#059669"}
                className={forceDark ? undefined : "dark:[stop-color:#2EE686]"}
              />
              <stop
                offset="100%"
                stopColor={forceDark ? "#059669" : "#047857"}
                className={forceDark ? undefined : "dark:[stop-color:#059669]"}
              />
            </linearGradient>
          </defs>

          {/* Expanding Shiny Corner Borders on Hover */}
          <g className="origin-center transition-all duration-300 ease-out group-hover/logo:scale-[1.09] group-hover/logo:brightness-125">
            {/* Top-Left */}
            <path
              d="M4 13V6.6L6.6 4H13"
              stroke={`url(#${frameGradId})`}
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M6.2 9.2V6.2H9.2L6.2 9.2Z"
              fill={`url(#${triGradId})`}
              opacity="0.75"
            />

            {/* Top-Right */}
            <path
              d="M27 4H33.4L36 6.6V13"
              stroke={`url(#${frameGradId})`}
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M33.8 9.2V6.2H30.8L33.8 9.2Z"
              fill={`url(#${triGradId})`}
              opacity="0.75"
            />

            {/* Bottom-Left */}
            <path
              d="M4 27V33.4L6.6 36H13"
              stroke={`url(#${frameGradId})`}
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M6.2 30.8V33.8H9.2L6.2 30.8Z"
              fill={`url(#${triGradId})`}
              opacity="0.75"
            />

            {/* Bottom-Right */}
            <path
              d="M27 36H33.4L36 33.4V27"
              stroke={`url(#${frameGradId})`}
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M33.8 30.8V33.8H30.8L33.8 30.8Z"
              fill={`url(#${triGradId})`}
              opacity="0.75"
            />
          </g>
        </svg>

        {/* Clean Modern Typography HK Monogram */}
        <span
          className={cn(
            "relative z-10 font-display text-[15px] font-extrabold tracking-[-0.04em] bg-clip-text text-transparent",
            forceDark
              ? "bg-gradient-to-br from-[#6EE7B7] via-[#2EE686] to-[#10B981]"
              : "bg-gradient-to-br from-[#059669] to-[#047857] dark:from-[#6EE7B7] dark:via-[#2EE686] dark:to-[#10B981]"
          )}
        >
          HK
        </span>
      </span>

      <span className="flex min-w-0 flex-col leading-none">
        <span className="inline-flex items-center gap-1.5 sm:gap-2">
          <span
            className={cn(
              "truncate text-[14px] font-bold uppercase tracking-[0.12em] sm:text-[15px] sm:tracking-[0.14em]",
              forceDark ? "text-[#F3F6F8]" : "text-[#0B1411] dark:text-[#F3F6F8]"
            )}
          >
            {name}
          </span>
          {badge && (
            <span
              className={cn(
                "rounded-md border px-1.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-wider",
                forceDark
                  ? "border-white/15 bg-white/5 text-[#98A4B3]"
                  : "border-[#CFE0D8] bg-[#F4F9F6] text-[#4A5E56] dark:border-white/15 dark:bg-white/5 dark:text-[#98A4B3]"
              )}
            >
              {badge}
            </span>
          )}
        </span>
        {subtitle && (
          <span
            className={cn(
              "mt-1 font-mono text-[10px] tracking-[0.14em]",
              forceDark ? "text-[#647181]" : "text-text-muted"
            )}
          >
            {subtitle}
          </span>
        )}
      </span>
    </span>
  );
}
