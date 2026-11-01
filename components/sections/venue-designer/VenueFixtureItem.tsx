"use client";

import React, { memo, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from "react";
import type { FloorItem } from "@/lib/floor";
import { seatPositions } from "@/lib/floor";

interface VenueFixtureItemProps {
  item: FloorItem;
  isSelected: boolean;
  hasViolation: boolean;
  onSelect: (id: string) => void;
  onPointerDownItem: (e: ReactPointerEvent<SVGElement>, item: FloorItem) => void;
  onItemKeyDown: (e: KeyboardEvent<SVGElement>, item: FloorItem) => void;
}

function VenueFixtureItemComponent({
  item,
  isSelected,
  hasViolation,
  onSelect,
  onPointerDownItem,
  onItemKeyDown,
}: VenueFixtureItemProps) {
  const cx = item.x + item.w / 2;
  const cy = item.y + item.h / 2;
  const seats = seatPositions(item);

  const ariaText = `${item.label}${
    item.seats ? `, ${item.seats} seats` : ""
  }, at ${item.x.toFixed(1)} by ${item.y.toFixed(1)} meters${
    item.locked ? ", locked" : ""
  }`;

  return (
    <g
      tabIndex={0}
      role="button"
      aria-label={ariaText}
      aria-pressed={isSelected}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(item.id);
      }}
      onPointerDown={(e) => onPointerDownItem(e, item)}
      onKeyDown={(e) => onItemKeyDown(e, item)}
      className="cursor-move focus:outline-none"
    >
      {/* Chair dots for tables */}
      {seats.map((s) => (
        <circle
          key={`seat_${s.seatIndex}`}
          cx={s.x}
          cy={s.y}
          r="0.18"
          fill="var(--palette-1, #111111)"
          stroke="#FFFFFF"
          strokeWidth="0.04"
          opacity="0.9"
        />
      ))}

      {/* Main Item Geometry with Rotation */}
      <g transform={`rotate(${item.rotation} ${cx} ${cy})`}>
        {item.type === "roundTable" ? (
          <circle
            cx={cx}
            cy={cy}
            r={item.w / 2}
            fill="#FFFFFF"
            stroke={
              hasViolation
                ? "#DC2626"
                : isSelected
                  ? "#111111"
                  : "var(--palette-1, #444444)"
            }
            strokeWidth={hasViolation ? "0.14" : isSelected ? "0.10" : "0.06"}
            className="transition-[stroke,stroke-width] duration-150"
          />
        ) : (
          <rect
            x={item.x}
            y={item.y}
            width={item.w}
            height={item.h}
            rx="0.25"
            fill={
              item.type === "stage" || item.type === "mandap"
                ? "var(--palette-1, #111111)"
                : item.type === "danceFloor"
                  ? "var(--palette-2, #800020)"
                  : item.type === "buffet" || item.type === "bar"
                    ? "var(--palette-3, #D4AF37)"
                    : "#FFFFFF"
            }
            fillOpacity={
              item.type === "longTable" || item.type === "pillar" ? "1" : "0.2"
            }
            stroke={
              hasViolation
                ? "#DC2626"
                : isSelected
                  ? "#111111"
                  : item.type === "stage"
                    ? "var(--palette-1, #111111)"
                    : "var(--palette-2, #555555)"
            }
            strokeWidth={hasViolation ? "0.14" : isSelected ? "0.10" : "0.06"}
            strokeDasharray={item.type === "zone" ? "0.3 0.15" : undefined}
            className="transition-[stroke,stroke-width] duration-150"
          />
        )}

        {/* Fixture Centered Label */}
        <text
          x={cx}
          y={cy + 0.1}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="0.45"
          fontWeight="600"
          fill="#111111"
          className="pointer-events-none select-none"
          style={{
            letterSpacing: "0.02em",
          }}
        >
          {item.label}
        </text>

        {/* Lock Icon */}
        {item.locked && (
          <text
            x={cx}
            y={cy - 0.45}
            textAnchor="middle"
            fontSize="0.4"
            fill="#5A5A5A"
            className="pointer-events-none select-none"
          >
            🔒
          </text>
        )}

        {/* Violation Warning Symbol */}
        {hasViolation && (
          <text
            x={item.x + item.w - 0.25}
            y={item.y + 0.35}
            textAnchor="middle"
            fontSize="0.5"
            className="pointer-events-none select-none"
          >
            ⚠️
          </text>
        )}
      </g>

      {/* Selection Border Glow */}
      {isSelected && (
        <rect
          x={item.x - 0.12}
          y={item.y - 0.12}
          width={item.w + 0.24}
          height={item.h + 0.24}
          rx="0.3"
          fill="none"
          stroke="#111111"
          strokeWidth="0.05"
          strokeDasharray="0.3 0.15"
          transform={`rotate(${item.rotation} ${cx} ${cy})`}
          className="pointer-events-none"
        />
      )}
    </g>
  );
}

export const VenueFixtureItem = memo(VenueFixtureItemComponent);
