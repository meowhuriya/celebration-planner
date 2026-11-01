"use client";

import {
  useRef,
  memo,
} from "react";
import type { FloorItem, Room, UnitSystem } from "@/lib/floor";
import { VenuePatterns } from "./VenuePatterns";
import { useVenueCanvasInteractions } from "@/lib/hooks/useVenueCanvasInteractions";
import { VenueFixtureItem } from "./VenueFixtureItem";
import { VenueTransformHandles } from "./VenueTransformHandles";
import { VenueScaleRule } from "./VenueScaleRule";

interface VenueCanvasProps {
  room: Room;
  items: FloorItem[];
  selectedId: string | null;
  unit: UnitSystem;
  snapEnabled: boolean;
  zoom: number;
  violationItemIds: Set<string>;
  onSelect: (id: string | null) => void;
  onMoveItem: (id: string, x: number, y: number, snap?: boolean) => void;
  onResizeItem: (id: string, w: number, h: number, snap?: boolean) => void;
  onRotateItem: (id: string, rotation: number) => void;
  onDeleteItem: (id: string) => void;
  onUndo: () => void;
  onRedo: () => void;
  onAnnounce: (msg: string) => void;
}

function VenueCanvasComponent({
  room,
  items,
  selectedId,
  unit,
  snapEnabled,
  zoom,
  violationItemIds,
  onSelect,
  onMoveItem,
  onResizeItem,
  onRotateItem,
  onDeleteItem,
  onUndo,
  onRedo,
  onAnnounce,
}: VenueCanvasProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  const {
    transientItem,
    handlePointerDownItem,
    handlePointerDownResize,
    handlePointerDownRotate,
    handlePointerMove,
    handlePointerUp,
    handleItemKeyDown,
  } = useVenueCanvasInteractions({
    room,
    svgRef,
    snapEnabled,
    onSelect,
    onMoveItem,
    onResizeItem,
    onRotateItem,
    onDeleteItem,
    onUndo,
    onRedo,
    onAnnounce,
  });

  // Compute SVG viewBox based on room size and zoom factor
  const marginM = 1.2;
  const baseVbWidth = room.widthM + marginM * 2;
  const baseVbHeight = room.heightM + marginM * 2;
  const vbWidth = baseVbWidth / zoom;
  const vbHeight = baseVbHeight / zoom;
  const vbX = -marginM - (vbWidth - baseVbWidth) / 2;
  const vbY = -marginM - (vbHeight - baseVbHeight) / 2;

  // Selected item reference (incorporating live transient drag updates)
  const activeSelected =
    transientItem && transientItem.id === selectedId
      ? transientItem
      : items.find((it) => it.id === selectedId);

  return (
    <div className="relative select-none bg-[#FAFAFA] p-2 sm:p-4">
      <svg
        ref={svgRef}
        viewBox={`${vbX} ${vbY} ${vbWidth} ${vbHeight}`}
        className="h-auto w-full touch-none rounded-xl border border-[#D9D9D9] shadow-inner"
        role="region"
        aria-label={`Interactive venue floor plan: ${room.venueType}, ${room.widthM} by ${room.heightM} meters.`}
        onClick={() => onSelect(null)}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        <title>{`Floor Plan: ${room.venueType}`}</title>
        <desc>
          {`Venue designer layout with ${items.length} fixtures in a ${room.widthM} by ${room.heightM} meter room. Use arrow keys to move, R to rotate, Delete to remove.`}
        </desc>

        {/* Procedural Pattern Definitions */}
        <VenuePatterns />

        {/* Room Floor Surface with Venue Pattern */}
        <rect
          x="0"
          y="0"
          width={room.widthM}
          height={room.heightM}
          rx="0.4"
          fill={`url(#venue-pattern-${room.venueType.replace(/\s+/g, "-")})`}
          stroke="#111111"
          strokeWidth="0.1"
        />

        {/* Room Border Outer Glow */}
        <rect
          x="0"
          y="0"
          width={room.widthM}
          height={room.heightM}
          rx="0.4"
          fill="none"
          stroke="#5A5A5A"
          strokeWidth="0.04"
          strokeDasharray="0.5 0.5"
          opacity="0.6"
        />

        {/* Fixtures Layer */}
        {items.map((rawItem) => {
          const item =
            transientItem && transientItem.id === rawItem.id
              ? transientItem
              : rawItem;

          return (
            <VenueFixtureItem
              key={item.id}
              item={item}
              isSelected={item.id === selectedId}
              hasViolation={violationItemIds.has(item.id)}
              onSelect={onSelect}
              onPointerDownItem={handlePointerDownItem}
              onItemKeyDown={handleItemKeyDown}
            />
          );
        })}

        {/* Selected Item Resize and Rotation Controls */}
        {activeSelected && (
          <VenueTransformHandles
            item={activeSelected}
            onPointerDownRotate={handlePointerDownRotate}
            onPointerDownResize={handlePointerDownResize}
          />
        )}

        <VenueScaleRule unit={unit} roomHeightM={room.heightM} />
      </svg>

      {/* Keyboard Shortcuts Helper Bar */}
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-[#5A5A5A] print:hidden">
        <div>
          <span className="font-semibold text-[#111111]">Shortcuts:</span> Click
          or Tab to select · Drag to move · Arrow keys move (Shift: 1m) · R
          rotates (15°) · Del removes · Alt disables snap
        </div>
        <div>
          <span>Undo: ⌘Z · Redo: ⇧⌘Z</span>
        </div>
      </div>
    </div>
  );
}

export const VenueCanvas = memo(VenueCanvasComponent);
