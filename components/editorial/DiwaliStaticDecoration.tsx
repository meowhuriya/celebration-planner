"use client";

import type { HeroDecorationConfig } from "@/lib/hero-decoration";

interface DiwaliStaticDecorationProps {
  decoration: HeroDecorationConfig;
}

export function DiwaliStaticDecoration({
  decoration,
}: DiwaliStaticDecorationProps) {
  if (!decoration.hasDiyas) return null;

  return (
    <div className="absolute inset-0">
      {/* Top Swag String with 5 hanging Diyas */}
      <div className="absolute left-0 right-0 top-0 h-36">
        <svg
          viewBox="0 0 800 130"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          {/* Golden Hanging Swag Line */}
          <path
            d="M 20,10 Q 200,60 400,20 Q 600,60 780,10"
            stroke="#D97706"
            strokeWidth="1.2"
            strokeDasharray="4 2"
            strokeOpacity="0.5"
          />

          {/* 5 Hanging Diyas */}
          {[
            { x: 120, y: 38 },
            { x: 260, y: 46 },
            { x: 400, y: 20 },
            { x: 540, y: 46 },
            { x: 680, y: 38 },
          ].map((diya, i) => (
            <g key={i} transform={`translate(${diya.x}, ${diya.y})`}>
              {/* Hanging String */}
              <line
                x1="0"
                y1="-20"
                x2="0"
                y2="0"
                stroke="#D97706"
                strokeWidth="1"
                strokeOpacity="0.4"
              />

              {/* Terracotta Diya Bowl */}
              <path
                d="M -12,4 C -12,12 12,12 12,4 C 6,7 -6,7 -12,4 Z"
                fill="#9A3412"
                stroke="#EA580C"
                strokeWidth="0.8"
              />
              {/* Diya Rim */}
              <ellipse
                cx="0"
                cy="4"
                rx="12"
                ry="2.5"
                fill="#EA580C"
                stroke="#F59E0B"
                strokeWidth="0.6"
              />

              {/* Luminous Flame */}
              <path
                d="M 0,-6 C -3,-1 -2,2 0,2 C 2,2 3,-1 0,-6 Z"
                fill="#FDE047"
              />
              <circle cx="0" cy="0" r="1.5" fill="#EF4444" />
              {/* Flame Aura */}
              <circle
                cx="0"
                cy="-2"
                r="6"
                fill="#F59E0B"
                fillOpacity="0.18"
              />
            </g>
          ))}
        </svg>
      </div>

      {/* Hanging Paper Lantern (Kandil / Fanoos) on right margin */}
      {decoration.hasLantern && (
        <div className="pointer-events-none absolute right-4 top-2 h-40 w-16 opacity-80 sm:right-10 sm:w-20">
          <svg
            viewBox="0 0 80 160"
            fill="none"
            className="h-full w-full overflow-visible"
          >
            {/* Suspension String */}
            <line
              x1="40"
              y1="0"
              x2="40"
              y2="20"
              stroke="#D4AF37"
              strokeWidth="1.2"
            />
            {/* Octagonal Diamond Lantern Core */}
            <polygon
              points="40,20 62,45 40,70 18,45"
              fill={decoration.paletteColors[0] || "#EA580C"}
              fillOpacity="0.85"
              stroke="#D4AF37"
              strokeWidth="1.2"
            />
            <polygon
              points="40,30 52,45 40,60 28,45"
              fill="#FEF08A"
              fillOpacity="0.9"
            />
            {/* Inner Lantern Star */}
            <circle cx="40" cy="45" r="3" fill="#B45309" />

            {/* Top & Bottom Gold Bands */}
            <rect
              x="30"
              y="18"
              width="20"
              height="3"
              rx="1"
              fill="#D4AF37"
            />
            <rect
              x="30"
              y="69"
              width="20"
              height="3"
              rx="1"
              fill="#D4AF37"
            />

            {/* Flowing Silk Tassels */}
            <line
              x1="32"
              y1="72"
              x2="30"
              y2="135"
              stroke="#EA580C"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <line
              x1="36"
              y1="72"
              x2="35"
              y2="150"
              stroke="#F59E0B"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <line
              x1="40"
              y1="72"
              x2="40"
              y2="155"
              stroke="#D4AF37"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <line
              x1="44"
              y1="72"
              x2="45"
              y2="150"
              stroke="#F59E0B"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <line
              x1="48"
              y1="72"
              x2="50"
              y2="135"
              stroke="#EA580C"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      )}
    </div>
  );
}
