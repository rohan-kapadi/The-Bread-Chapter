"use client";

import { useEffect, useRef } from "react";
import { trackEvent } from "@/lib/analytics";

export default function AnalyticsTracker() {
  const trackedDepths = useRef<Record<number, boolean>>({
    25: false,
    50: false,
    75: false,
    100: false,
  });

  useEffect(() => {
    const handleScroll = () => {
      if (typeof window === "undefined") return;

      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (scrollHeight <= 0) return;

      const percent = Math.min(Math.round((scrollTop / scrollHeight) * 100), 100);

      // Track milestones: 25%, 50%, 75%, 100%
      [25, 50, 75, 100].forEach((milestone) => {
        if (percent >= milestone && !trackedDepths.current[milestone]) {
          trackedDepths.current[milestone] = true;
          trackEvent("menu_scroll_depth", { depthPercent: milestone });
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return null; // Side-effect only component
}
