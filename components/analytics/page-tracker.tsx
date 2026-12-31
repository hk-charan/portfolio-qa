"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

function getOrCreateSessionToken(): string {
  const key = "hkfolio_session_token";
  try {
    let token = sessionStorage.getItem(key);
    if (!token) {
      token =
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
      sessionStorage.setItem(key, token);
    }
    return token;
  } catch {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
  }
}

export function PageTracker() {
  const pathname = usePathname();
  const lastTrackedRef = useRef<string>("");

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;
    if (lastTrackedRef.current === pathname) return;
    lastTrackedRef.current = pathname;

    let entityType: "page" | "project" | "blog" = "page";
    let entitySlug: string | null = null;

    if (pathname.startsWith("/projects/") && pathname.split("/").length >= 3) {
      entityType = "project";
      entitySlug = pathname.split("/")[2] || null;
    } else if (pathname.startsWith("/blog/") && pathname.split("/").length >= 3) {
      entityType = "blog";
      entitySlug = pathname.split("/")[2] || null;
    }

    const sessionToken = getOrCreateSessionToken();
    const referrer =
      typeof document !== "undefined" && document.referrer
        ? document.referrer.slice(0, 400)
        : null;

    fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        path: pathname,
        entity_type: entityType,
        entity_slug: entitySlug,
        referrer,
        session_token: sessionToken,
      }),
      keepalive: true,
    }).catch(() => {
      // Analytics must never interrupt user experience
    });
  }, [pathname]);

  return null;
}
