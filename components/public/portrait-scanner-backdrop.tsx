import { cn } from "@/lib/utils/cn";

export function PortraitScannerBackdrop({
  scanning = true,
  className,
}: {
  scanning?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      {/* Dual-theme obsidian-teal / mint-alabaster base */}
      <div className="absolute inset-0 bg-[#E5F4EC] dark:bg-[#081214]" />

      {/* Fine coordinate grid */}
      <div
        className="absolute inset-0 opacity-60 dark:opacity-100"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(5, 150, 105, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(5, 150, 105, 0.14) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />
      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(46, 230, 134, 0.085) 1px, transparent 1px), linear-gradient(to bottom, rgba(46, 230, 134, 0.085) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Ambient radial emerald glow behind silhouette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(5,150,105,0.16)_0%,rgba(5,150,105,0.04)_42%,transparent_72%)] dark:bg-[radial-gradient(circle_at_50%_46%,rgba(46,230,134,0.22)_0%,rgba(46,230,134,0.06)_42%,transparent_72%)]" />

      {/* Custom Low-Poly Faceted Bust & HUD Telemetry SVG */}
      <svg
        viewBox="0 0 300 400"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full text-[#059669] dark:text-[#2EE686]"
      >
        <defs>
          <linearGradient
            id="bustFade"
            x1="150"
            y1="95"
            x2="150"
            y2="345"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.95" />
            <stop offset="68%" stopColor="currentColor" stopOpacity="0.72" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.06" />
          </linearGradient>

          <linearGradient
            id="bustFill"
            x1="150"
            y1="100"
            x2="150"
            y2="310"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.16" />
            <stop offset="60%" stopColor="currentColor" stopOpacity="0.06" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>

          <filter id="hudGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Subtle top-left micro telemetry bars (no fake text) */}
        <g opacity="0.45">
          <rect x="20" y="34" width="38" height="2" rx="1" fill="currentColor" />
          <rect x="20" y="40" width="24" height="2" rx="1" fill="currentColor" opacity="0.6" />
          <rect x="20" y="46" width="30" height="2" rx="1" fill="currentColor" opacity="0.4" />
          <rect x="20" y="52" width="16" height="2" rx="1" fill="currentColor" opacity="0.3" />
        </g>

        {/* Bottom-right micro telemetry bars */}
        <g opacity="0.35">
          <rect x="242" y="256" width="34" height="2" rx="1" fill="currentColor" />
          <rect x="252" y="262" width="24" height="2" rx="1" fill="currentColor" opacity="0.7" />
          <rect x="246" y="268" width="30" height="2" rx="1" fill="currentColor" opacity="0.5" />
          <rect x="258" y="274" width="18" height="2" rx="1" fill="currentColor" opacity="0.35" />
        </g>

        {/* Right vertical ruler tick marks */}
        <g stroke="currentColor" strokeOpacity="0.38" strokeWidth="1">
          {Array.from({ length: 14 }).map((_, i) => (
            <line
              key={`rt-${i}`}
              x1={i % 3 === 0 ? 270 : 274}
              y1={64 + i * 7}
              x2={278}
              y2={64 + i * 7}
            />
          ))}
        </g>

        {/* Left alignment leader line + crosshair (×) */}
        <g stroke="currentColor" strokeOpacity="0.42" strokeWidth="1">
          <line x1="20" y1="226" x2="108" y2="226" />
          <line x1="34" y1="184" x2="34" y2="250" />
          <g transform="translate(27 204)" strokeOpacity="0.65">
            <line x1="-3.5" y1="-3.5" x2="3.5" y2="3.5" />
            <line x1="3.5" y1="-3.5" x2="-3.5" y2="3.5" />
          </g>
          {Array.from({ length: 6 }).map((_, i) => (
            <line
              key={`lt-${i}`}
              x1={22}
              y1={266 + i * 6}
              x2={i % 2 === 0 ? 28 : 25}
              y2={266 + i * 6}
            />
          ))}
        </g>

        {/* Right alignment leader line + crosshair (×) */}
        <g stroke="currentColor" strokeOpacity="0.42" strokeWidth="1">
          <line x1="206" y1="180" x2="278" y2="180" />
          <line x1="258" y1="142" x2="258" y2="224" />
          <g transform="translate(268 190)" strokeOpacity="0.65">
            <line x1="-3.5" y1="-3.5" x2="3.5" y2="3.5" />
            <line x1="3.5" y1="-3.5" x2="-3.5" y2="3.5" />
          </g>
        </g>

        {/* Subtle bottom-right L-bracket */}
        <path
          d="M 266 346 L 282 346 L 282 330"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.7"
        />

        {/* Low-poly Geometric Bust Silhouette */}
        <g filter="url(#hudGlow)">
          <path
            d="M 150 96 L 184 108 L 194 134 L 194 156 L 201 160 L 199 178 L 192 184 L 186 210 L 166 232 L 134 232 L 114 210 L 108 184 L 101 178 L 99 160 L 106 156 L 106 134 L 116 108 Z"
            fill="url(#bustFill)"
            stroke="url(#bustFade)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M 106 156 L 114 140 L 122 126 L 146 132 L 178 122 L 188 136 L 194 156"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path
            d="M 114 140 L 109 168 L 116 206 M 188 136 L 191 168 L 184 206"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="0.9"
          />
          <path
            d="M 134 232 L 150 242 L 166 232"
            stroke="currentColor"
            strokeOpacity="0.38"
            strokeWidth="1.1"
          />
          <path
            d="M 129 228 L 127 246 L 82 268 L 62 304 L 54 342 M 171 228 L 173 246 L 218 268 L 238 304 L 246 342"
            stroke="url(#bustFade)"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 127 246 L 150 264 L 173 246"
            stroke="url(#bustFade)"
            strokeWidth="1.25"
            strokeLinejoin="round"
            opacity="0.7"
          />
          <path
            d="M 150 264 L 150 342"
            stroke="url(#bustFade)"
            strokeWidth="1"
            opacity="0.4"
          />
          <path
            d="M 82 268 L 106 296 L 150 264 L 194 296 L 218 268"
            stroke="url(#bustFade)"
            strokeWidth="1"
            opacity="0.36"
          />
          <path
            d="M 106 296 L 94 342 M 194 296 L 206 342 M 62 304 L 106 296 M 238 304 L 194 296"
            stroke="url(#bustFade)"
            strokeWidth="0.9"
            opacity="0.28"
          />
          <path
            d="M 106 296 L 150 330 L 194 296"
            stroke="url(#bustFade)"
            strokeWidth="0.9"
            opacity="0.2"
          />
        </g>
      </svg>

      {/* Sweeping vertical laser scanline */}
      {scanning && (
        <div className="animate-portrait-scan pointer-events-none absolute inset-x-0 top-0 h-20">
          <div className="h-full w-full bg-gradient-to-b from-transparent via-[#059669]/18 to-[#059669]/28 dark:via-[#2EE686]/16 dark:to-[#2EE686]/30" />
          <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#059669] to-transparent shadow-[0_0_16px_rgba(5,150,105,0.65)] dark:via-[#2EE686] dark:shadow-[0_0_18px_rgba(46,230,134,0.85)]" />
        </div>
      )}
    </div>
  );
}
