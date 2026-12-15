"use client";

import { useEffect } from "react";

export function SectionArt() {
  useEffect(() => {
    let active = true;
    let dispose: (() => void) | undefined;
    const canvases = Array.from(document.querySelectorAll<HTMLCanvasElement>("canvas[data-section-art]"));
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        import("./section-models")
          .then(({ mountModels }) => {
            if (active) dispose = mountModels(canvases);
          })
          .catch(() => {
            // Keep the heading rule intact when WebGL is unavailable.
          });
      },
      { rootMargin: "300px" },
    );
    canvases.forEach((canvas) => observer.observe(canvas.parentElement!));
    return () => {
      active = false;
      observer.disconnect();
      dispose?.();
    };
  }, []);
  return null;
}
