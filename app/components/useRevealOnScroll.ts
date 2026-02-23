"use client";

import { useEffect, useRef } from "react";

export function useRevealOnScroll(direction: "up" | "left" | "right" | "down" = "up") {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    el.classList.add(`reveal-${direction}`);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("active");
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [direction]);

  return ref;
}