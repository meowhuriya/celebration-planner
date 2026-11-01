"use client";

import React, { memo, type PointerEvent as ReactPointerEvent } from "react";
import type { FloorItem } from "@/lib/floor";

interface VenueTransformHandlesProps {
  item: FloorItem;
  onPointerDownRotate: (e: ReactPointerEvent<SVGElement>, item: FloorItem) => void;
  onPointerDownResize: (
    e: ReactPointerEvent<SVGElement>,
    item: FloorItem,
    corner: "nw" | "ne" | "se" | "sw"
  ) => void;
}

function VenueTransformHandlesComponent({
  item,
  onPointerDownRotate,
  onPointerDownResize,
}: VenueTransformHandlesProps) {
  if (item.locked) return null;

  const cx = item.x + item.w / 2;
  const cy = item.y + item.h / 2;

  return (
    <g transform={`rotate(${item.rotation} ${cx} ${cy})`}>
      {/* Rotation Stalk and Handle Knob */}
      <line
        x1={cx}
        y1={item.y}
        x2={cx}
        y2={item.y - 0.7}
        stroke="#111111"
        strokeWidth="0.04"
      />
      <circle
        cx={cx}
        cy={item.y - 0.7}
        r="0.28"
        fill="#FFFFFF"
        stroke="#111111"
        strokeWidth="0.06"
        className="cursor-crosshair transition-transform hover:scale-125"
        onPointerDown={(e) => onPointerDownRotate(e, item)}
        aria-label="Rotate fixture handle"
      />

      {/* 4 Corner Resize Knobs */}
      <circle
        cx={item.x}
        cy={item.y}
        r="0.22"
        fill="#FFFFFF"
        stroke="#111111"
        strokeWidth="0.05"
        className="cursor-nwse-resize hover:scale-125"
        onPointerDown={(e) => onPointerDownResize(e, item, "nw")}
        aria-label="Resize northwest handle"
      />
      <circle
        cx={item.x + item.w}
        cy={item.y}
        r="0.22"
        fill="#FFFFFF"
        stroke="#111111"
        strokeWidth="0.05"
        className="cursor-nesw-resize hover:scale-125"
        onPointerDown={(e) => onPointerDownResize(e, item, "ne")}
        aria-label="Resize northeast handle"
      />
      <circle
        cx={item.x + item.w}
        cy={item.y + item.h}
        r="0.22"
        fill="#FFFFFF"
        stroke="#111111"
        strokeWidth="0.05"
        className="cursor-nwse-resize hover:scale-125"
        onPointerDown={(e) => onPointerDownResize(e, item, "se")}
        aria-label="Resize southeast handle"
      />
      <circle
        cx={item.x}
        cy={item.y + item.h}
        r="0.22"
        fill="#FFFFFF"
        stroke="#111111"
        strokeWidth="0.05"
        className="cursor-nesw-resize hover:scale-125"
        onPointerDown={(e) => onPointerDownResize(e, item, "sw")}
        aria-label="Resize southwest handle"
      />
    </g>
  );
}

export const VenueTransformHandles = memo(VenueTransformHandlesComponent);
