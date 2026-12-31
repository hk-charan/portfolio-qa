"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { ProjectImage } from "@/types/database";
import { cn } from "@/lib/utils/cn";

function MediaScanLoader({
  compact = false,
  darkOnly = false,
}: {
  compact?: boolean;
  darkOnly?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center overflow-hidden",
        darkOnly
          ? "bg-[#070D12]/92 text-[#2EE686]"
          : "bg-[#EAF3EE]/92 text-[#047857] dark:bg-[#070D12]/92 dark:text-[#2EE686]"
      )}
    >
      {/* Full-Height Sweeping Laser Scan Line */}
      <motion.div
        initial={{ top: "-12%" }}
        animate={{ top: "100%" }}
        transition={{
          duration: 1.6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute inset-x-0 h-16"
      >
        <div
          className={cn(
            "h-[2px] w-full",
            darkOnly
              ? "bg-[#2EE686] shadow-[0_0_16px_rgba(46,230,134,0.75)]"
              : "bg-[#059669] shadow-[0_0_14px_rgba(5,150,105,0.6)] dark:bg-[#2EE686] dark:shadow-[0_0_16px_rgba(46,230,134,0.75)]"
          )}
        />
        <div
          className={cn(
            "h-14 w-full",
            darkOnly
              ? "bg-gradient-to-b from-[#2EE686]/20 to-transparent"
              : "bg-gradient-to-b from-[#059669]/18 to-transparent dark:from-[#2EE686]/20"
          )}
        />
      </motion.div>

      {/* Corner Reticle Brackets */}
      {!compact && (
        <>
          <span
            className={cn(
              "absolute left-3.5 top-3.5 h-3.5 w-3.5 border-l-2 border-t-2",
              darkOnly
                ? "border-[#2EE686]/50"
                : "border-[#059669]/45 dark:border-[#2EE686]/50"
            )}
          />
          <span
            className={cn(
              "absolute right-3.5 top-3.5 h-3.5 w-3.5 border-r-2 border-t-2",
              darkOnly
                ? "border-[#2EE686]/50"
                : "border-[#059669]/45 dark:border-[#2EE686]/50"
            )}
          />
          <span
            className={cn(
              "absolute bottom-3.5 left-3.5 h-3.5 w-3.5 border-b-2 border-l-2",
              darkOnly
                ? "border-[#2EE686]/50"
                : "border-[#059669]/45 dark:border-[#2EE686]/50"
            )}
          />
          <span
            className={cn(
              "absolute bottom-3.5 right-3.5 h-3.5 w-3.5 border-b-2 border-r-2",
              darkOnly
                ? "border-[#2EE686]/50"
                : "border-[#059669]/45 dark:border-[#2EE686]/50"
            )}
          />
        </>
      )}

      {/* Status Pill */}
      <div
        className={cn(
          "relative flex items-center gap-2 rounded-full border font-mono uppercase tracking-[0.14em] backdrop-blur-sm",
          compact ? "px-2.5 py-1 text-[9px]" : "px-3.5 py-1.5 text-[11px]",
          darkOnly
            ? "border-[#2EE686]/35 bg-[#0C1319]/90 text-[#2EE686]"
            : "border-[#059669]/30 bg-white/85 text-[#047857] dark:border-[#2EE686]/35 dark:bg-[#0C1319]/90 dark:text-[#2EE686]"
        )}
      >
        <span className="relative flex h-2 w-2">
          <span
            className={cn(
              "absolute inline-flex h-full w-full animate-ping rounded-full opacity-75",
              darkOnly ? "bg-[#2EE686]" : "bg-[#059669] dark:bg-[#2EE686]"
            )}
          />
          <span
            className={cn(
              "relative inline-flex h-2 w-2 rounded-full",
              darkOnly ? "bg-[#2EE686]" : "bg-[#059669] dark:bg-[#2EE686]"
            )}
          />
        </span>
        <span>{compact ? "Loading" : "Loading..."}</span>
      </div>
    </div>
  );
}

