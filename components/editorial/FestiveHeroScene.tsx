"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import {
  generateHeroScene,
  type HeroSceneData,
} from "@/lib/hero-decoration";
import type { HeroDecorationProps } from "./HeroDecoration";

/**
 * Rich Procedural Festive Scene rendered below the 3 feature cards in the hero.
 * Features 3-ring ruffled marigolds, spiral roses, 5-petal jasmines, swaying toran garlands,
 * terracotta diyas, and cursor parallax.
 */
export function FestiveHeroScene({
  eventType = "wedding",
  cultureOrTradition,
  vibeOrTheme,
  palette,
  hoveredType,
  className = "",
}: HeroDecorationProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(true);

  const containerRef = useRef<HTMLDivElement>(null);

  const effectiveType = hoveredType || eventType;

  const scene: HeroSceneData = useMemo(() => {
    return generateHeroScene(
      effectiveType,
      cultureOrTradition,
      vibeOrTheme,
      palette
    );
  }, [effectiveType, cultureOrTradition, vibeOrTheme, palette]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);

    const handler = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleMouseMove = (e: MouseEvent) => {
      if (prefersReducedMotion) return;
      const nx =
        (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2 || 1);
      const ny =
        (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2 || 1);
      setParallax({
        x: Math.max(-8, Math.min(8, Math.round(nx * 8))),
        y: Math.max(-6, Math.min(6, Math.round(ny * 6))),
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [prefersReducedMotion]);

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

  const isWedding = scene.type === "wedding";
  const isDiwaliOrCommunity =
    scene.type === "diwali" || scene.type === "community";
  const isBirthday = scene.type === "birthday";

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none relative h-full min-h-[360px] w-full select-none overflow-hidden transition-opacity duration-300 ease-out ${className}`}
      style={{
        ["--play-state" as `--${string}`]: isVisible ? "running" : "paused",
      }}
    >
      <div
        className="h-full w-full transition-transform duration-200 ease-out"
        style={{
          transform: prefersReducedMotion
            ? "none"
            : `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
        }}
      >
        <svg
          viewBox="0 0 640 360"
          fill="none"
          className="h-full w-full overflow-visible"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* 1. WEDDING PROCEDURAL FLORAL COMPOSITION */}
          {isWedding && (
            <g className="transition-opacity duration-300">
              {/* Very Faint Background Mandala (7% opacity) */}
              <g
                transform="translate(180, 180)"
                opacity="0.07"
                stroke="#C9A24B"
                strokeWidth="0.8"
              >
                <circle cx="0" cy="0" r="140" strokeDasharray="3 3" />
                <circle cx="0" cy="0" r="115" />
                <circle cx="0" cy="0" r="85" strokeDasharray="4 2" />
                <circle cx="0" cy="0" r="55" />
                <circle cx="0" cy="0" r="25" fill="#C9A24B" fillOpacity="0.2" />
                {[0, 45, 90, 135, 180, 225, 270, 315].map((ang) => (
                  <path
                    key={ang}
                    d="M 0,0 C -12,-35 -12,-55 0,-70 C 12,-55 12,-35 0,0"
                    transform={`rotate(${ang})`}
                  />
                ))}
              </g>

              {/* Top Toran Hanging Garland with gentle 1.5deg sway */}
              <g className="animate-garland-sway">
                {/* Thin gold hanging line */}
                <path
                  d="M 20,20 Q 320,80 620,20"
                  stroke="#C9A24B"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                  strokeOpacity="0.7"
                />

                {/* Alternating marigold and jasmine flowers along toran curve */}
                {scene.toranPoints.map((pt) => (
                  <g key={pt.id} transform={`translate(${pt.x}, ${pt.y})`}>
                    {/* Leaf pair */}
                    <path
                      d="M -4,0 C -7,-6 -2,-8 0,-2 C 2,-8 7,-6 4,0"
                      fill="#2E5D4B"
                      fillOpacity="0.5"
                    />
                    {pt.isMarigold ? (
                      /* Toran Marigold */
                      <g>
                        <circle
                          r="9"
                          fill="#E07A1F"
                          stroke="#C9A24B"
                          strokeWidth="0.6"
                        />
                        <circle r="6" fill="#F59E0B" />
                        <circle r="3" fill="#FFD54F" />
                        <circle r="1" fill="#78350F" />
                      </g>
                    ) : (
                      /* Toran Jasmine */
                      <g>
                        {[0, 72, 144, 216, 288].map((rot) => (
                          <ellipse
                            key={rot}
                            cx="0"
                            cy="-4"
                            rx="2"
                            ry="3.8"
                            fill="#FFFDF8"
                            stroke="#E8DCC8"
                            strokeWidth="0.5"
                            transform={`rotate(${rot})`}
                          />
                        ))}
                        <circle r="1.8" fill="#C9A24B" />
                      </g>
                    )}
                  </g>
                ))}
              </g>

              {/* Dense Bouquet Cluster Rising from Bottom-Left */}
              <g>
                {/* Layer A: Background Leaves */}
                {scene.leaves.map((l, i) => (
                  <g key={`leaf-${i}`} transform={l.transform}>
                    <path
                      d={l.path}
                      fill={l.fill}
                      stroke={l.stroke}
                      strokeWidth="0.7"
                      fillOpacity="0.85"
                    />
                    <path
                      d={l.vein}
                      stroke="#1C3D31"
                      strokeWidth="0.5"
                      strokeOpacity="0.7"
                    />
                  </g>
                ))}

                {/* Layer B: Paisleys */}
                {scene.paisleys.map((p, i) => (
                  <g key={`paisley-${i}`} transform={p.transform}>
                    <path
                      d={p.path}
                      fill={p.fill}
                      stroke={p.stroke}
                      strokeWidth="0.8"
                      fillOpacity="0.85"
                    />
                    <path
                      d={p.innerPath}
                      fill="none"
                      stroke="#FFFDF8"
                      strokeWidth="0.6"
                      strokeDasharray="2 2"
                      strokeOpacity="0.8"
                    />
                  </g>
                ))}

                {/* Layer C: Procedural Roses */}
                {scene.roses.map((r, i) => (
                  <g key={`rose-${i}`}>
                    {r.petals.map((petal, pIdx) => (
                      <path
                        key={pIdx}
                        d={petal.path}
                        fill={petal.fill}
                        stroke={petal.stroke}
                        strokeWidth="0.6"
                      />
                    ))}
                    <circle
                      cx={r.center.cx}
                      cy={r.center.cy}
                      r={r.center.r}
                      fill={r.center.fill}
                    />
                  </g>
                ))}

                {/* Layer D: Procedural Marigolds (3 rings of ruffled petals) */}
                {scene.marigolds.map((m, i) => (
                  <g key={`marigold-${i}`}>
                    {m.rings.map((ring) =>
                      ring.petals.map((petal, pIdx) => (
                        <path
                          key={`${ring.ringIndex}-${pIdx}`}
                          d={petal.path}
                          transform={petal.transform}
                          fill={petal.fill}
                          stroke={petal.stroke}
                          strokeWidth="0.5"
                        />
                      ))
                    )}
                    <circle
                      cx={m.center.cx}
                      cy={m.center.cy}
                      r={m.center.r}
                      fill={m.center.fill}
                    />
                    <circle
                      cx={m.center.cx}
                      cy={m.center.cy}
                      r={m.center.stamenR}
                      fill={m.center.stamenFill}
                    />
                  </g>
                ))}

                {/* Layer E: Procedural Jasmines (5 white petals with gold center) */}
                {scene.jasmines.map((j, i) => (
                  <g key={`jasmine-${i}`}>
                    {j.petals.map((petal, pIdx) => (
                      <ellipse
                        key={pIdx}
                        cx={petal.cx}
                        cy={petal.cy}
                        rx={petal.rx}
                        ry={petal.ry}
                        transform={`rotate(${petal.rot} ${j.cx} ${j.cy})`}
                        fill={petal.fill}
                        stroke={petal.stroke}
                        strokeWidth="0.5"
                      />
                    ))}
                    <circle
                      cx={j.center.cx}
                      cy={j.center.cy}
                      r={j.center.r}
                      fill={j.center.fill}
                    />
                  </g>
                ))}
              </g>

              {/* Terracotta Lit Diyas along bottom edge */}
              {scene.diyas.map((d) => (
                <g key={`diya-${d.id}`} transform={`translate(${d.x}, ${d.y})`}>
                  {/* Terracotta bowl */}
                  <path
                    d="M -13,4 C -13,13 13,13 13,4 C 7,7 -7,7 -13,4 Z"
                    fill="#9A3412"
                    stroke="#EA580C"
                    strokeWidth="0.8"
                  />
                  <ellipse
                    cx="0"
                    cy="4"
                    rx="13"
                    ry="2.6"
                    fill="#EA580C"
                    stroke="#F59E0B"
                    strokeWidth="0.6"
                  />
                  {/* Flame and glowing aura */}
                  <circle
                    cx="0"
                    cy="-2"
                    r="7"
                    fill="#F59E0B"
                    fillOpacity="0.2"
                  />
                  <path
                    d="M 0,-7 C -3.5,-2 -2.5,2 0,2 C 2.5,2 3.5,-2 0,-7 Z"
                    fill="#FDE047"
                  />
                  <circle cx="0" cy="0" r="1.5" fill="#EF4444" />
                </g>
              ))}
            </g>
          )}

          {/* 2. COMMUNITY / DIWALI PROCEDURAL SCENE */}
          {isDiwaliOrCommunity && (
            <g className="transition-opacity duration-300">
              {/* Floor Rangoli Medallion */}
              <g
                transform="translate(180, 220)"
                opacity="0.14"
                stroke="#C9A24B"
                strokeWidth="1"
              >
                <circle cx="0" cy="0" r="110" />
                <circle cx="0" cy="0" r="80" strokeDasharray="4 2" />
                <circle cx="0" cy="0" r="50" />
                {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(
                  (ang) => (
                    <line
                      key={ang}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="110"
                      transform={`rotate(${ang})`}
                    />
                  )
                )}
              </g>

              {/* 2 Hanging Kandil Paper Lanterns with Tassels */}
              {[
                { x: 120, y: 15, scale: 0.9 },
                { x: 380, y: 25, scale: 0.8 },
              ].map((k, idx) => (
                <g
                  key={idx}
                  transform={`translate(${k.x}, ${k.y}) scale(${k.scale})`}
                  className="animate-garland-sway"
                >
                  <line
                    x1="40"
                    y1="0"
                    x2="40"
                    y2="20"
                    stroke="#C9A24B"
                    strokeWidth="1.2"
                  />
                  <polygon
                    points="40,20 62,45 40,70 18,45"
                    fill="#E07A1F"
                    fillOpacity="0.85"
                    stroke="#C9A24B"
                    strokeWidth="1.2"
                  />
                  <polygon
                    points="40,30 52,45 40,60 28,45"
                    fill="#FFD54F"
                    fillOpacity="0.9"
                  />
                  {/* Tassels */}
                  <line
                    x1="34"
                    y1="70"
                    x2="32"
                    y2="120"
                    stroke="#E07A1F"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <line
                    x1="40"
                    y1="70"
                    x2="40"
                    y2="135"
                    stroke="#C9A24B"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <line
                    x1="46"
                    y1="70"
                    x2="48"
                    y2="120"
                    stroke="#E07A1F"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </g>
              ))}

              {/* Rows of 6 Lit Diyas */}
              {[
                { x: 40, y: 310 },
                { x: 100, y: 320 },
                { x: 160, y: 325 },
                { x: 220, y: 320 },
                { x: 280, y: 310 },
                { x: 340, y: 300 },
              ].map((d, i) => (
                <g
                  key={`comm-diya-${i}`}
                  transform={`translate(${d.x}, ${d.y})`}
                >
                  <path
                    d="M -12,4 C -12,12 12,12 12,4 C 6,7 -6,7 -12,4 Z"
                    fill="#9A3412"
                    stroke="#EA580C"
                    strokeWidth="0.8"
                  />
                  <ellipse
                    cx="0"
                    cy="4"
                    rx="12"
                    ry="2.5"
                    fill="#EA580C"
                    stroke="#F59E0B"
                    strokeWidth="0.6"
                  />
                  <circle
                    cx="0"
                    cy="-2"
                    r="7"
                    fill="#F59E0B"
                    fillOpacity="0.22"
                  />
                  <path
                    d="M 0,-7 C -3.5,-2 -2.5,2 0,2 C 2.5,2 3.5,-2 0,-7 Z"
                    fill="#FDE047"
                  />
                  <circle cx="0" cy="0" r="1.5" fill="#EF4444" />
                </g>
              ))}

              {/* Golden Sparkles */}
              {[
                { x: 70, y: 140, s: 0.8 },
                { x: 220, y: 90, s: 1 },
                { x: 280, y: 170, s: 0.7 },
                { x: 340, y: 120, s: 0.9 },
                { x: 160, y: 60, s: 0.8 },
              ].map((sp, idx) => (
                <path
                  key={`sparkle-${idx}`}
                  d="M 0,-8 Q 0,0 8,0 Q 0,0 0,8 Q 0,0 -8,0 Q 0,0 0,-8 Z"
                  transform={`translate(${sp.x}, ${sp.y}) scale(${sp.s})`}
                  fill="#C9A24B"
                  fillOpacity="0.75"
                />
              ))}
            </g>
          )}

          {/* 3. BIRTHDAY PROCEDURAL SCENE */}
          {isBirthday && (
            <g className="transition-opacity duration-300">
              {/* Bunting Swags */}
              <path
                d="M 10,25 Q 160,65 310,35 Q 460,65 610,25"
                stroke="#E8DCC8"
                strokeWidth="1"
                strokeDasharray="4 2"
              />
              {[
                { x: 50, y: 35, rot: -4, col: "#E25B7B" },
                { x: 110, y: 48, rot: 2, col: "#E07A1F" },
                { x: 170, y: 52, rot: 5, col: "#C9A24B" },
                { x: 230, y: 46, rot: -3, col: "#8B5CF6" },
                { x: 290, y: 38, rot: -5, col: "#E25B7B" },
                { x: 350, y: 46, rot: 3, col: "#E07A1F" },
                { x: 410, y: 52, rot: 6, col: "#C9A24B" },
                { x: 470, y: 46, rot: -2, col: "#8B5CF6" },
                { x: 530, y: 36, rot: -4, col: "#E25B7B" },
              ].map((p, i) => (
                <polygon
                  key={i}
                  points={`${p.x - 12},${p.y} ${p.x + 12},${p.y} ${p.x},${p.y + 24}`}
                  fill={p.col}
                  fillOpacity="0.85"
                  stroke="#FFFDF8"
                  strokeWidth="0.8"
                  transform={`rotate(${p.rot} ${p.x} ${p.y})`}
                />
              ))}

              {/* Balloon Cluster */}
              <g transform="translate(60, 160)">
                <path
                  d="M 15,20 Q 5,60 20,110"
                  stroke="#E8DCC8"
                  strokeWidth="0.8"
                />
                <path
                  d="M 45,15 Q 55,65 24,110"
                  stroke="#E8DCC8"
                  strokeWidth="0.8"
                />
                <path
                  d="M 30,5 Q 30,55 22,110"
                  stroke="#E8DCC8"
                  strokeWidth="0.8"
                />

                <ellipse
                  cx="15"
                  cy="15"
                  rx="16"
                  ry="20"
                  fill="#E25B7B"
                  fillOpacity="0.88"
                />
                <ellipse
                  cx="45"
                  cy="10"
                  rx="15"
                  ry="19"
                  fill="#E07A1F"
                  fillOpacity="0.88"
                />
                <ellipse
                  cx="30"
                  cy="-2"
                  rx="17"
                  ry="21"
                  fill="#C9A24B"
                  fillOpacity="0.9"
                />
              </g>

              {/* Confetti diamonds and stars */}
              {[
                { x: 150, y: 160, c: "#E25B7B" },
                { x: 220, y: 220, c: "#E07A1F" },
                { x: 290, y: 140, c: "#C9A24B" },
                { x: 180, y: 270, c: "#8B5CF6" },
                { x: 260, y: 280, c: "#E25B7B" },
              ].map((cf, i) => (
                <rect
                  key={i}
                  x={cf.x}
                  y={cf.y}
                  width="8"
                  height="8"
                  transform={`rotate(45 ${cf.x + 4} ${cf.y + 4})`}
                  fill={cf.c}
                  fillOpacity="0.75"
                />
              ))}
            </g>
          )}

          {/* 4. OTHER PROCEDURAL SCENE */}
          {!isWedding && !isDiwaliOrCommunity && !isBirthday && (
            <g className="transition-opacity duration-300">
              {/* Minimalist Geometric Bunting */}
              <path
                d="M 10,20 Q 320,60 620,20"
                stroke="#E8DCC8"
                strokeWidth="0.8"
                strokeDasharray="4 2"
              />
              {[70, 160, 250, 340, 430, 520].map((x, i) => (
                <polygon
                  key={i}
                  points={`${x - 10},28 ${x + 10},28 ${x},46`}
                  fill={i % 2 === 0 ? "#C9A24B" : "#5B1A2B"}
                  fillOpacity="0.75"
                />
              ))}

              {/* Light mix of procedural flowers */}
              {scene.marigolds.slice(0, 2).map((m, i) => (
                <g key={`other-m-${i}`}>
                  {m.rings.map((ring) =>
                    ring.petals.map((petal, pIdx) => (
                      <path
                        key={`${ring.ringIndex}-${pIdx}`}
                        d={petal.path}
                        transform={petal.transform}
                        fill={petal.fill}
                        stroke={petal.stroke}
                        strokeWidth="0.5"
                      />
                    ))
                  )}
                  <circle
                    cx={m.center.cx}
                    cy={m.center.cy}
                    r={m.center.r}
                    fill={m.center.fill}
                  />
                </g>
              ))}

              {scene.jasmines.slice(0, 4).map((j, i) => (
                <g key={`other-j-${i}`}>
                  {j.petals.map((petal, pIdx) => (
                    <ellipse
                      key={pIdx}
                      cx={petal.cx}
                      cy={petal.cy}
                      rx={petal.rx}
                      ry={petal.ry}
                      transform={`rotate(${petal.rot} ${j.cx} ${j.cy})`}
                      fill={petal.fill}
                      stroke={petal.stroke}
                      strokeWidth="0.5"
                    />
                  ))}
                  <circle
                    cx={j.center.cx}
                    cy={j.center.cy}
                    r={j.center.r}
                    fill={j.center.fill}
                  />
                </g>
              ))}
            </g>
          )}
        </svg>
      </div>
    </div>
  );
}
