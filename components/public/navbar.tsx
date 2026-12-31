"use client";

import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { BrandLogo } from "@/components/shared/brand-logo";
import { cn } from "@/lib/utils/cn";

const NAV_LINKS = [
  { href: "/about", index: "01.", label: "About" },
  { href: "/projects", index: "02.", label: "Projects" },
  { href: "/experience", index: "03.", label: "Experience" },
  { href: "/blog", index: "04.", label: "Blog" },
  { href: "/contact", index: "05.", label: "Contact" },
];

function NavHeaderProgressLine() {
  const { pending } = useLinkStatus();
  if (!pending) return null;

  return (
    <span
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-[63px] z-50 h-[2px] overflow-hidden bg-[#059669]/15 dark:bg-[#2EE686]/15"
    >
      <span className="animate-scan-sweep block h-full w-2/5 rounded-full bg-gradient-to-r from-transparent via-[#059669] to-transparent dark:via-[#2EE686]" />
    </span>
  );
}

/** Zero-layout-shift blinking/pulsing overlay for desktop nav pills */
function NavPillPending({ isActive }: { isActive: boolean }) {
  const { pending } = useLinkStatus();
  if (!pending) return null;

  return (
    <>
      <NavHeaderProgressLine />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 animate-pulse rounded-full border",
          isActive
            ? "border-[#059669]/50 bg-[#059669]/10 dark:border-[#2EE686]/50 dark:bg-[#2EE686]/10"
            : "border-[#059669]/40 bg-[#ECFDF5] dark:border-[#2EE686]/40 dark:bg-[#0D211B]"
        )}
      />
    </>
  );
}

