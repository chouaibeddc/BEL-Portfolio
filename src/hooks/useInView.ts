// src/hooks/useInView.ts
import { useEffect, useRef, useState } from "react";

/**
 * Reports whether an element has scrolled into the viewport.
 * Fires once and disconnects — this is for one-shot entrance reveals,
 * not for content that should re-hide when scrolled past.
 */
export function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      // Fallback for environments without IntersectionObserver.
      // Defer the state update to the next tick to avoid cascading render warnings.
      const timeoutId = setTimeout(() => setInView(true), 0);
      return () => clearTimeout(timeoutId);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}
