"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils/cn";

export function ShimmerImage({
  src,
  alt,
  sizes,
  loading,
  fetchPriority,
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
  className?: string;
}) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      const id = requestAnimationFrame(() => setLoaded(true));
      return () => cancelAnimationFrame(id);
    }
    const id = requestAnimationFrame(() => setLoaded(false));
    return () => cancelAnimationFrame(id);
  }, [src]);

  return (
    <div className="relative h-full w-full overflow-hidden">
      {!loaded && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-[#E6EFEA] dark:bg-[#0A1118]"
        >
          <div className="absolute inset-x-0 top-0 h-[2px] overflow-hidden bg-[#059669]/15 dark:bg-[#2EE686]/15">
            <div className="animate-scan-sweep h-full w-2/5 rounded-full bg-gradient-to-r from-transparent via-[#059669] to-transparent dark:via-[#2EE686]" />
          </div>
          <div className="h-full w-full animate-pulse bg-gradient-to-br from-[#059669]/[0.04] via-transparent to-[#059669]/[0.06] dark:from-[#2EE686]/[0.04] dark:to-[#2EE686]/[0.06]" />
        </div>
      )}

      <Image
        ref={imgRef}
        src={src}
        alt={alt}
        fill
        loading={loading}
        fetchPriority={fetchPriority}
        sizes={sizes}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={cn(
          "object-cover transition-opacity duration-300",
          loaded ? "opacity-100" : "opacity-0",
          className
        )}
      />
    </div>
  );
}
