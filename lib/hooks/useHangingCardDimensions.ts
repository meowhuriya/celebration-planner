"use client";

import { useState, useEffect, type RefObject } from "react";

export function useHangingCardDimensions(containerRef: RefObject<HTMLDivElement | null>) {
  const [containerWidth, setContainerWidth] = useState(340);
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const updateSize = () => {
      if (!containerRef.current) return;
      const width = containerRef.current.clientWidth || 340;
      const mobile = width < 500 || window.innerWidth < 768;
      setContainerWidth(width);
      setIsMobile(mobile);
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [containerRef]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return {
    containerWidth,
    isMobile,
    prefersReducedMotion,
  };
}