export function ProjectGallery({
  images,
  title,
  slug,
}: {
  images: ProjectImage[];
  title: string;
  slug?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [loadedMap, setLoadedMap] = useState<Record<string, boolean>>({});
  const [thumbLoadedMap, setThumbLoadedMap] = useState<Record<string, boolean>>(
    {}
  );
  const [lightboxLoadedMap, setLightboxLoadedMap] = useState<
    Record<string, boolean>
  >({});
  const stripRef = useRef<HTMLDivElement | null>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const prev = () =>
    setActiveIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setActiveIndex((i) => (i + 1) % images.length);

  // Scroll only the filmstrip container horizontally — never scroll the page window
  useEffect(() => {
    const strip = stripRef.current;
    const activeThumb = thumbRefs.current[activeIndex];
    if (!strip || !activeThumb) return;

    const targetLeft =
      activeThumb.offsetLeft -
      strip.clientWidth / 2 +
      activeThumb.clientWidth / 2;

    strip.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, [activeIndex]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (images.length > 1 && e.key === "ArrowLeft") {
        setActiveIndex((i) => (i - 1 + images.length) % images.length);
      }
      if (images.length > 1 && e.key === "ArrowRight") {
        setActiveIndex((i) => (i + 1) % images.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, images.length]);

  if (!images || images.length === 0) return null;

  const active = images[activeIndex] ?? images[0];
  const label = `/${slug || title}`;
  const isMainLoaded = Boolean(loadedMap[active.image_url]);
  const isLightboxLoaded = Boolean(lightboxLoadedMap[active.image_url]);
  const hasMultiple = images.length > 1;

  const markLoaded = (url: string) =>
    setLoadedMap((m) => (m[url] ? m : { ...m, [url]: true }));
  const markThumbLoaded = (url: string) =>
    setThumbLoadedMap((m) => (m[url] ? m : { ...m, [url]: true }));
  const markLightboxLoaded = (url: string) =>
    setLightboxLoadedMap((m) => (m[url] ? m : { ...m, [url]: true }));

  return (
    <div className="min-w-0 space-y-3">
      {/* Clean Bordered Main Image */}
      <div className="group relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#CFE0D8] bg-[#EBF3EF] shadow-card transition-colors dark:border-white/12 dark:bg-[#081016] dark:shadow-xl">
        {!isMainLoaded && <MediaScanLoader />}

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="Enlarge project screenshot"
          className="relative block h-full w-full cursor-zoom-in"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id || activeIndex}
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="relative h-full w-full"
            >
              <Image
                src={active.image_url}
                alt={active.alt_text || active.caption || title}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 840px"
                onLoad={() => markLoaded(active.image_url)}
                onError={() => markLoaded(active.image_url)}
                className={cn(
                  "object-cover transition-opacity duration-300",
                  isMainLoaded ? "opacity-100" : "opacity-0"
                )}
              />
            </motion.div>
          </AnimatePresence>
        </button>

        {/* Subtle Floating Expand Button */}
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="Expand screenshot"
          className="absolute right-3 top-3 z-20 inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-[#C6D6CE]/90 bg-white/90 px-2.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#0B1411] shadow-sm backdrop-blur-sm transition-colors hover:border-[#059669] hover:text-[#059669] dark:border-white/15 dark:bg-[#0C1319]/85 dark:text-[#D1DAE4] dark:hover:border-[#2EE686]/50 dark:hover:text-[#2EE686]"
        >
          <Maximize2 className="h-3 w-3" />
          <span className="hidden sm:inline">Expand</span>
        </button>
      </div>

      {/* Caption & Counter Outside the Image Container */}
      {(active.caption || hasMultiple) && (
        <div className="flex items-start justify-between gap-4 px-1">
          <p className="min-w-0 flex-1 break-words font-mono text-[11px] leading-relaxed text-[#4A5E56] dark:text-[#8A96A8]">
            {active.caption || ""}
          </p>
          {hasMultiple && (
            <span className="shrink-0 pt-0.5 font-mono text-[11px] font-medium text-[#4A5E56] dark:text-[#8A96A8]">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(images.length).padStart(2, "0")}
            </span>
          )}
        </div>
      )}

      {/* Clean Horizontal Thumbnail Filmstrip (No Outer Card Box, No Visible Scrollbar) */}
      {hasMultiple && (
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous screenshot"
            className="hidden h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#CFE0D8] bg-white/90 text-[#3F524B] transition-colors hover:border-[#059669] hover:text-[#059669] dark:border-white/12 dark:bg-[#101820] dark:text-[#98A4B3] dark:hover:border-[#2EE686]/55 dark:hover:text-[#2EE686] sm:flex"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div
            ref={stripRef}
            className="scrollbar-none flex min-w-0 flex-1 snap-x snap-mandatory items-center gap-2.5 overflow-x-auto px-1 py-1.5"
          >
            {images.map((img, idx) => {
              const isActive = idx === activeIndex;
              const isThumbLoaded = Boolean(thumbLoadedMap[img.image_url]);

              return (
                <motion.button
                  key={img.id}
                  ref={(el) => {
                    thumbRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  animate={{
                    scale: isActive ? 1.04 : 0.96,
                  }}
                  whileHover={{ scale: isActive ? 1.04 : 1 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{
                    type: "spring",
                    stiffness: 340,
                    damping: 28,
                  }}
                  aria-label={`View screenshot ${idx + 1}`}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "group/thumb relative aspect-[16/10] w-24 shrink-0 snap-center cursor-pointer overflow-hidden rounded-xl border bg-[#EBF3EF] transition-shadow duration-300 dark:bg-[#0A1118] sm:w-28",
                    isActive
                      ? "border-2 border-[#059669] opacity-100 shadow-md ring-2 ring-[#059669]/25 dark:border-[#2EE686] dark:ring-[#2EE686]/25"
                      : "border-[#CFE0D8] opacity-60 hover:border-[#059669]/50 hover:opacity-95 dark:border-white/12 dark:hover:border-[#2EE686]/45"
                  )}
                >
                  {!isThumbLoaded && <MediaScanLoader compact />}

                  <Image
                    src={img.image_url}
                    alt={img.alt_text || `${title} thumbnail ${idx + 1}`}
                    fill
                    sizes="120px"
                    onLoad={() => markThumbLoaded(img.image_url)}
                    onError={() => markThumbLoaded(img.image_url)}
                    className={cn(
                      "object-cover transition-all duration-300 group-hover/thumb:scale-[1.03]",
                      isThumbLoaded ? "opacity-100" : "opacity-0"
                    )}
                  />

                  <span
                    className={cn(
                      "absolute bottom-1 left-1 z-20 rounded px-1 py-0.5 font-mono text-[9px] font-semibold backdrop-blur-sm transition-colors",
                      isActive
                        ? "bg-[#059669] text-white dark:bg-[#2EE686] dark:text-[#070B0F]"
                        : "bg-black/55 text-white/90"
                    )}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next screenshot"
            className="hidden h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#CFE0D8] bg-white/90 text-[#3F524B] transition-colors hover:border-[#059669] hover:text-[#059669] dark:border-white/12 dark:bg-[#101820] dark:text-[#98A4B3] dark:hover:border-[#2EE686]/55 dark:hover:text-[#2EE686] sm:flex"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Screenshot preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/88 p-4 backdrop-blur-md sm:p-6"
            onClick={() => setLightboxOpen(false)}
          >
            {/* Top Bar */}
            <div
              className="mb-3 flex w-full max-w-6xl items-center justify-between gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="truncate font-mono text-xs text-white/80">
                  {label}
                </span>
                {hasMultiple && (
                  <span className="shrink-0 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-[#2EE686]">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(images.length).padStart(2, "0")}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close preview"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white transition-colors hover:border-[#2EE686]/50 hover:bg-white/15 hover:text-[#2EE686]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative flex w-full max-w-6xl flex-1 items-center justify-center">
              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      prev();
                    }}
                    aria-label="Previous screenshot"
                    className="absolute left-2 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-black/70 text-white transition-colors hover:border-[#2EE686]/55 hover:text-[#2EE686] sm:left-4"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      next();
                    }}
                    aria-label="Next screenshot"
                    className="absolute right-2 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-black/70 text-white transition-colors hover:border-[#2EE686]/55 hover:text-[#2EE686] sm:right-4"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}

              <div
                className="relative aspect-[16/10] max-h-[78vh] w-full overflow-hidden rounded-2xl border border-white/12 bg-black/50 shadow-pop"
                onClick={(e) => e.stopPropagation()}
              >
                {!isLightboxLoaded && <MediaScanLoader darkOnly />}

                <Image
                  src={active.image_url}
                  alt={active.alt_text || active.caption || title}
                  fill
                  sizes="100vw"
                  onLoad={() => markLightboxLoaded(active.image_url)}
                  onError={() => markLightboxLoaded(active.image_url)}
                  className={cn(
                    "object-contain transition-opacity duration-300",
                    isLightboxLoaded ? "opacity-100" : "opacity-0"
                  )}
                />
              </div>
            </div>

            {/* Footer Caption */}
            {active.caption && (
              <p
                className="mt-3 max-w-3xl text-center font-mono text-xs text-white/75"
                onClick={(e) => e.stopPropagation()}
              >
                {active.caption}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
