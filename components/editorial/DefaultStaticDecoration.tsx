"use client";

import type { HeroDecorationConfig } from "@/lib/hero-decoration";

interface DefaultStaticDecorationProps {
  decoration: HeroDecorationConfig;
}

export function DefaultStaticDecoration({
  decoration,
}: DefaultStaticDecorationProps) {
  if (!decoration.hasBunting || decoration.hasBalloons) return null;

  return (
    <div className="absolute inset-0">
      <div className="absolute left-0 right-0 top-0 h-28">
        <svg
          viewBox="0 0 800 80"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M 0,8 Q 200,35 400,16 Q 600,35 800,8"
            stroke="#64748B"
            strokeWidth="0.8"
            strokeDasharray="4 2"
            strokeOpacity="0.4"
          />
          {[
            { x: 80, y: 15, col: decoration.paletteColors[0] },
            { x: 180, y: 25, col: decoration.paletteColors[1] },
            { x: 280, y: 26, col: decoration.paletteColors[2] },
            { x: 380, y: 18, col: decoration.paletteColors[3] },
            { x: 480, y: 20, col: decoration.paletteColors[0] },
            { x: 580, y: 26, col: decoration.paletteColors[1] },
            { x: 680, y: 23, col: decoration.paletteColors[2] },
          ].map((p, i) => (
            <polygon
              key={i}
              points={`${p.x - 10},${p.y} ${p.x + 10},${p.y} ${p.x},${p.y + 18}`}
              fill={p.col}
              fillOpacity="0.65"
            />
          ))}
        </svg>
      </div>
    </div>
  );
}
