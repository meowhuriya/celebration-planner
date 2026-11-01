"use client";

import React, { memo } from "react";
import type { UnitSystem } from "@/lib/floor";
import { METERS_TO_FEET } from "@/lib/floor";

interface VenueScaleRuleProps {
  unit: UnitSystem;
  roomHeightM: number;
}

function VenueScaleRuleComponent({ unit, roomHeightM }: VenueScaleRuleProps) {
  return (
    <>
      {/* Scale Rule in Bottom Corner */}
      <g transform={`translate(0.5, ${roomHeightM - 0.5})`}>
        <rect
          x="0"
          y="-0.3"
          width="2.0"
          height="0.4"
          rx="0.08"
          fill="#FFFFFF"
          fillOpacity="0.9"
          stroke="#D9D9D9"
          strokeWidth="0.03"
        />
        <line
          x1="0.1"
          y1="-0.1"
          x2="1.9"
          y2="-0.1"
          stroke="#111111"
          strokeWidth="0.04"
        />
        <line
          x1="0.1"
          y1="-0.2"
          x2="0.1"
          y2="0"
          stroke="#111111"
          strokeWidth="0.04"
        />
        <line
          x1="1.9"
          y1="-0.2"
          x2="1.9"
          y2="0"
          stroke="#111111"
          strokeWidth="0.04"
        />
        <text
          x="1.0"
          y="-0.16"
          textAnchor="middle"
          fontSize="0.2"
          fontWeight="bold"
          fill="#111111"
        >
          {unit === "m"
            ? "Scale: 1 m grid"
            : `Scale: ${METERS_TO_FEET.toFixed(1)} ft grid`}
        </text>
      </g>
    </>
  );
}

export const VenueScaleRule = memo(VenueScaleRuleComponent);
