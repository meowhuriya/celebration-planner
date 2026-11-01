"use client";

import React from "react";
import { buildRopeSvgPath, type RopeState } from "@/lib/physics/rope";

interface HangingStageRopeSvgProps {
  initialAnchorX: number;
  restingY: number;
  prefersReducedMotion: boolean;
  rope: RopeState;
}

export default function HangingStageRopeSvg({
  initialAnchorX,
  restingY,
  prefersReducedMotion,
  rope,
}: HangingStageRopeSvgProps) {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible print:hidden"
      aria-hidden="true"
    >
      {/* Top Anchor Pin */}
      <circle
        cx={initialAnchorX}
        cy="4"
        r="6"
        fill="#111111"
        stroke="#D4AF37"
        strokeWidth="1.5"
      />
      {/* Swinging Rope Path */}
      <path
        className="rope-path"
        d={
          prefersReducedMotion
            ? `M ${initialAnchorX} 0 L ${initialAnchorX} ${restingY}`
            : buildRopeSvgPath(rope.points)
        }
        fill="none"
        stroke="#8C7335"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="3 1"
      />
    </svg>
  );
}
