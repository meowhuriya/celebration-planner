"use client";

import type { RefObject } from "react";
import type { CustomDesignState } from "@/lib/custom-design/types";

interface CustomDesignHeaderProps {
  designState: CustomDesignState | null;
  fileInputRef: RefObject<HTMLInputElement | null>;
  isUploading: boolean;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  storageNotice: string;
  uploadError: string;
}

export function CustomDesignHeader({
  designState,
  fileInputRef,
  isUploading,
  onFileUpload,
  storageNotice,
  uploadError,
}: CustomDesignHeaderProps) {
  return (
    <>
      {/* ── HEADER & UPLOAD SECTION ── */}
      <div className="flex flex-col gap-4 border-b border-[#E8DCC8] pb-5 sm:flex-row sm:items-center sm:justify-between print:hidden">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C9A24B]">
              Custom Invitation
            </span>
            <span className="rounded-full bg-[#E07A1F]/15 px-2 py-0.5 text-[10px] font-bold text-[#E07A1F]">
              Client-Only
            </span>
          </div>
          <h2 className="mt-1 font-serif text-2xl font-normal text-[#2B1B14] sm:text-3xl">
            Use your <span className="italic text-[#5B1A2B]">own design</span>
          </h2>
          <p className="mt-1 text-xs text-[#6B5848]">
            Upload any Canva, Photoshop, or hand-crafted card. Place the guest
            name and personal RSVP QR code anywhere.
          </p>
        </div>

        {/* Canva External Link & Upload Actions */}
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href="https://www.canva.com"
            target="_blank"
            rel="noopener noreferrer"
            className="shadow-xs inline-flex items-center gap-1.5 rounded-full border border-[#E8DCC8] bg-white px-3.5 py-2 text-xs font-medium text-[#2B1B14] transition-colors hover:border-[#5B1A2B] hover:text-[#5B1A2B] focus:outline-none focus:ring-2 focus:ring-[#5B1A2B]"
            title="Open Canva in a new tab to create or download your invitation template"
          >
            <span>Design in Canva</span>
            <span aria-hidden="true">↗</span>
          </a>

          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#5B1A2B] px-4 py-2 text-xs font-semibold text-[#FBF6EE] shadow-sm transition-all focus-within:ring-2 focus-within:ring-[#5B1A2B] focus-within:ring-offset-2 hover:bg-[#3A0F1C]">
            <span>
              {designState
                ? "Replace card"
                : "Upload your card (PNG, JPG, or WebP)"}
            </span>
            <input
              ref={fileInputRef}
              type="file"
              accept=".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp"
              onChange={onFileUpload}
              className="sr-only"
              disabled={isUploading}
            />
          </label>
        </div>
      </div>

      {/* Helpful Canva Tip Box */}
      <div className="mt-3 flex items-start gap-2 rounded-xl bg-[#FBF6EE] p-3 text-[11px] text-[#6B5848] print:hidden">
        <span className="text-base leading-none" aria-hidden="true">
          💡
        </span>
        <div>
          <span className="font-semibold text-[#2B1B14]">Canva Tip: </span>
          In Canva choose{" "}
          <span className="font-medium text-[#5B1A2B]">
            Share → Download → PNG
          </span>
          , then upload your exported card here.
        </div>
      </div>

      {/* Storage Notification (IndexedDB vs Memory) */}
      {storageNotice && (
        <div
          role="status"
          className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-2.5 text-xs text-amber-800 print:hidden"
        >
          ℹ️ {storageNotice}
        </div>
      )}

      {/* Upload Error Banner */}
      {uploadError && (
        <div
          role="alert"
          className="mt-3 rounded-xl border border-rose-300 bg-rose-50 p-3 text-xs text-rose-800 print:hidden"
        >
          <span className="font-bold">Upload Error: </span>
          {uploadError}
        </div>
      )}

      {/* Empty State when no design uploaded */}
      {!designState && (
        <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#E8DCC8] p-10 text-center print:hidden">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#5B1A2B]/10 text-2xl text-[#5B1A2B]">
            🖼️
          </div>
          <h3 className="mt-3 font-serif text-xl font-normal text-[#2B1B14]">
            No custom invitation uploaded yet
          </h3>
          <p className="mt-1 max-w-md text-xs leading-relaxed text-[#6B5848]">
            Create an invitation in Canva or your favorite design software,
            export as a PNG or JPG, and upload it above. We will position the
            guest names and personal RSVP QR codes seamlessly onto your artwork.
          </p>
        </div>
      )}
    </>
  );
}
