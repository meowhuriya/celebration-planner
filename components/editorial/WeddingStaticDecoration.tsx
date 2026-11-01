"use client";

import type { HeroDecorationConfig } from "@/lib/hero-decoration";

interface GarlandFlowerPoint {
  x: number;
  y: number;
  isMarigold: boolean;
  id: number;
}

interface WeddingStaticDecorationProps {
  decoration: HeroDecorationConfig;
  garlandFlowers: GarlandFlowerPoint[];
  compactFlowers: GarlandFlowerPoint[];
}

export function WeddingStaticDecoration({
  decoration,
  garlandFlowers,
  compactFlowers,
}: WeddingStaticDecorationProps) {
  if (!decoration.hasGarland) return null;

  return (
    <div className="absolute inset-0">
      {/* Very large, faint mandala cropped at left edge (6-8% opacity) */}
      {decoration.hasMandala && (
        <div
          className="pointer-events-none absolute -left-28 top-1/2 h-[340px] w-[340px] -translate-y-1/2 opacity-[0.07] transition-opacity duration-300 sm:-left-36 sm:h-[440px] sm:w-[440px]"
          style={{ color: decoration.primaryColor }}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 200 200"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
            className="h-full w-full"
          >
            {/* Concentric rings */}
            <circle cx="100" cy="100" r="95" strokeDasharray="2 3" />
            <circle cx="100" cy="100" r="85" />
            <circle cx="100" cy="100" r="70" strokeDasharray="4 2" />
            <circle cx="100" cy="100" r="50" />
            <circle cx="100" cy="100" r="28" />
            <circle
              cx="100"
              cy="100"
              r="10"
              fill="currentColor"
              fillOpacity="0.2"
            />

            {/* 8-Petal Lotus Core */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
              <g key={angle} transform={`rotate(${angle} 100 100)`}>
                <path d="M100 100 C92 72 92 60 100 48 C108 60 108 72 100 100" />
                <circle cx="100" cy="48" r="2" fill="currentColor" />
                {/* Outer lace loop */}
                <path d="M100 28 C90 15 110 15 100 28" />
                <path d="M96 85 C94 80 106 80 104 85" />
              </g>
            ))}

            {/* 16 Radial Rays */}
            {[
              0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225,
              247.5, 270, 292.5, 315, 337.5,
            ].map((angle) => (
              <line
                key={angle}
                x1="100"
                y1="10"
                x2="100"
                y2="15"
                transform={`rotate(${angle} 100 100)`}
                strokeWidth="1.2"
              />
            ))}
          </svg>
        </div>
      )}

      {/* Desktop Garland: 14 Flowers (hidden under 768px) */}
      <div className="pointer-events-none absolute left-0 right-0 top-0 hidden h-44 md:block">
        <svg
          viewBox="0 0 840 180"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full overflow-visible"
        >
          {/* Thin gold hanging string */}
          <path
            d="M 10,15 C 380,130 540,140 800,145"
            stroke="#D4AF37"
            strokeWidth="1.2"
            strokeDasharray="3 3"
            strokeOpacity="0.6"
          />

          {/* 14 Marigolds & Jasmines along the curve */}
          {garlandFlowers.map((f) => (
            <g key={f.id} transform={`translate(${f.x}, ${f.y})`}>
              {/* Leaf pair */}
              <path
                d="M -5,0 C -9,-7 -2,-9 0,-2 C 2,-9 9,-7 5,0"
                fill="#2E5D4B"
                fillOpacity="0.45"
              />

              {f.isMarigold ? (
                /* Marigold (layered warm saffron & gold petals) */
                <g className="transition-transform duration-300">
                  <circle
                    r="10"
                    fill={decoration.paletteColors[0] || "#D4AF37"}
                    fillOpacity="0.85"
                    stroke="#B45309"
                    strokeWidth="0.8"
                  />
                  <circle
                    r="7"
                    fill={decoration.paletteColors[1] || "#F59E0B"}
                    fillOpacity="0.95"
                  />
                  <circle r="4" fill="#FEF08A" fillOpacity="0.9" />
                  <circle r="1.5" fill="#78350F" />
                </g>
              ) : (
                /* Jasmine (starry delicate white/cream flower) */
                <g className="transition-transform duration-300">
                  {[0, 72, 144, 216, 288].map((rot) => (
                    <ellipse
                      key={rot}
                      cx="0"
                      cy="-5"
                      rx="2.5"
                      ry="4.5"
                      fill="#FFFDF0"
                      stroke="#D4AF37"
                      strokeWidth="0.5"
                      transform={`rotate(${rot})`}
                    />
                  ))}
                  <circle r="2" fill="#FEF08A" />
                </g>
              )}
            </g>
          ))}
        </svg>
      </div>

      {/* Mobile Garland: Smaller compact 8 Flowers (visible under 768px) */}
      <div className="pointer-events-none absolute left-0 right-0 top-0 block h-28 md:hidden">
        <svg
          viewBox="0 0 840 180"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full overflow-visible"
        >
          <path
            d="M 10,15 C 380,130 540,140 800,145"
            stroke="#D4AF37"
            strokeWidth="1.2"
            strokeDasharray="3 3"
            strokeOpacity="0.5"
          />
          {compactFlowers.map((f) => (
            <g key={f.id} transform={`translate(${f.x}, ${f.y})`}>
              {f.isMarigold ? (
                <circle
                  r="7"
                  fill={decoration.paletteColors[0] || "#D4AF37"}
                  stroke="#B45309"
                  strokeWidth="0.6"
                />
              ) : (
                <circle
                  r="5"
                  fill="#FFFDF0"
                  stroke="#D4AF37"
                  strokeWidth="0.6"
                />
              )}
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
