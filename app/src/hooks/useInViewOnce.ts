import { useEffect, useRef, useState } from "react";

/**
 * True once the element has been at least `threshold` visible, and stays true.
 * Used to start the example demos when a visitor can actually see them, not on page load.
 * Without IntersectionObserver (or with reduced motion handled by the caller) it is true at once.
 */
export const useInViewOnce = <T extends Element>(threshold = 0.6) => {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (!("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen, threshold]);

  return [ref, seen] as const;
};

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
