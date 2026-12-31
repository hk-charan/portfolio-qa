"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { PortraitScannerBackdrop } from "@/components/public/portrait-scanner-backdrop";
import { cn } from "@/lib/utils/cn";

export function PortraitScannerImage({
  src,
  alt,
  sizes,
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
}) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    "loading"
  );

  // Reset and detect cached images immediately when src changes
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      const id = requestAnimationFrame(() => setStatus("loaded"));
      return () => cancelAnimationFrame(id);
    }
    const id = requestAnimationFrame(() => setStatus("loading"));
    return () => cancelAnimationFrame(id);
  }, [src]);

  const isLoaded = status === "loaded";
  const isError = status === "error";

  return (
    <div className="relative h-full w-full overflow-hidden">
      <PortraitScannerBackdrop
        scanning={!isError}
        className={cn(
          "z-[1] transition-opacity duration-500 ease-out",
          isLoaded ? "opacity-0" : "opacity-100"
        )}
      />

      <Image
        ref={imgRef}
        src={src}
        alt={alt}
        fill
        loading="eager"
        fetchPriority="high"
        sizes={sizes}
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
        className={cn(
          "relative z-[2] object-cover object-top transition-all duration-500 ease-out",
          isLoaded ? "scale-100 opacity-100" : "scale-[1.015] opacity-0",
          className
        )}
      />
    </div>
  );
}
