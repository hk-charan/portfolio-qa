"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils/cn";

export type MascotState =
  | "walking"
  | "idle"
  | "looking"
  | "confused"
  | "inspecting"
  | "torch_search"
  | "sending_http"
  | "bug_found"
  | "fixing"
  | "regression"
  | "api_load_test"
  | "prod_crash"
  | "rollback_fix"
  | "bug_fixed"
  | "jumping"
  | "sleeping"
  | "chatting";

const STATE_BUBBLES: Partial<Record<MascotState, string>> = {
  confused: "Wait... flaky test? 🤔",
  inspecting: "Something looks suspicious...",
  torch_search: "Scanning dark corners... 🔦",
  sending_http: "GET /api/health → 200 OK ✈️",
  bug_found: "Found a bug! 🐛",
  fixing: "Squashing bug & patching...",
  regression: "Running regression suite... 🧪",
  api_load_test: "Load testing 500 req/s... 🚀",
  prod_crash: "PROD 500! System crashing! 🚨",
  rollback_fix: "Deploying hotfix & smoke tests... ⚡",
  bug_fixed: "200 OK! All tests passed! ✅",
  jumping: "Zero defects! Wheee! ✨",
  sleeping: "Zzz... 😴",
};

export function QaBotFaceAvatar({
  className = "h-10 w-11",
}: {
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const gradId = `qa-face-${uid}`;

  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      aria-hidden="true"
      className={cn("overflow-visible", className)}
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="14"
          y1="6"
          x2="50"
          y2="50"
          gradientUnits="userSpaceOnUse"
        >
          <stop
            offset="0%"
            stopColor="#10B981"
            className="[stop-color:#10B981] dark:[stop-color:#6EE7B7]"
          />
          <stop
            offset="100%"
            stopColor="#059669"
            className="[stop-color:#059669] dark:[stop-color:#2EE686]"
          />
        </linearGradient>
      </defs>

      {/* Side ear pods */}
      <rect
        x="4"
        y="26"
        width="3.5"
        height="11"
        rx="1.75"
        className="fill-[#059669] dark:fill-[#2EE686]"
      />
      <rect
        x="56.5"
        y="26"
        width="3.5"
        height="11"
        rx="1.75"
        className="fill-[#059669] dark:fill-[#2EE686]"
      />

      {/* Antenna + Emitting Network Signal Waves */}
      <circle
        cx="32"
        cy="5.5"
        r="4.2"
        className="qa-signal-ring-1 stroke-[#059669] dark:stroke-[#2EE686]"
        strokeWidth="1.2"
      />
      <circle
        cx="32"
        cy="5.5"
        r="4.2"
        className="qa-signal-ring-2 stroke-[#059669] dark:stroke-[#2EE686]"
        strokeWidth="1.2"
      />
      <line
        x1="32"
        y1="14"
        x2="32"
        y2="6.5"
        className="stroke-[#059669] dark:stroke-[#2EE686]"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="32" cy="5.5" r="3.2" fill={`url(#${gradId})`} />

      {/* Rounded Head Shell (light-mode friendly white/emerald, dark-mode obsidian) */}
      <rect
        x="7.5"
        y="13.5"
        width="49"
        height="36"
        rx="16"
        className="fill-white stroke-[#059669] dark:fill-[#101C18] dark:stroke-[#2EE686]/55"
        strokeWidth="2.2"
      />

      {/* Clean Visor */}
      <rect
        x="13"
        y="19"
        width="38"
        height="25"
        rx="11"
        className="fill-[#ECFDF5] stroke-[#059669]/20 dark:fill-[#070E0C] dark:stroke-transparent"
        strokeWidth="1"
      />

      {/* Blinking Eyes + Cute Smile */}
      <rect
        x="20.5"
        y="25.5"
        width="6"
        height="8.5"
        rx="3"
        className="qa-eye-blink fill-[#059669] dark:fill-[#2EE686]"
      />
      <circle
        cx="24.5"
        cy="27.5"
        r="1.1"
        className="qa-eye-blink fill-white/90"
      />
      <rect
        x="37.5"
        y="25.5"
        width="6"
        height="8.5"
        rx="3"
        className="qa-eye-blink fill-[#059669] dark:fill-[#2EE686]"
      />
      <circle
        cx="41.5"
        cy="27.5"
        r="1.1"
        className="qa-eye-blink fill-white/90"
      />

      <path
        d="M28.5 37.5 Q32 40 35.5 37.5"
        className="stroke-[#059669] dark:stroke-[#2EE686]/85"
        strokeWidth="1.7"
        strokeLinecap="round"
        fill="none"
      />

      {/* Rosy Cheeks */}
      <circle
        cx="17.5"
        cy="37.5"
        r="2.2"
        className="fill-[#059669]/25 dark:fill-[#2EE686]/45"
      />
      <circle
        cx="46.5"
        cy="37.5"
        r="2.2"
        className="fill-[#059669]/25 dark:fill-[#2EE686]/45"
      />
    </svg>
  );
}

