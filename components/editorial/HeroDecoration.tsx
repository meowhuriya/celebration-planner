"use client";

import {
  useEffect,
  useRef,
  useState,
  useMemo,
  forwardRef,
  useImperativeHandle,
  type ReactNode,
} from "react";
import type { EventPalette } from "@/lib/schemas";
import {
  getHeroDecoration,
  getGarlandFlowerPoints,
  type HeroDecorationConfig,
} from "@/lib/hero-decoration";
import { useHeroParticleBurst } from "@/lib/hooks/useHeroParticleBurst";
import { HeroDecorationStaticLayers } from "./HeroDecorationStaticLayers";
import { HeroAmbientDrift } from "./HeroAmbientDrift";

export interface HeroDecorationRef {
  triggerBurst: () => void;
}

export interface HeroDecorationProps {
  eventType?: string;
  cultureOrTradition?: string;
  vibeOrTheme?: string;
  palette?: EventPalette | null;
  hoveredType?: string | null;
  className?: string;
  children?: ReactNode;
}

export const HeroDecoration = forwardRef<
  HeroDecorationRef,
  HeroDecorationProps
>(function HeroDecoration(
  {
    eventType = "wedding",
    cultureOrTradition,
    vibeOrTheme,
    palette,
    hoveredType,
    className = "",
    children,
  },
  ref
) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  // Active event type is overridden smoothly when user hovers an option in EventTypeSelector
  const effectiveType = hoveredType || eventType;

  const decoration: HeroDecorationConfig = useMemo(() => {
    return getHeroDecoration(
      effectiveType,
      cultureOrTradition,
      vibeOrTheme,
      palette
    );
  }, [effectiveType, cultureOrTradition, vibeOrTheme, palette]);

  // Check prefers-reduced-motion
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  // Pause animation when tab is hidden or hero is off-screen
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    if (typeof IntersectionObserver === "undefined") {
      return () => {
        document.removeEventListener(
          "visibilitychange",
          handleVisibilityChange
        );
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(
          entry.isIntersecting && document.visibilityState === "visible"
        );
      },
      { threshold: 0.05 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      observer.disconnect();
    };
  }, []);

  // Flower points for the wedding garland
  const garlandFlowers = useMemo(() => getGarlandFlowerPoints(14), []);
  const compactFlowers = useMemo(() => getGarlandFlowerPoints(8), []);

  const { triggerBurst } = useHeroParticleBurst(
    containerRef,
    decoration,
    prefersReducedMotion
  );

  useImperativeHandle(
    ref,
    () => ({
      triggerBurst,
    }),
    [triggerBurst]
  );

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${className}`}
      style={{
        // Pause CSS animations if hero is offscreen or tab hidden
        ["--play-state" as `--${string}`]: isVisible ? "running" : "paused",
      }}
    >
      {/* ── STATIC DECORATION LAYER (Inline SVG, aria-hidden, pointer-events none) ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden transition-opacity duration-300 ease-out"
      >
        <HeroDecorationStaticLayers
          decoration={decoration}
          garlandFlowers={garlandFlowers}
          compactFlowers={compactFlowers}
        />

        <HeroAmbientDrift
          decoration={decoration}
          prefersReducedMotion={prefersReducedMotion}
          isVisible={isVisible}
        />
      </div>

      {/* Optional Children content */}
      {children && <div className="relative z-10 w-full">{children}</div>}
    </div>
  );
});

HeroDecoration.displayName = "HeroDecoration";

export default HeroDecoration;

export { FestiveHeroScene } from "./FestiveHeroScene";
export { CelebrateBurstButton } from "./CelebrateBurstButton";
