"use client";

import React, { useState, useMemo } from "react";
import type { Guest } from "@/lib/seating";
import type { EventEssentials } from "@/lib/rsvp/types";
import { batchRenderGuests } from "@/lib/custom-design/render";
import type {
  ExportProgress,
  RenderedGuestCard,
} from "@/lib/custom-design/types";
import {
  DEFAULT_EVENT_ESSENTIALS,
  SAMPLE_GUESTS,
} from "@/lib/custom-design/constants";
import { shareOrDownloadCard } from "@/lib/custom-design/share";
import { useCustomDesignState } from "@/lib/hooks/useCustomDesignState";
import { useCustomCardPreview } from "@/lib/hooks/useCustomCardPreview";
import { CustomDesignHeader } from "./CustomDesignHeader";
import { CustomDesignPlacementCanvas } from "./CustomDesignPlacementCanvas";
import { CustomDesignTypographySidebar } from "./CustomDesignTypographySidebar";
import { CustomDesignBatchExport } from "./CustomDesignBatchExport";

interface CustomDesignEditorProps {
  guests?: Guest[];
  eventEssentials?: EventEssentials;
  siteUrl?: string;
  className?: string;
}

export default function CustomDesignEditor({
  guests: providedGuests = [],
  eventEssentials = DEFAULT_EVENT_ESSENTIALS,
  siteUrl = "http://localhost:3000",
  className = "",
}: CustomDesignEditorProps) {
  // Use provided guests or fallback to sample guests
  const effectiveGuests = useMemo(() => {
    return providedGuests.length > 0 ? providedGuests : SAMPLE_GUESTS;
  }, [providedGuests]);

  // Hook managing design state, indexedDB, and pointer/keyboard placement
  const {
    designState,
    selectedBox,
    setSelectedBox,
    isUploading,
    uploadError,
    storageNotice,
    snappedCenter,
    previewContainerRef,
    fileInputRef,
    persistDesign,
    handleFileUpload,
    handleRemoveDesign,
    updateBox,
    handleBoxKeyDown,
    getScaleFactor,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    qrCheck,
  } = useCustomDesignState();

  // Preview & View mode state
  const [viewMode, setViewMode] = useState<"edit" | "preview">("edit");
  const [previewGuestIndex, setPreviewGuestIndex] = useState<number>(0);

  // Hook generating reactive preview card
  const { previewCardDataUrl } = useCustomCardPreview({
    designState,
    viewMode,
    previewGuestIndex,
    effectiveGuests,
    eventEssentials,
    siteUrl,
  });

  // Export & Batch generation state
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportProgress, setExportProgress] = useState<ExportProgress | null>(
    null
  );
  const [renderedCards, setRenderedCards] = useState<RenderedGuestCard[]>([]);
  const [printLayout, setPrintLayout] = useState<"single" | "four">("single");
  const [shareAnnouncement, setShareAnnouncement] = useState<string>("");

  // Batch Export All Guests
  const handleBatchExport = async () => {
    if (!designState) return;

    setIsExporting(true);
    setExportProgress({
      current: 0,
      total: effectiveGuests.length,
      percentage: 0,
      isComplete: false,
    });

    try {
      const cards = await batchRenderGuests(
        effectiveGuests,
        designState,
        eventEssentials,
        siteUrl,
        (progress) => {
          setExportProgress(progress);
        }
      );

      setRenderedCards(cards);
      setIsExporting(false);
    } catch {
      setIsExporting(false);
    }
  };

  return (
    <div
      className={`rounded-3xl border border-[#E8DCC8] bg-[#FFFDF8] p-5 shadow-sm sm:p-7 ${className}`}
      aria-label="Custom invitation card designer"
    >
      {/* Header, Canva external link, and Dropzone */}
      <CustomDesignHeader
        designState={designState}
        fileInputRef={fileInputRef}
        isUploading={isUploading}
        onFileUpload={handleFileUpload}
        storageNotice={storageNotice}
        uploadError={uploadError}
      />

      {/* Share Announcement */}
      {shareAnnouncement && (
        <div role="status" className="sr-only">
          {shareAnnouncement}
        </div>
      )}

      {/* Active Design Editor Workspace */}
      {designState && (
        <div className="mt-6 space-y-6">
          {/* Subheader Toolbar: Mode Switch (Edit vs Preview) & Remove */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8DCC8] pb-4 print:hidden">
            <div
              role="tablist"
              aria-label="Editor view mode"
              className="inline-flex rounded-full border border-[#E8DCC8] bg-[#FBF6EE] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "edit"}
                onClick={() => setViewMode("edit")}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  viewMode === "edit"
                    ? "bg-[#5B1A2B] text-[#FBF6EE] shadow-sm"
                    : "text-[#6B5848] hover:text-[#2B1B14]"
                }`}
              >
                1. Box Placement
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "preview"}
                onClick={() => setViewMode("preview")}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  viewMode === "preview"
                    ? "bg-[#5B1A2B] text-[#FBF6EE] shadow-sm"
                    : "text-[#6B5848] hover:text-[#2B1B14]"
                }`}
              >
                2. Live Preview
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-[#6B5848]">
                {designState.originalFileName} ({designState.imageWidth} ×{" "}
                {designState.imageHeight} px)
              </span>
              <button
                type="button"
                onClick={handleRemoveDesign}
                className="text-xs text-rose-700 underline hover:text-rose-900"
              >
                Remove card
              </button>
            </div>
          </div>

          {/* Placement Canvas & Controls */}
          <div className="grid gap-8 lg:grid-cols-12 print:hidden">
            <div className="lg:col-span-7">
              <CustomDesignPlacementCanvas
                designState={designState}
                viewMode={viewMode}
                previewCardDataUrl={previewCardDataUrl}
                previewGuestIndex={previewGuestIndex}
                effectiveGuests={effectiveGuests}
                selectedBox={selectedBox}
                snappedCenter={snappedCenter}
                previewContainerRef={previewContainerRef}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerDown={handlePointerDown}
                onBoxKeyDown={handleBoxKeyDown}
                getScaleFactor={getScaleFactor}
                onChangePreviewGuestIndex={setPreviewGuestIndex}
              />
            </div>

            <CustomDesignTypographySidebar
              selectedBox={selectedBox}
              setSelectedBox={setSelectedBox}
              designState={designState}
              persistDesign={persistDesign}
              updateBox={updateBox}
              qrCheck={qrCheck}
            />
          </div>

          {/* Export & Print Section */}
          <CustomDesignBatchExport
            effectiveGuests={effectiveGuests}
            isExporting={isExporting}
            exportProgress={exportProgress}
            renderedCards={renderedCards}
            printLayout={printLayout}
            setPrintLayout={setPrintLayout}
            onBatchExport={handleBatchExport}
            onPrintAll={() => window.print()}
            onShareCard={(card) => shareOrDownloadCard(card, setShareAnnouncement)}
          />

          {/* Privacy Note */}
          <div className="mt-6 rounded-2xl border border-[#E8DCC8] bg-[#FBF6EE] p-4 text-xs leading-relaxed text-[#6B5848] print:hidden">
            <span className="font-semibold text-[#2B1B14]">
              Privacy &amp; Guest Page Note:{" "}
            </span>
            Your custom card design is saved locally on your device for
            generating print &amp; download invitations. When guests scan their
            personal QR code or open their link, the guest RSVP page displays
            your event details styled with the event palette and the RSVP form
            (custom image files cannot be transmitted without a central server).
          </div>
        </div>
      )}
    </div>
  );
}