export function QaMascot({
  isOpen,
  isThinking = false,
  animationsEnabled = true,
  assistantName,
  onToggle,
}: {
  isOpen: boolean;
  isThinking?: boolean;
  animationsEnabled?: boolean;
  assistantName?: string;
  onToggle: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  const gradId = `qa-mascot-${uid}`;

  const [state, setState] = useState<MascotState>("idle");
  const [facing, setFacing] = useState<1 | -1>(-1);
  const [walkX, setWalkX] = useState(0);
  const [walkDurationMs, setWalkDurationMs] = useState(3200);
  const [isHovered, setIsHovered] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(true);
  const [look, setLook] = useState({ x: 0, y: 0 });

  const moverRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLButtonElement | null>(null);
  const cycleRef = useRef(0);
  const currentXRef = useRef(0);

  // Detect mobile viewport (mobile always uses face-only blinking bot)
  useEffect(() => {
    const updateViewport = () => {
      setIsMobileViewport(window.innerWidth < 768);
    };
    updateViewport();
    window.addEventListener("resize", updateViewport, { passive: true });
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  const faceOnlyMode = !animationsEnabled || isMobileViewport;

  // Pause animations when browser tab is not visible
  useEffect(() => {
    const onVisibilityChange = () => {
      setIsTabHidden(document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  // Subtle eye tracking toward pointer on desktop
  useEffect(() => {
    if (prefersReducedMotion || isTabHidden) return;
    if (
      typeof window === "undefined" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }

    const onMove = (e: MouseEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / 300));
      const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / 300));
      setLook({ x: dx * 2.4, y: dy * 1.6 });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [prefersReducedMotion, isTabHidden]);

  const freezeWalkInPlace = () => {
    if (moverRef.current) {
      const matrix = new DOMMatrixReadOnly(
        getComputedStyle(moverRef.current).transform
      );
      currentXRef.current = matrix.m41;
      setWalkDurationMs(0);
      setWalkX(matrix.m41);
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (!isOpen && state === "walking") {
      freezeWalkInPlace();
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const handleMascotClick = () => {
    if (!isOpen) {
      freezeWalkInPlace();
    }
    onToggle();
  };

  // Autonomous QA patrol state machine
  useEffect(() => {
    if (faceOnlyMode) {
      const id = requestAnimationFrame(() => {
        setState("idle");
        setWalkDurationMs(0);
        currentXRef.current = 0;
        setWalkX(0);
      });
      return () => cancelAnimationFrame(id);
    }

    if (isOpen) {
      const id = requestAnimationFrame(() => {
        setState("chatting");
      });
      return () => cancelAnimationFrame(id);
    }

    if (prefersReducedMotion || isTabHidden || isHovered) {
      if (isHovered && state === "walking") {
        const id = requestAnimationFrame(() => setState("idle"));
        return () => cancelAnimationFrame(id);
      }
      return;
    }

    let timeoutId: ReturnType<typeof setTimeout>;
    let cancelled = false;

    const walkTo = (targetX: number, nextFn: () => void) => {
      const dist = Math.abs(targetX - currentXRef.current);
      const duration = Math.max(2000, Math.round((dist / 52) * 1000));
      setFacing(targetX < currentXRef.current ? -1 : 1);
      setWalkDurationMs(duration);
      setState("walking");
      currentXRef.current = targetX;
      setWalkX(targetX);
      timeoutId = setTimeout(() => {
        if (!cancelled) nextFn();
      }, duration);
    };

    const runPatrol = () => {
      if (cancelled) return;
      const vw = window.innerWidth;
      const cycle = cycleRef.current;
      cycleRef.current += 1;

      const isLongWalk = cycle % 3 === 1;
      const isProdIncident = cycle % 2 === 1;
      const maxLeft =
        vw >= 1024 ? -Math.round(vw * (isLongWalk ? 0.8 : 0.44)) : -34;
      const midPoint = Math.round(maxLeft * 0.48);

      // Step 1: Walk to midpoint
      walkTo(midPoint, () => {
        // Simulated Production Crash -> Hotfix & Smoke Tests (every 2nd cycle)
        if (isProdIncident) {
          setFacing(-1);
          setState("prod_crash");
          timeoutId = setTimeout(() => {
            if (cancelled) return;
            setState("rollback_fix");
            timeoutId = setTimeout(() => {
              if (cancelled) return;
              setState("bug_fixed");
              timeoutId = setTimeout(() => {
                if (cancelled) return;
                walkTo(0, () => {
                  setState("sending_http");
                  setFacing(-1);
                  timeoutId = setTimeout(() => {
                    if (!cancelled) runPatrol();
                  }, 2400);
                });
              }, 2400);
            }, 3200);
          }, 3000);
          return;
        }

        // Normal cycle: Send tiny HTTP paper airplane or look/confused
        setState(cycle % 4 === 0 ? "sending_http" : cycle % 2 === 0 ? "confused" : "looking");
        timeoutId = setTimeout(() => {
          if (cancelled) return;
          walkTo(maxLeft, () => {
            // Alternate between magnifying-glass inspection and flashlight torch search
            setState(cycle % 4 === 0 ? "inspecting" : "torch_search");
            timeoutId = setTimeout(() => {
              if (cancelled) return;
              setState("bug_found");
              timeoutId = setTimeout(() => {
                if (cancelled) return;
                setState("fixing");
                timeoutId = setTimeout(() => {
                  if (cancelled) return;
                  setState(cycle % 4 === 0 ? "api_load_test" : "regression");
                  timeoutId = setTimeout(() => {
                    if (cancelled) return;
                    setState("bug_fixed");
                    timeoutId = setTimeout(() => {
                      if (cancelled) return;
                      walkTo(0, () => {
                        // Upright sleeping expression (every 4th cycle) or joyful jump
                        if (cycle % 4 === 2) {
                          setState("sleeping");
                          setFacing(-1);
                          timeoutId = setTimeout(() => {
                            if (!cancelled) runPatrol();
                          }, 4200);
                        } else {
                          setState("jumping");
                          setFacing(-1);
                          timeoutId = setTimeout(() => {
                            if (cancelled) return;
                            setState("idle");
                            timeoutId = setTimeout(() => {
                              runPatrol();
                            }, 1600);
                          }, 1800);
                        }
                      });
                    }, 2400);
                  }, 2600);
                }, 2800);
              }, 2400);
            }, 2500);
          });
        }, 2200);
      });
    };

    timeoutId = setTimeout(runPatrol, 1100);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, prefersReducedMotion, isTabHidden, isHovered, faceOnlyMode]);

  const effectiveState: MascotState = isOpen
    ? "chatting"
    : isHovered
      ? "idle"
      : state;
  const paused = Boolean(prefersReducedMotion || isTabHidden);

  const activeBubble = isOpen
    ? null
    : isHovered
      ? "Hi! 😊"
      : STATE_BUBBLES[effectiveState] ?? null;

  const isWalking = effectiveState === "walking" && !paused;
  const isInspecting =
    effectiveState === "inspecting" || effectiveState === "bug_found";
  const isTorchSearch = effectiveState === "torch_search";
  const isSendingHttp = effectiveState === "sending_http";
  const showBug = effectiveState === "bug_found";
  const isFixing = effectiveState === "fixing";
  const isRegression = effectiveState === "regression";
  const isLoadTest = effectiveState === "api_load_test";
  const isProdCrash = effectiveState === "prod_crash";
  const isRollbackFix = effectiveState === "rollback_fix";
  const isChatting = effectiveState === "chatting";
  const isSittingWithLaptop =
    isFixing || isRegression || isLoadTest || isRollbackFix || isChatting;
  const isTyping =
    isFixing ||
    isRegression ||
    isLoadTest ||
    isRollbackFix ||
    (isChatting && isThinking);
  const showFixed = effectiveState === "bug_fixed";
  const isJumping = effectiveState === "jumping";
  const isSleeping = effectiveState === "sleeping";
  const isConfused = effectiveState === "confused";
  const isWavingUpward =
    !isSittingWithLaptop && (isHovered || showFixed || isJumping);

  // Face-only blinking bot (used when animation is disabled by admin/user or on mobile)
  if (faceOnlyMode) {
    return (
      <div className="relative flex flex-col items-end">
        <button
          ref={containerRef}
          type="button"
          onClick={onToggle}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          aria-label={
            isOpen
              ? `Close ${assistantName || "QA assistant"}`
              : `Open ${assistantName || "QA assistant"}`
          }
          aria-expanded={isOpen}
          className="group relative inline-flex cursor-pointer items-center justify-center rounded-full bg-transparent p-0.5 transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669] dark:focus-visible:outline-[#2EE686]"
        >
          <QaBotFaceAvatar className="h-9 w-10 md:h-12 md:w-14" />
        </button>
      </div>
    );
  }

  return (
    <div
      ref={moverRef}
      className="relative flex flex-col items-end"
      style={{
        transform: `translate3d(${walkX}px, 0, 0)`,
        transitionProperty: "transform",
        transitionDuration: `${walkDurationMs}ms`,
        transitionTimingFunction: "linear",
      }}
    >
        {/* Speech Bubble */}
        <AnimatePresence>
          {activeBubble && (
            <motion.div
              key={activeBubble}
              initial={{ opacity: 0, y: 6, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.92 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none mb-1.5 whitespace-nowrap rounded-full border border-[#CFE0D8] bg-white/95 px-3 py-1 font-mono text-[11px] font-semibold text-[#047857] shadow-sm backdrop-blur-sm dark:border-[#2EE686]/35 dark:bg-[#0B1411]/95 dark:text-[#2EE686]"
            >
              {activeBubble}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Clickable Mascot */}
        <button
          ref={containerRef}
          type="button"
          onClick={handleMascotClick}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          aria-label={
            isOpen
              ? `Close ${assistantName || "QA assistant"}`
              : `Open ${assistantName || "QA assistant"}`
          }
          aria-expanded={isOpen}
          className={cn(
            "qa-mascot-btn group relative inline-flex cursor-pointer items-center justify-center rounded-full bg-transparent p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669] dark:focus-visible:outline-[#2EE686]",
            paused && "qa-mascot-paused"
          )}
        >
          <svg
            viewBox="0 0 100 96"
            fill="none"
            aria-hidden="true"
            className="h-[80px] w-[80px] overflow-visible"
          >
            <defs>
              <linearGradient
                id={gradId}
                x1="20"
                y1="8"
                x2="80"
                y2="88"
                gradientUnits="userSpaceOnUse"
              >
                <stop
                  offset="0%"
                  stopColor="#10B981"
                  className="[stop-color:#10B981] dark:[stop-color:#6EE7B7]"
                />
                <stop
                  offset="100%"
                  stopColor="#059669"
                  className="[stop-color:#059669] dark:[stop-color:#2EE686]"
                />
              </linearGradient>
            </defs>

            {/* Ground Contact Shadow */}
            <ellipse
              cx="50"
              cy="90"
              rx={isSittingWithLaptop ? "25" : "19"}
              ry="3.2"
              className={cn(
                "fill-[#059669]/18 transition-all duration-300 dark:fill-[#2EE686]/18",
                (showFixed || showBug || isJumping || isProdCrash) &&
                  "qa-shadow-hop"
              )}
            />

            {/* Production Server Status Card (during prod_crash / rollback_fix) */}
            {(isProdCrash || isRollbackFix) && (
              <g>
                <rect
                  x="-18"
                  y="44"
                  width="32"
                  height="26"
                  rx="4"
                  className={cn(
                    "transition-colors duration-300",
                    isProdCrash
                      ? "fill-[#2A1116] stroke-[#EF4444]"
                      : "fill-[#0D211B] stroke-[#2EE686]"
                  )}
                  strokeWidth="1.6"
                />
                <text
                  x="-2"
                  y="55"
                  textAnchor="middle"
                  className={cn(
                    "font-mono text-[6.5px] font-bold",
                    isProdCrash ? "fill-[#FCA5A5]" : "fill-[#6EE7B7]"
                  )}
                >
                  {isProdCrash ? "PROD" : "HOTFIX"}
                </text>
                <text
                  x="-2"
                  y="64"
                  textAnchor="middle"
                  className={cn(
                    "font-mono text-[7px] font-bold",
                    isProdCrash ? "fill-[#EF4444]" : "fill-[#2EE686]"
                  )}
                >
                  {isProdCrash ? "500!" : "200✓"}
                </text>
              </g>
            )}

            {/* Moving Bug on the ground */}
            {(showBug || isFixing) && (
              <g className={showBug ? "qa-bug-scurry" : "qa-bug-zap"}>
                <ellipse
                  cx="84"
                  cy="86"
                  rx="4.2"
                  ry="3"
                  className="fill-[#EF4444] dark:fill-[#F87171]"
                />
                <circle
                  cx="87.8"
                  cy="85.2"
                  r="1.6"
                  className="fill-[#DC2626] dark:fill-[#FCA5A5]"
                />
                <path
                  d="M81 84l-2-2M84 83.5V81M83 88.5l-2 1.5M86 88.5l1 2"
                  className="stroke-[#DC2626] dark:stroke-[#F87171]"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </g>
            )}

            {/* Green Verified Checkmark (during bug_fixed) */}
            {showFixed && (
              <g className="qa-check-pop">
                <circle
                  cx="84"
                  cy="84"
                  r="5.5"
                  className="fill-[#059669] dark:fill-[#2EE686]"
                />
                <path
                  d="M81.5 84l1.6 1.6 3.4-3.5"
                  className="stroke-white dark:stroke-[#05120C]"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            )}

            {/* Floating Zzz when sleeping upright */}
            {isSleeping && (
              <g className="qa-zzz-float">
                <text
                  x="68"
                  y="22"
                  className="fill-[#059669] font-mono text-[10px] font-bold dark:fill-[#2EE686]"
                >
                  Z
                </text>
                <text
                  x="76"
                  y="14"
                  className="fill-[#059669]/80 font-mono text-[8px] font-bold dark:fill-[#2EE686]/80"
                >
                  z
                </text>
                <text
                  x="82"
                  y="8"
                  className="fill-[#059669]/60 font-mono text-[6.5px] font-bold dark:fill-[#2EE686]/60"
                >
                  z
                </text>
              </g>
            )}

            {/* Facing Transform Wrapper (no laying down) */}
            <g
              style={{
                transform: `scaleX(${
                  isSittingWithLaptop || isHovered ? 1 : facing
                })`,
                transformOrigin: "50px 76px",
                transition: "transform 260ms ease-out",
              }}
            >
              {/* Legs */}
              <g
                className="transition-transform duration-300"
                style={{
                  transform: isSittingWithLaptop
                    ? "translateY(7px)"
                    : "translateY(0px)",
                }}
              >
                <rect
                  x="40"
                  y="72"
                  width="7"
                  height={isSittingWithLaptop ? "9" : "14"}
                  rx="3.5"
                  className={cn(
                    "fill-[#1E293B] dark:fill-[#1A2B24]",
                    isWalking && "qa-leg-l"
                  )}
                />
                <rect
                  x="53"
                  y="72"
                  width="7"
                  height={isSittingWithLaptop ? "9" : "14"}
                  rx="3.5"
                  className={cn(
                    "fill-[#1E293B] dark:fill-[#1A2B24]",
                    isWalking && "qa-leg-r"
                  )}
                />
              </g>

              {/* Torso + Arms + Head */}
              <g
                style={{
                  transform: isSittingWithLaptop
                    ? "translateY(8px)"
                    : "translateY(0px)",
                  transition: "transform 300ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <g
                  className={cn(
                    showBug || isProdCrash
                      ? "qa-bot-surprise"
                      : showFixed || isJumping
                        ? "qa-bot-celebrate"
                        : effectiveState === "inspecting"
                          ? "qa-bot-lean"
                          : isWalking
                            ? "qa-bot-walk-bob"
                            : isSleeping
                              ? "qa-bot-sleep-breathe"
                              : "qa-bot-idle-bob"
                  )}
                >
                  {/* Torso */}
                  <rect
                    x="33"
                    y="46"
                    width="34"
                    height="30"
                    rx="12"
                    className="fill-[#1E293B] stroke-[#059669]/45 dark:fill-[#101C18] dark:stroke-[#2EE686]/45"
                    strokeWidth="2"
                  />

                  {/* Static Chest LED Panel */}
                  <rect
                    x="42"
                    y="60"
                    width="16"
                    height="6"
                    rx="3"
                    className="fill-[#0F172A] dark:fill-[#07120E]"
                  />
                  <rect
                    x="44"
                    y="62"
                    width="8"
                    height="2"
                    rx="1"
                    className="fill-[#2EE686]"
                  />

                  {/* Left Arm (raised in panic during prod_crash) */}
                  {isProdCrash ? (
                    <path
                      d="M35 53 Q25 43 26 32"
                      className="qa-arm-wave-up-l stroke-[#1E293B] dark:stroke-[#1A2B24]"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                    />
                  ) : (
                    <path
                      d="M35 54 Q27 60 27 67"
                      className={cn(
                        "stroke-[#1E293B] dark:stroke-[#1A2B24]",
                        isTyping
                          ? "qa-arm-type-l"
                          : isWalking
                            ? "qa-arm-l"
                            : ""
                      )}
                      strokeWidth="5.5"
                      strokeLinecap="round"
                    />
                  )}

                  {/* Right Arm */}
                  {isWavingUpward || isProdCrash ? (
                    <path
                      d="M65 53 Q75 43 74 32"
                      className="qa-arm-wave-up stroke-[#1E293B] dark:stroke-[#1A2B24]"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                    />
                  ) : isInspecting ? (
                    <path
                      d="M65 53 Q78 46 74 37"
                      className="stroke-[#1E293B] dark:stroke-[#1A2B24]"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                    />
                  ) : isSendingHttp ? (
                    <path
                      d="M65 53 Q76 47 78 42"
                      className="stroke-[#1E293B] dark:stroke-[#1A2B24]"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                    />
                  ) : (
                    <path
                      d="M65 54 Q73 60 73 67"
                      className={cn(
                        "stroke-[#1E293B] dark:stroke-[#1A2B24]",
                        isTyping
                          ? "qa-arm-type-r"
                          : isWalking
                            ? "qa-arm-r"
                            : ""
                      )}
                      strokeWidth="5.5"
                      strokeLinecap="round"
                    />
                  )}

                  {/* Magnifying Glass held UP directly in front of bot's eyes */}
                  {isInspecting && (
                    <g className="qa-magnifier-scan">
                      <path
                        d="M73 38 L71 34"
                        className="stroke-[#047857] dark:stroke-[#2EE686]"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                      <circle
                        cx="69"
                        cy="28"
                        r="6.5"
                        className="fill-[#ECFDF5]/45 stroke-[#059669] dark:fill-[#0D211B]/45 dark:stroke-[#2EE686]"
                        strokeWidth="2"
                      />
                    </g>
                  )}

                  {/* Tiny HTTP Paper Airplane */}
                  {isSendingHttp && (
                    <g className="qa-paper-plane">
                      <polygon
                        points="76,40 91,34 81,45"
                        className="fill-[#059669] dark:fill-[#2EE686]"
                      />
                      <polygon
                        points="76,40 81,45 83,41"
                        className="fill-[#047857] dark:fill-[#10B981]"
                      />
                    </g>
                  )}

                  {/* Flashlight / Torch searching for bugs */}
                  {isTorchSearch && (
                    <g className="qa-torch-sweep">
                      {/* Light beam cone */}
                      <polygon
                        points="78,61 98,52 98,84"
                        className="fill-[#FBBF24]/25 dark:fill-[#2EE686]/22"
                      />
                      {/* Torch body */}
                      <rect
                        x="68"
                        y="59"
                        width="10"
                        height="4.8"
                        rx="1.5"
                        className="fill-[#334155] stroke-[#059669] dark:fill-[#1A2B24] dark:stroke-[#2EE686]"
                        strokeWidth="1.2"
                      />
                      <circle
                        cx="78"
                        cy="61.4"
                        r="2"
                        className="fill-[#FDE047] dark:fill-[#2EE686]"
                      />
                    </g>
                  )}

                  {/* Head */}
                  <g
                    className={cn(
                      effectiveState === "looking"
                        ? "qa-head-look"
                        : isConfused
                          ? "qa-head-confused"
                          : isWalking
                            ? "qa-head-walk"
                            : isTyping
                              ? "qa-head-type"
                              : ""
                    )}
                  >
                    {/* Side ear pods */}
                    <rect
                      x="21.5"
                      y="26"
                      width="3.5"
                      height="11"
                      rx="1.75"
                      className="fill-[#059669] dark:fill-[#2EE686]"
                    />
                    <rect
                      x="75"
                      y="26"
                      width="3.5"
                      height="11"
                      rx="1.75"
                      className="fill-[#059669] dark:fill-[#2EE686]"
                    />

                    <circle
                      cx="50"
                      cy="6"
                      r="4.2"
                      className="qa-signal-ring-1 stroke-[#059669] dark:stroke-[#2EE686]"
                      strokeWidth="1.2"
                    />
                    <circle
                      cx="50"
                      cy="6"
                      r="4.2"
                      className="qa-signal-ring-2 stroke-[#059669] dark:stroke-[#2EE686]"
                      strokeWidth="1.2"
                    />
                    <line
                      x1="50"
                      y1="15"
                      x2="50"
                      y2="7"
                      className="stroke-[#059669] dark:stroke-[#2EE686]"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="50"
                      cy="6"
                      r="3.4"
                      fill={`url(#${gradId})`}
                      className={cn(
                        (isThinking ||
                          isFixing ||
                          isRegression ||
                          isLoadTest ||
                          isRollbackFix) &&
                          "qa-bulb-think",
                        (showBug || isProdCrash) && "fill-[#F87171]",
                        isConfused && "fill-[#FBBF24]"
                      )}
                    />

                    {(showBug || isProdCrash) && (
                      <text
                        x="57"
                        y="10"
                        className="qa-alert-pop fill-[#EF4444] font-mono text-[10px] font-bold dark:fill-[#F87171]"
                      >
                        !
                      </text>
                    )}

                    {isConfused && (
                      <text
                        x="58"
                        y="11"
                        className="qa-alert-pop fill-[#D97706] font-mono text-[11px] font-bold dark:fill-[#FBBF24]"
                      >
                        ?
                      </text>
                    )}

                    {/* Head Shell */}
                    <rect
                      x="25"
                      y="14"
                      width="50"
                      height="35"
                      rx="15"
                      className="fill-[#1E293B] stroke-[#059669]/50 dark:fill-[#101C18] dark:stroke-[#2EE686]/50"
                      strokeWidth="2"
                    />
                    {/* Visor Screen */}
                    <rect
                      x="31"
                      y="20"
                      width="38"
                      height="23"
                      rx="10.5"
                      className="fill-[#070E0C]"
                    />

                    {/* Expressive Eyes + Mouth */}
                    <g transform={`translate(${look.x}, ${look.y})`}>
                      {isSleeping ? (
                        /* Peaceful Sleeping Eyes + Tiny Mouth */
                        <>
                          <path
                            d="M38 30.5 Q41.5 33 45 30.5"
                            className="stroke-[#2EE686]/75"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            fill="none"
                          />
                          <path
                            d="M55 30.5 Q58.5 33 62 30.5"
                            className="stroke-[#2EE686]/75"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            fill="none"
                          />
                          <circle
                            cx="50"
                            cy="36.5"
                            r="1.4"
                            className="fill-[#2EE686]/55"
                          />
                        </>
                      ) : isConfused ? (
                        /* Confused o_O Eyes + Wavy Mouth */
                        <>
                          <circle
                            cx="41.5"
                            cy="29.5"
                            r="4"
                            className="fill-[#FBBF24]"
                          />
                          <circle cx="42.5" cy="28" r="1.2" fill="#FFFBEB" />
                          <rect
                            x="55"
                            y="28"
                            width="6.5"
                            height="3"
                            rx="1.5"
                            className="fill-[#FBBF24]"
                          />
                          <path
                            d="M46.5 36.5 Q48.5 35 50 36.5 Q51.5 38 53.5 36.5"
                            className="stroke-[#FBBF24]"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            fill="none"
                          />
                        </>
                      ) : showFixed || isHovered || isJumping ? (
                        /* Happy ^_^ Eyes + Big Cute Smile */
                        <>
                          <path
                            d="M38 30.5 Q41.5 25.5 45 30.5"
                            className="stroke-[#2EE686]"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            fill="none"
                          />
                          <path
                            d="M55 30.5 Q58.5 25.5 62 30.5"
                            className="stroke-[#2EE686]"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            fill="none"
                          />
                          <path
                            d="M46 35.5 Q50 39 54 35.5"
                            className="stroke-[#2EE686]"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            fill="none"
                          />
                        </>
                      ) : showBug || isProdCrash ? (
                        /* Surprised / Panic O_O Eyes + Open Mouth */
                        <>
                          <circle
                            cx="41.5"
                            cy="29.5"
                            r="4.2"
                            className="fill-[#F87171]"
                          />
                          <circle cx="42.5" cy="28" r="1.3" fill="#FFFFFF" />
                          <circle
                            cx="58.5"
                            cy="29.5"
                            r="4.2"
                            className="fill-[#F87171]"
                          />
                          <circle cx="59.5" cy="28" r="1.3" fill="#FFFFFF" />
                          <ellipse
                            cx="50"
                            cy="37"
                            rx="2.3"
                            ry="2.6"
                            className="fill-[#F87171]"
                          />
                        </>
                      ) : (
                        /* Blinking Pill Eyes with Catchlights + Gentle Smile */
                        <g
                          className={cn(
                            (effectiveState === "looking" ||
                              isRegression ||
                              isLoadTest ||
                              isRollbackFix ||
                              isTorchSearch) &&
                              "qa-eyes-dart",
                            (effectiveState === "inspecting" || isFixing) &&
                              "qa-eyes-squint"
                          )}
                        >
                          <rect
                            x="38.5"
                            y="25.5"
                            width="6"
                            height="8.5"
                            rx="3"
                            className="qa-eye-blink fill-[#2EE686]"
                          />
                          <circle
                            cx="42.5"
                            cy="27.5"
                            r="1.1"
                            className="qa-eye-blink fill-white/85"
                          />
                          <rect
                            x="55.5"
                            y="25.5"
                            width="6"
                            height="8.5"
                            rx="3"
                            className="qa-eye-blink fill-[#2EE686]"
                          />
                          <circle
                            cx="59.5"
                            cy="27.5"
                            r="1.1"
                            className="qa-eye-blink fill-white/85"
                          />
                          <path
                            d="M47 36.5 Q50 38.5 53 36.5"
                            className="stroke-[#2EE686]/80"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            fill="none"
                          />
                        </g>
                      )}
                    </g>

                    {/* Cheeks */}
                    <circle
                      cx="35"
                      cy="37.5"
                      r={showFixed || isHovered || isJumping ? "2.8" : "2.2"}
                      className={cn(
                        "transition-all duration-300",
                        showFixed || isHovered || isJumping
                          ? "fill-[#2EE686]/80"
                          : "fill-[#2EE686]/45"
                      )}
                    />
                    <circle
                      cx="65"
                      cy="37.5"
                      r={showFixed || isHovered || isJumping ? "2.8" : "2.2"}
                      className={cn(
                        "transition-all duration-300",
                        showFixed || isHovered || isJumping
                          ? "fill-[#2EE686]/80"
                          : "fill-[#2EE686]/45"
                      )}
                    />
                  </g>
                </g>
              </g>
            </g>

            {/* Cute Laptop when sitting */}
            {isSittingWithLaptop && (
              <g className="qa-laptop-pop">
                <rect
                  x="27"
                  y="57"
                  width="46"
                  height="24"
                  rx="3.5"
                  className="fill-[#0F172A] stroke-[#059669] dark:fill-[#0B1713] dark:stroke-[#2EE686]"
                  strokeWidth="1.8"
                />
                {isRegression || isRollbackFix || isLoadTest ? (
                  <g>
                    <rect
                      x="37"
                      y="64"
                      width="26"
                      height="2.5"
                      rx="1.25"
                      className="fill-[#2EE686]/35"
                    />
                    <rect
                      x="37"
                      y="64"
                      width="18"
                      height="2.5"
                      rx="1.25"
                      className="qa-regression-bar fill-[#2EE686]"
                    />
                    <rect
                      x="37"
                      y="70"
                      width="20"
                      height="2.5"
                      rx="1.25"
                      className="fill-[#2EE686]/70"
                    />
                  </g>
                ) : (
                  <path
                    d="M45 69l3.5 3.5 7-7.5"
                    className="stroke-[#2EE686]"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                )}
                <rect
                  x="23"
                  y="81"
                  width="54"
                  height="4"
                  rx="2"
                  className="fill-[#1E293B] stroke-[#059669]/60 dark:fill-[#101C18] dark:stroke-[#2EE686]/60"
                  strokeWidth="1.2"
                />
              </g>
            )}

            {/* Floating Sparkles */}
            {(showFixed || isHovered || isJumping) && (
              <g className="qa-sparkles">
                <path
                  d="M18 24l1.4 3.6L23 29l-3.6 1.4L18 34l-1.4-3.6L13 29l3.6-1.4z"
                  className="qa-spark-a fill-[#059669] dark:fill-[#2EE686]"
                />
                <path
                  d="M82 14l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z"
                  className="qa-spark-b fill-[#10B981] dark:fill-[#6EE7B7]"
                />
                <path
                  d="M86 40l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"
                  className="qa-spark-c fill-[#059669] dark:fill-[#2EE686]"
                />
              </g>
            )}
          </svg>
        </button>
      </div>
  );
}
