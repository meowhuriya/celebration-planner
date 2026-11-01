"use client";

import React from "react";

/**
 * Architectural divider: thin line, small diamond in the middle, thin line again.
 */
export function CardDivider({ color }: { color: string }) {
  return (
    <div className="my-3.5 flex items-center justify-center" aria-hidden="true">
      <svg className="h-3 w-36" viewBox="0 0 144 12" fill="none" stroke={color}>
        {/* Left thin line */}
        <line
          x1="8"
          y1="6"
          x2="60"
          y2="6"
          strokeWidth="0.8"
          strokeOpacity="0.45"
        />
        {/* Small diamond in the middle */}
        <polygon
          points="72,2.5 75.5,6 72,9.5 68.5,6"
          fill={color}
          stroke="none"
        />
        {/* Right thin line */}
        <line
          x1="84"
          y1="6"
          x2="136"
          y2="6"
          strokeWidth="0.8"
          strokeOpacity="0.45"
        />
      </svg>
    </div>
  );
}

/**
 * Neutral RSVP QR Code placeholder SVG with high-contrast label.
 */
export function QrPlaceholder({
  color,
  labelColor,
}: {
  color: string;
  labelColor: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center pt-1 print:hidden">
      <div className="shadow-2xs rounded-lg border border-stone-300/80 bg-white p-1.5">
        <svg
          className="h-12 w-12"
          viewBox="0 0 32 32"
          fill={color}
          aria-hidden="true"
        >
          {/* Top-Left Finder */}
          <rect
            x="2"
            y="2"
            width="8"
            height="8"
            rx="1"
            fill="none"
            stroke={color}
            strokeWidth="1.8"
          />
          <rect x="4.5" y="4.5" width="3" height="3" rx="0.5" />
          {/* Top-Right Finder */}
          <rect
            x="22"
            y="2"
            width="8"
            height="8"
            rx="1"
            fill="none"
            stroke={color}
            strokeWidth="1.8"
          />
          <rect x="24.5" y="4.5" width="3" height="3" rx="0.5" />
          {/* Bottom-Left Finder */}
          <rect
            x="2"
            y="22"
            width="8"
            height="8"
            rx="1"
            fill="none"
            stroke={color}
            strokeWidth="1.8"
          />
          <rect x="4.5" y="24.5" width="3" height="3" rx="0.5" />
          {/* Data Bits */}
          <rect x="12" y="3" width="2" height="2" />
          <rect x="16" y="3" width="3" height="2" />
          <rect x="13" y="7" width="2" height="3" />
          <rect x="17" y="7" width="2" height="2" />
          <rect x="3" y="12" width="2" height="2" />
          <rect x="7" y="13" width="3" height="2" />
          <rect x="12" y="12" width="3" height="3" />
          <rect x="17" y="13" width="2" height="2" />
          <rect x="21" y="12" width="2" height="3" />
          <rect x="25" y="14" width="3" height="2" />
          <rect x="12" y="18" width="2" height="3" />
          <rect x="16" y="17" width="3" height="2" />
          <rect x="21" y="18" width="3" height="2" />
          <rect x="26" y="19" width="2" height="3" />
          <rect x="12" y="24" width="3" height="2" />
          <rect x="17" y="23" width="2" height="3" />
          <rect x="22" y="24" width="2" height="2" />
          <rect x="26" y="25" width="3" height="2" />
        </svg>
      </div>
      <span
        className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em]"
        style={{ color: labelColor }}
      >
        Scan to RSVP
      </span>
    </div>
  );
}
