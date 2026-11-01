"use client";

import type { HeroDecorationConfig } from "@/lib/hero-decoration";

interface HeroAmbientDriftProps {
  decoration: HeroDecorationConfig;
  prefersReducedMotion: boolean;
  isVisible: boolean;
}

const LEFT_PARTICLES = [
  { id: 1, left: "2%", delay: "-2s", duration: "11s", size: 9 },
  { id: 2, left: "5%", delay: "-7s", duration: "13s", size: 7 },
  { id: 3, left: "8%", delay: "-4s", duration: "10s", size: 8 },
  { id: 4, left: "10%", delay: "-9s", duration: "12s", size: 6 },
];

const RIGHT_PARTICLES = [
  { id: 5, right: "2%", delay: "-3s", duration: "12s", size: 8 },
  { id: 6, right: "4%", delay: "-8s", duration: "14s", size: 7 },
  { id: 7, right: "7%", delay: "-5s", duration: "11s", size: 9 },
  { id: 8, right: "9%", delay: "-11s", duration: "13s", size: 6 },
];

export function HeroAmbientDrift({
  decoration,
  prefersReducedMotion,
  isVisible,
}: HeroAmbientDriftProps) {
  if (prefersReducedMotion) return null;

  return (
    <div
      className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block"
      style={{
        animationPlayState: isVisible ? "running" : "paused",
      }}
    >
      {/* Particles along the far-left margin */}
      {LEFT_PARTICLES.map((p, idx) => (
        <div
          key={`left-${p.id}`}
          className="drift-petal absolute top-0"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            animationPlayState: "var(--play-state, running)",
          }}
        >
          {decoration.particleStyle === "petals" ? (
            <svg
              width={p.size}
              height={p.size * 1.4}
              viewBox="0 0 10 14"
              fill="none"
            >
              <path
                d="M5 0 C1 4 0 9 5 14 C10 9 9 4 5 0 Z"
                fill={decoration.paletteColors[idx % 4]}
                fillOpacity="0.75"
              />
            </svg>
          ) : (
            <div
              className="rounded-2xs rotate-45"
              style={{
                width: p.size,
                height: p.size,
                backgroundColor: decoration.paletteColors[idx % 4],
                opacity: 0.7,
              }}
            />
          )}
        </div>
      ))}

      {/* Particles along the far-right margin */}
      {RIGHT_PARTICLES.map((p, idx) => (
        <div
          key={`right-${p.id}`}
          className="drift-petal absolute top-0"
          style={{
            right: p.right,
            animationDelay: p.delay,
            animationDuration: p.duration,
            animationPlayState: "var(--play-state, running)",
          }}
        >
          {decoration.particleStyle === "petals" ? (
            <svg
              width={p.size}
              height={p.size * 1.4}
              viewBox="0 0 10 14"
              fill="none"
            >
              <path
                d="M5 0 C1 4 0 9 5 14 C10 9 9 4 5 0 Z"
                fill={decoration.paletteColors[(idx + 2) % 4]}
                fillOpacity="0.75"
              />
            </svg>
          ) : (
            <div
              className="rotate-12 rounded-full"
              style={{
                width: p.size,
                height: p.size,
                backgroundColor: decoration.paletteColors[(idx + 2) % 4],
                opacity: 0.7,
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
