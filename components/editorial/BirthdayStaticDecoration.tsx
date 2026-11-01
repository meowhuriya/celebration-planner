"use client";

import type { HeroDecorationConfig } from "@/lib/hero-decoration";

interface BirthdayStaticDecorationProps {
  decoration: HeroDecorationConfig;
}

export function BirthdayStaticDecoration({
  decoration,
}: BirthdayStaticDecorationProps) {
  if (!decoration.hasBunting || !decoration.hasBalloons) return null;

  return (
    <div className="absolute inset-0">
      {/* Top Bunting Pennants */}
      <div className="absolute left-0 right-0 top-0 h-32">
        <svg
          viewBox="0 0 800 100"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M 0,10 Q 200,45 400,20 Q 600,45 800,10"
            stroke="#94A3B8"
            strokeWidth="1"
            strokeDasharray="4 2"
            strokeOpacity="0.5"
          />
          {/* Triangular Pennants */}
          {[
            { x: 60, y: 19, rot: -4, col: decoration.paletteColors[0] },
            { x: 130, y: 28, rot: 2, col: decoration.paletteColors[1] },
            { x: 200, y: 34, rot: 6, col: decoration.paletteColors[2] },
            { x: 270, y: 31, rot: -2, col: decoration.paletteColors[3] },
            { x: 340, y: 24, rot: -6, col: decoration.paletteColors[0] },
            { x: 410, y: 22, rot: 3, col: decoration.paletteColors[1] },
            { x: 480, y: 29, rot: 5, col: decoration.paletteColors[2] },
            { x: 550, y: 34, rot: -3, col: decoration.paletteColors[3] },
            { x: 620, y: 31, rot: -5, col: decoration.paletteColors[0] },
            { x: 690, y: 23, rot: 4, col: decoration.paletteColors[1] },
          ].map((p, i) => (
            <polygon
              key={i}
              points={`${p.x - 12},${p.y} ${p.x + 12},${p.y} ${p.x},${p.y + 24}`}
              fill={p.col}
              fillOpacity="0.8"
              transform={`rotate(${p.rot} ${p.x} ${p.y})`}
            />
          ))}
        </svg>
      </div>

      {/* Balloon Strings in Top-Left Corner (away from headline) */}
      <div className="pointer-events-none absolute left-2 top-2 h-44 w-20 opacity-85 sm:left-6">
        <svg viewBox="0 0 80 160" fill="none" className="h-full w-full">
          {/* Balloon Strings */}
          <path
            d="M 30,50 Q 25,90 38,150"
            stroke="#94A3B8"
            strokeWidth="0.8"
          />
          <path
            d="M 50,45 Q 55,95 42,150"
            stroke="#94A3B8"
            strokeWidth="0.8"
          />
          <path
            d="M 40,35 Q 40,85 40,150"
            stroke="#94A3B8"
            strokeWidth="0.8"
          />

          {/* Balloon 1 */}
          <ellipse
            cx="30"
            cy="35"
            rx="14"
            ry="18"
            fill={decoration.paletteColors[0]}
            fillOpacity="0.85"
          />
          <path
            d="M 24,24 A 10 14 0 0 1 34,22"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeOpacity="0.6"
          />
          <polygon
            points="28,52 32,52 30,55"
            fill={decoration.paletteColors[0]}
          />

          {/* Balloon 2 */}
          <ellipse
            cx="50"
            cy="30"
            rx="13"
            ry="17"
            fill={decoration.paletteColors[1]}
            fillOpacity="0.85"
          />
          <polygon
            points="48,46 52,46 50,49"
            fill={decoration.paletteColors[1]}
          />

          {/* Balloon 3 */}
          <ellipse
            cx="40"
            cy="20"
            rx="15"
            ry="19"
            fill={decoration.paletteColors[2]}
            fillOpacity="0.9"
          />
          <path
            d="M 34,10 A 10 14 0 0 1 44,8"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeOpacity="0.7"
          />
          <polygon
            points="38,38 42,38 40,41"
            fill={decoration.paletteColors[2]}
          />
        </svg>
      </div>
    </div>
  );
}
