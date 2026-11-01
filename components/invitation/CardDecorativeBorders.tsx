"use client";

import React from "react";

interface CardDecorativeBordersProps {
  isBirthday: boolean;
  isCommunity: boolean;
}

export default function CardDecorativeBorders({
  isBirthday,
  isCommunity,
}: CardDecorativeBordersProps) {
  return (
    <>
      {/* Birthday Scalloped Top Edge & Confetti Layer */}
      {isBirthday && (
        <>
          <svg
            className="pointer-events-none absolute -top-1 left-0 right-0 h-4 w-full text-white/40"
            viewBox="0 0 320 16"
            preserveAspectRatio="none"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M0,16 L0,8 Q10,-2 20,8 Q30,-2 40,8 Q50,-2 60,8 Q70,-2 80,8 Q90,-2 100,8 Q110,-2 120,8 Q130,-2 140,8 Q150,-2 160,8 Q170,-2 180,8 Q190,-2 200,8 Q210,-2 220,8 Q230,-2 240,8 Q250,-2 260,8 Q270,-2 280,8 Q290,-2 300,8 Q310,-2 320,8 L320,16 Z" />
          </svg>
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden text-amber-300"
            viewBox="0 0 320 480"
            aria-hidden="true"
          >
            <circle
              cx="280"
              cy="50"
              r="3"
              fill="currentColor"
              opacity="0.35"
            />
            <circle
              cx="35"
              cy="190"
              r="2.5"
              fill="currentColor"
              opacity="0.35"
            />
            <circle
              cx="295"
              cy="280"
              r="3"
              fill="currentColor"
              opacity="0.3"
            />
            <circle
              cx="40"
              cy="350"
              r="2"
              fill="currentColor"
              opacity="0.35"
            />
            <path
              d="M48,110 L50,115 L55,117 L50,119 L48,124 L46,119 L41,117 L46,115 Z"
              fill="currentColor"
              opacity="0.4"
            />
            <path
              d="M275,180 L277,184 L281,185 L277,187 L275,191 L273,187 L269,185 L273,184 Z"
              fill="currentColor"
              opacity="0.4"
            />
          </svg>
        </>
      )}

      {/* Community Geometric Pattern Frame */}
      {isCommunity && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full text-stone-700/25"
          viewBox="0 0 320 480"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
        >
          <rect
            x="6"
            y="6"
            width="308"
            height="468"
            rx="18"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <rect
            x="11"
            y="11"
            width="298"
            height="458"
            rx="14"
            strokeWidth="1.2"
            opacity="0.4"
          />
          <polygon
            points="12,20 20,12 28,20 20,28"
            strokeWidth="1"
            opacity="0.5"
          />
          <polygon
            points="292,20 300,12 308,20 300,28"
            strokeWidth="1"
            opacity="0.5"
          />
          <polygon
            points="12,460 20,452 28,460 20,468"
            strokeWidth="1"
            opacity="0.5"
          />
          <polygon
            points="292,460 300,452 308,460 300,468"
            strokeWidth="1"
            opacity="0.5"
          />
        </svg>
      )}
    </>
  );
}
