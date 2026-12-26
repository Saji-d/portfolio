"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Pauses every CSS animation inside a section or the footer while that block
 * is scrolled out of view (the `[data-offscreen]` rule in globals.css does the
 * pausing). Infinite loops such as the marquee, the LIVE chips and the project
 * cover scans otherwise keep the style and paint pipeline busy for parts of the
 * page nobody is looking at.
 */
export default function AnimationGate() {
  const pathname = usePathname();

  useEffect(() => {
    const blocks = document.querySelectorAll<HTMLElement>("main section, footer");
    if (blocks.length === 0 || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) e.target.removeAttribute("data-offscreen");
          else e.target.setAttribute("data-offscreen", "");
        }
      },
      { rootMargin: "120px 0px" }
    );
    blocks.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      blocks.forEach((el) => el.removeAttribute("data-offscreen"));
    };
  }, [pathname]);

  return null;
}