/** Zero-layout-shift blinking indicator for Home brand link */
function NavHomePending() {
  const { pending } = useLinkStatus();
  if (!pending) return null;

  return (
    <>
      <NavHeaderProgressLine />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-2 -inset-y-1 animate-pulse rounded-xl bg-[#059669]/10 dark:bg-[#2EE686]/10"
      />
    </>
  );
}

/** Zero-layout-shift blinking indicator for Let's Connect CTA */
function NavConnectPending() {
  const { pending } = useLinkStatus();
  if (!pending) return null;

  return (
    <>
      <NavHeaderProgressLine />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 animate-pulse rounded-full border border-[#059669]/50 bg-[#059669]/10 dark:border-[#2EE686]/50 dark:bg-[#2EE686]/10"
      />
    </>
  );
}

/** Zero-layout-shift blinking dot for mobile drawer links */
function NavMobilePending() {
  const { pending } = useLinkStatus();
  if (!pending) return null;

  return (
    <span
      aria-hidden="true"
      className="ml-auto h-2 w-2 shrink-0 animate-ping rounded-full bg-[#059669] dark:bg-[#2EE686]"
    />
  );
}

function AvailabilityStatusPill({ statusText }: { statusText: string }) {
  const viewportRef = useRef<HTMLSpanElement | null>(null);
  const textRef = useRef<HTMLSpanElement | null>(null);
  const [shiftPx, setShiftPx] = useState(0);

  const handleMouseEnter = () => {
    const viewport = viewportRef.current;
    const text = textRef.current;
    if (!viewport || !text) return;
    const overflow = text.scrollWidth - viewport.clientWidth;
    if (overflow > 2) {
      setShiftPx(overflow + 4);
    }
  };

  const handleMouseLeave = () => {
    setShiftPx(0);
  };

  return (
    <span
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      title={statusText}
      className="hidden items-center gap-2 rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#047857] dark:border-[#2EE686]/35 dark:bg-[#0D1E19]/90 dark:text-[#2EE686] xl:inline-flex"
    >
      <span className="relative flex h-1.5 w-1.5 shrink-0">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#059669] opacity-75 dark:bg-[#2EE686]" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#059669] dark:bg-[#2EE686]" />
      </span>
      <span
        ref={viewportRef}
        className="relative block w-[190px] overflow-hidden whitespace-nowrap"
      >
        <span
          ref={textRef}
          className="inline-block transition-transform duration-[1800ms] ease-in-out"
          style={{
            transform: shiftPx > 0 ? `translateX(-${shiftPx}px)` : "translateX(0px)",
          }}
        >
          {statusText}
        </span>
      </span>
    </span>
  );
}

export function Navbar({
  logoText = "CHARAN",
  resumeUrl,
  availabilityStatus,
}: {
  logoText?: string;
  resumeUrl?: string | null;
  availabilityStatus?: string | null;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const statusText = availabilityStatus?.trim()
    ? availabilityStatus.trim()
    : "AVAILABLE FOR NEW OPPORTUNITIES";

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#D7E3DD]/90 bg-[#F4F9F6]/85 text-[#0B1411] backdrop-blur-xl transition-colors dark:border-white/10 dark:bg-[#070B0F]/88 dark:text-[#F3F6F8]">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group relative inline-flex shrink-0 items-center transition-opacity hover:opacity-90"
        >
          <NavHomePending />
          <BrandLogo name={logoText} />
        </Link>

        {/* Center Pill Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 rounded-full border border-[#D5E2DC] bg-white/80 p-1 shadow-xs dark:border-white/10 dark:bg-[#0C1319]/85 dark:shadow-none md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors lg:px-4",
                  isActive
                    ? "text-[#047857] dark:text-[#2EE686]"
                    : "text-[#3F524B] hover:text-[#0B1411] dark:text-[#98A4B3] dark:hover:text-[#F3F6F8]"
                )}
              >
                <NavPillPending isActive={isActive} />
                {isActive && (
                  <motion.span
                    layoutId="navPillActive"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-[#059669]/25 bg-[#ECFDF5] dark:border-[#2EE686]/30 dark:bg-[#0D211B]"
                  />
                )}
                <span
                  aria-hidden="true"
                  className={cn(
                    "relative z-10 font-mono text-[10px] tracking-wider transition-colors",
                    isActive
                      ? "text-[#059669] dark:text-[#2EE686]"
                      : "text-[#6B8178] dark:text-[#647181]"
                  )}
                >
                  {link.index}
                </span>
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="hidden shrink-0 items-center gap-2.5 md:flex">
          <AvailabilityStatusPill statusText={statusText} />

          <Link
            href="/contact"
            className="relative inline-flex h-9 items-center gap-1.5 rounded-full border border-[#C6D6CE] bg-white px-4 text-xs font-semibold text-[#0B1411] shadow-xs transition-colors hover:border-[#059669] hover:text-[#059669] dark:border-white/15 dark:bg-[#101820] dark:text-[#F3F6F8] dark:shadow-none dark:hover:border-[#2EE686]/55 dark:hover:text-[#2EE686]"
          >
            <NavConnectPending />
            <span>Let&apos;s Connect</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <ThemeToggle className="rounded-full border-[#C6D6CE] bg-white dark:border-white/15 dark:bg-[#101820] dark:text-[#98A4B3] dark:shadow-none dark:hover:border-[#2EE686]/50 dark:hover:bg-[#16212C] dark:hover:text-[#F3F6F8]" />
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle className="rounded-full border-[#C6D6CE] bg-white dark:border-white/15 dark:bg-[#101820] dark:text-[#98A4B3] dark:shadow-none dark:hover:border-[#2EE686]/50 dark:hover:bg-[#16212C] dark:hover:text-[#F3F6F8]" />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C6D6CE] bg-white text-[#0B1411] shadow-xs transition-colors hover:border-[#059669] dark:border-white/15 dark:bg-[#101820] dark:text-[#F3F6F8] dark:shadow-none dark:hover:border-[#2EE686]/50"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-[#D7E3DD] bg-[#F4F9F6]/98 px-4 py-4 text-[#0B1411] dark:border-white/10 dark:bg-[#070B0F]/98 dark:text-[#F3F6F8] md:hidden"
          >
            <div className="flex flex-col gap-1.5">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                  pathname === "/"
                    ? "border border-[#059669]/25 bg-[#ECFDF5] text-[#047857] dark:border-[#2EE686]/30 dark:bg-[#0D211B] dark:text-[#2EE686]"
                    : "text-[#3F524B] hover:bg-white hover:text-[#0B1411] dark:text-[#98A4B3] dark:hover:bg-[#101820] dark:hover:text-[#F3F6F8]"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "font-mono text-[10px]",
                    pathname === "/"
                      ? "text-[#059669] dark:text-[#2EE686]"
                      : "text-[#6B8178] dark:text-[#647181]"
                  )}
                >
                  00.
                </span>
                <span>Home</span>
                <NavMobilePending />
              </Link>

              {NAV_LINKS.map((link) => {
                const isActive = pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "border border-[#059669]/25 bg-[#ECFDF5] text-[#047857] dark:border-[#2EE686]/30 dark:bg-[#0D211B] dark:text-[#2EE686]"
                        : "text-[#3F524B] hover:bg-white hover:text-[#0B1411] dark:text-[#98A4B3] dark:hover:bg-[#101820] dark:hover:text-[#F3F6F8]"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "font-mono text-[10px]",
                        isActive
                          ? "text-[#059669] dark:text-[#2EE686]"
                          : "text-[#6B8178] dark:text-[#647181]"
                      )}
                    >
                      {link.index}
                    </span>
                    <span>{link.label}</span>
                    <NavMobilePending />
                  </Link>
                );
              })}

              <div className="mt-2 grid gap-2 border-t border-[#D7E3DD] pt-3 dark:border-white/10">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-between rounded-xl bg-[#059669] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#047857] dark:bg-[#2EE686] dark:text-[#070B0F] dark:hover:bg-[#26D67B]"
                >
                  <span>Let&apos;s Connect</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                {resumeUrl && (
                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between rounded-xl border border-[#C6D6CE] bg-white px-4 py-2.5 text-sm font-medium text-[#0B1411] dark:border-white/15 dark:bg-[#101820] dark:text-[#F3F6F8]"
                  >
                    <span>View Resume</span>
                    <ArrowUpRight className="h-4 w-4 text-[#059669] dark:text-[#2EE686]" />
                  </a>
                )}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
