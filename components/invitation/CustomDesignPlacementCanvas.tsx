"use client";

import type { RefObject } from "react";
import type { Guest } from "@/lib/seating";
import type { CustomDesignState } from "@/lib/custom-design/types";

interface CustomDesignPlacementCanvasProps {
  designState: CustomDesignState;
  viewMode: "edit" | "preview";
  previewCardDataUrl: string;
  previewGuestIndex: number;
  effectiveGuests: Guest[];
  selectedBox: "name" | "qr";
  snappedCenter: { x: boolean; y: boolean };
  previewContainerRef: RefObject<HTMLDivElement | null>;
  onPointerMove: (e: React.PointerEvent<HTMLDivElement>) => void;
  onPointerUp: () => void;
  onPointerDown: (
    e: React.PointerEvent<HTMLDivElement>,
    boxType: "name" | "qr",
    dragType: "move" | "resize",
    handle?: "tl" | "tr" | "bl" | "br"
  ) => void;
  onBoxKeyDown: (
    e: React.KeyboardEvent<HTMLDivElement>,
    boxType: "name" | "qr"
  ) => void;
  getScaleFactor: () => number;
  onChangePreviewGuestIndex: (idx: number) => void;
}

export function CustomDesignPlacementCanvas({
  designState,
  viewMode,
  previewCardDataUrl,
  previewGuestIndex,
  effectiveGuests,
  selectedBox,
  snappedCenter,
  previewContainerRef,
  onPointerMove,
  onPointerUp,
  onPointerDown,
  onBoxKeyDown,
  getScaleFactor,
  onChangePreviewGuestIndex,
}: CustomDesignPlacementCanvasProps) {
  const scale = getScaleFactor();
  const nameBox = designState.nameBox;
  const qrBox = designState.qrBox;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs text-[#6B5848]">
        <span>
          {viewMode === "edit"
            ? "Drag boxes or use arrow keys (Shift for 10px)"
            : "Previewing guest card"}
        </span>
        {viewMode === "preview" && (
          <div className="flex items-center gap-1.5">
            <label htmlFor="previewGuestSelect" className="sr-only">
              Select guest to preview
            </label>
            <span className="text-[11px]">Guest:</span>
            <select
              id="previewGuestSelect"
              value={previewGuestIndex}
              onChange={(e) => onChangePreviewGuestIndex(Number(e.target.value))}
              className="rounded-md border border-[#E8DCC8] bg-white px-2 py-1 text-xs text-[#2B1B14]"
            >
              {effectiveGuests.map((g, idx) => (
                <option key={g.id} value={idx}>
                  {g.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Card Canvas Container */}
      <div
        ref={previewContainerRef}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        className="relative mx-auto w-full max-w-md select-none overflow-hidden rounded-2xl border-2 border-[#E8DCC8] bg-stone-900 shadow-md"
        style={{
          aspectRatio: `${designState.imageWidth} / ${designState.imageHeight}`,
        }}
      >
        {/* Base Artwork Image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={
            viewMode === "preview" && previewCardDataUrl
              ? previewCardDataUrl
              : designState.imageSrc
          }
          alt="Card Artwork"
          className="pointer-events-none h-full w-full object-contain"
          draggable={false}
        />

        {/* ── EDIT MODE OVERLAYS ── */}
        {viewMode === "edit" && (
          <>
            {/* Snapping Center Guide Lines */}
            {snappedCenter.x && (
              <div
                className="pointer-events-none absolute inset-y-0 left-1/2 z-30 w-px border-l-2 border-dashed border-[#C9A24B] shadow-sm"
                aria-hidden="true"
              />
            )}
            {snappedCenter.y && (
              <div
                className="pointer-events-none absolute inset-x-0 top-1/2 z-30 h-px border-t-2 border-dashed border-[#C9A24B] shadow-sm"
                aria-hidden="true"
              />
            )}

            {/* 1. Guest Name Box */}
            <div
              tabIndex={0}
              role="region"
              aria-label="Guest name placement box. Use arrow keys to reposition."
              onKeyDown={(e) => onBoxKeyDown(e, "name")}
              onPointerDown={(e) => onPointerDown(e, "name", "move")}
              className={`absolute z-20 cursor-move border-2 transition-shadow ${
                selectedBox === "name"
                  ? "border-sky-500 bg-sky-500/20 shadow-lg ring-2 ring-sky-300"
                  : "border-sky-400/80 bg-sky-500/10 hover:border-sky-500"
              }`}
              style={{
                left: `${(nameBox.x / designState.imageWidth) * 100}%`,
                top: `${(nameBox.y / designState.imageHeight) * 100}%`,
                width: `${(nameBox.width / designState.imageWidth) * 100}%`,
                height: `${(nameBox.height / designState.imageHeight) * 100}%`,
              }}
            >
              {/* Label Tag */}
              <span className="absolute -top-5 left-0 rounded bg-sky-600 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                Guest Name
              </span>

              {/* Simulated Name in Edit Mode */}
              <div
                className="flex h-full w-full items-center justify-center p-1 text-center font-semibold"
                style={{
                  color: designState.nameColor,
                  fontFamily: designState.nameFontFamily,
                  fontSize: `${Math.max(10, Math.round(designState.nameFontSize / scale))}px`,
                }}
              >
                <span
                  className={`truncate ${
                    designState.namePill ? "rounded-full px-2 py-0.5" : ""
                  }`}
                  style={{
                    backgroundColor: designState.namePill
                      ? designState.namePillColor
                      : "transparent",
                  }}
                >
                  {designState.nameTemplate.replace(/{name}/gi, "Aarav Sharma")}
                </span>
              </div>

              {/* Resize Corner Handles */}
              {(["tl", "tr", "bl", "br"] as const).map((handle) => (
                <div
                  key={handle}
                  onPointerDown={(e) =>
                    onPointerDown(e, "name", "resize", handle)
                  }
                  className={`absolute h-3 w-3 rounded-full border-2 border-white bg-sky-600 ${
                    handle === "tl"
                      ? "-left-1.5 -top-1.5 cursor-nwse-resize"
                      : handle === "tr"
                        ? "-right-1.5 -top-1.5 cursor-nesw-resize"
                        : handle === "bl"
                          ? "-bottom-1.5 -left-1.5 cursor-nesw-resize"
                          : "-bottom-1.5 -right-1.5 cursor-nwse-resize"
                  }`}
                />
              ))}
            </div>

            {/* 2. QR Code Box */}
            <div
              tabIndex={0}
              role="region"
              aria-label="QR code placement box. Square aspect ratio. Use arrow keys to reposition."
              onKeyDown={(e) => onBoxKeyDown(e, "qr")}
              onPointerDown={(e) => onPointerDown(e, "qr", "move")}
              className={`absolute z-20 cursor-move border-2 transition-shadow ${
                selectedBox === "qr"
                  ? "border-amber-500 bg-amber-500/20 shadow-lg ring-2 ring-amber-300"
                  : "border-amber-400/80 bg-amber-500/10 hover:border-amber-500"
              }`}
              style={{
                left: `${(qrBox.x / designState.imageWidth) * 100}%`,
                top: `${(qrBox.y / designState.imageHeight) * 100}%`,
                width: `${(qrBox.width / designState.imageWidth) * 100}%`,
                height: `${(qrBox.height / designState.imageHeight) * 100}%`,
              }}
            >
              {/* Label Tag */}
              <span className="absolute -top-5 left-0 rounded bg-amber-600 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                QR Code
              </span>

              {/* Simulated QR Pattern inside Box */}
              <div
                className={`flex h-full w-full items-center justify-center ${
                  designState.qrHasQuietZone
                    ? "rounded-md bg-white/90 p-1.5 shadow-sm"
                    : ""
                }`}
              >
                <div className="flex h-full w-full items-center justify-center rounded border border-dashed border-stone-600 bg-stone-100 text-stone-800">
                  <span className="text-[10px] font-bold">QR</span>
                </div>
              </div>

              {/* Resize Corner Handles */}
              {(["tl", "tr", "bl", "br"] as const).map((handle) => (
                <div
                  key={handle}
                  onPointerDown={(e) =>
                    onPointerDown(e, "qr", "resize", handle)
                  }
                  className={`absolute h-3 w-3 rounded-full border-2 border-white bg-amber-600 ${
                    handle === "tl"
                      ? "-left-1.5 -top-1.5 cursor-nwse-resize"
                      : handle === "tr"
                        ? "-right-1.5 -top-1.5 cursor-nesw-resize"
                        : handle === "bl"
                          ? "-bottom-1.5 -left-1.5 cursor-nesw-resize"
                          : "-bottom-1.5 -right-1.5 cursor-nwse-resize"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
