"use client";

import type { Guest } from "@/lib/seating";
import type { ExportProgress, RenderedGuestCard } from "@/lib/custom-design/types";
import { sanitizeGuestName } from "@/lib/custom-design/placement";
import { downloadDataUrl } from "@/lib/dom";

interface CustomDesignBatchExportProps {
  effectiveGuests: Guest[];
  isExporting: boolean;
  exportProgress: ExportProgress | null;
  renderedCards: RenderedGuestCard[];
  printLayout: "single" | "four";
  setPrintLayout: (layout: "single" | "four") => void;
  onBatchExport: () => void;
  onPrintAll: () => void;
  onShareCard: (card: RenderedGuestCard) => void;
}

export function CustomDesignBatchExport({
  effectiveGuests,
  isExporting,
  exportProgress,
  renderedCards,
  printLayout,
  setPrintLayout,
  onBatchExport,
  onPrintAll,
  onShareCard,
}: CustomDesignBatchExportProps) {
  // Download Single Guest Card using shared downloadDataUrl helper
  const handleDownloadSingle = (card: RenderedGuestCard) => {
    const filename = `Invite-${sanitizeGuestName(card.guest.name).replace(/\s+/g, "-")}.png`;
    downloadDataUrl(card.dataUrl, filename);
  };

  return (
    <>
      <div className="mt-8 border-t border-[#E8DCC8] pt-6 print:hidden">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-serif text-xl font-normal text-[#2B1B14]">
              Export &amp; Print Invitations
            </h3>
            <p className="text-xs text-[#6B5848]">
              Generate personalized cards for all {effectiveGuests.length} guests.
              All processing happens in your browser — zero files are uploaded to
              any server.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onBatchExport}
              disabled={isExporting}
              className="inline-flex items-center gap-2 rounded-full bg-[#5B1A2B] px-5 py-2.5 text-xs font-semibold text-[#FBF6EE] shadow-sm transition-all hover:bg-[#3A0F1C] focus:outline-none focus:ring-2 focus:ring-[#5B1A2B] disabled:opacity-50"
            >
              {isExporting ? (
                <>
                  <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#FBF6EE] border-t-transparent" />
                  <span>
                    Processing ({exportProgress?.percentage || 0}%)...
                  </span>
                </>
              ) : (
                <>
                  <span>Generate all {effectiveGuests.length} cards</span>
                  <span aria-hidden="true">→</span>
                </>
              )}
            </button>

            {renderedCards.length > 0 && (
              <button
                type="button"
                onClick={onPrintAll}
                className="shadow-xs inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#2B1B14] hover:bg-stone-50 focus:outline-none focus:ring-2 focus:ring-stone-400"
              >
                <span>🖨️ Print all</span>
              </button>
            )}
          </div>
        </div>

        {/* Non-blocking Progress Bar */}
        {isExporting && exportProgress && (
          <div className="mt-4 space-y-1.5">
            <div className="flex justify-between text-xs text-[#6B5848]">
              <span>
                Processing guest cards: {exportProgress.current} /{" "}
                {exportProgress.total}
              </span>
              <span className="font-semibold">
                {exportProgress.percentage}%
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#E8DCC8]">
              <div
                className="h-full bg-[#5B1A2B] transition-all duration-150"
                style={{ width: `${exportProgress.percentage}%` }}
              />
            </div>
          </div>
        )}

        {/* Generated Cards Gallery & Action Rows */}
        {renderedCards.length > 0 && (
          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#2B1B14]">
                {renderedCards.length} Cards Generated:
              </span>

              {/* Print Layout Switcher */}
              <div className="flex items-center gap-2 text-xs text-[#6B5848]">
                <span>Print Layout:</span>
                <label className="inline-flex items-center gap-1">
                  <input
                    type="radio"
                    name="printLayout"
                    checked={printLayout === "single"}
                    onChange={() => setPrintLayout("single")}
                    className="accent-[#5B1A2B]"
                  />
                  <span>1 per page</span>
                </label>
                <label className="inline-flex items-center gap-1">
                  <input
                    type="radio"
                    name="printLayout"
                    checked={printLayout === "four"}
                    onChange={() => setPrintLayout("four")}
                    className="accent-[#5B1A2B]"
                  />
                  <span>4 per page</span>
                </label>
              </div>
            </div>

            {/* Cards Grid */}
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {renderedCards.slice(0, 12).map((card) => (
                <div
                  key={card.guest.id}
                  className="shadow-xs flex flex-col rounded-2xl border border-[#E8DCC8] bg-white p-3"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-stone-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={card.dataUrl}
                      alt={`Invitation for ${card.guest.name}`}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between">
                    <span className="truncate text-xs font-semibold text-[#2B1B14]">
                      {card.guest.name}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleDownloadSingle(card)}
                        className="rounded-lg border border-[#E8DCC8] p-1.5 text-xs text-[#2B1B14] hover:bg-stone-50"
                        title="Download PNG"
                        aria-label={`Download PNG for ${card.guest.name}`}
                      >
                        ⬇️
                      </button>
                      <button
                        type="button"
                        onClick={() => onShareCard(card)}
                        className="rounded-lg border border-[#E8DCC8] p-1.5 text-xs text-[#2B1B14] hover:bg-stone-50"
                        title="Share Invitation"
                        aria-label={`Share invitation for ${card.guest.name}`}
                      >
                        ↗️
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {renderedCards.length > 12 && (
              <p className="text-center text-xs text-[#6B5848]">
                Showing 12 of {renderedCards.length} cards. Click
                &ldquo;Print all&rdquo; to print or save the complete set as PDF.
              </p>
            )}
          </div>
        )}
      </div>

      {/* ── PRINT-ONLY LAYOUT ── */}
      {renderedCards.length > 0 && (
        <div className="hidden print:block">
          {printLayout === "single" ? (
            // 1 card per page
            renderedCards.map((card) => (
              <div
                key={`print-${card.guest.id}`}
                className="page-break-always flex h-screen w-screen flex-col items-center justify-center p-8"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={card.dataUrl}
                  alt={`Invitation for ${card.guest.name}`}
                  className="max-h-[90vh] max-w-[90vw] object-contain"
                />
              </div>
            ))
          ) : (
            // 4 cards per page in a 2x2 grid
            <div className="grid grid-cols-2 gap-4 p-4">
              {renderedCards.map((card, i) => (
                <div
                  key={`print-grid-${card.guest.id}`}
                  className={`flex items-center justify-center p-2 ${
                    (i + 1) % 4 === 0 ? "page-break-always" : ""
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.dataUrl}
                    alt={`Invitation for ${card.guest.name}`}
                    className="max-h-[44vh] max-w-full object-contain"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}
