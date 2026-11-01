"use client";

import React from "react";
import type { CardStyle } from "@/lib/invitation";

interface CardActionButtonsProps {
  cardStyle: CardStyle;
  onDownloadCalendar: () => void;
  mapsUrl: string;
}

export default function CardActionButtons({
  cardStyle,
  onDownloadCalendar,
  mapsUrl,
}: CardActionButtonsProps) {
  return (
    <div className="my-3 flex flex-wrap items-center justify-center gap-2 print:hidden">
      <button
        type="button"
        onClick={onDownloadCalendar}
        className={
          cardStyle === "royal"
            ? "inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/70 bg-[#1A0307] px-3.5 py-1.5 text-xs font-semibold text-[#FAF6EE] shadow-sm transition-all hover:border-[#D4AF37] hover:bg-black focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            : cardStyle === "modern"
              ? "shadow-xs inline-flex items-center gap-1.5 rounded-full border border-[#E8DCC8] bg-[#FFFDF8] px-3.5 py-1.5 text-xs font-semibold text-[#2B1B14] transition-all hover:border-[#5B1A2B] hover:text-[#5B1A2B] focus:outline-none focus:ring-2 focus:ring-[#5B1A2B]"
              : "shadow-xs inline-flex items-center gap-1.5 rounded-full border border-rose-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#31102A] transition-all hover:border-rose-400 hover:bg-rose-50/50 focus:outline-none focus:ring-2 focus:ring-rose-700"
        }
      >
        <span aria-hidden="true">📅</span>
        <span>Save to calendar</span>
      </button>

      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={
          cardStyle === "royal"
            ? "inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/70 bg-[#1A0307] px-3.5 py-1.5 text-xs font-semibold text-[#FAF6EE] shadow-sm transition-all hover:border-[#D4AF37] hover:bg-black focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            : cardStyle === "modern"
              ? "shadow-xs inline-flex items-center gap-1.5 rounded-full border border-[#E8DCC8] bg-[#FFFDF8] px-3.5 py-1.5 text-xs font-semibold text-[#2B1B14] transition-all hover:border-[#5B1A2B] hover:text-[#5B1A2B] focus:outline-none focus:ring-2 focus:ring-[#5B1A2B]"
              : "shadow-xs inline-flex items-center gap-1.5 rounded-full border border-rose-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#31102A] transition-all hover:border-rose-400 hover:bg-rose-50/50 focus:outline-none focus:ring-2 focus:ring-rose-700"
        }
      >
        <span aria-hidden="true">🗺️</span>
        <span>Open map</span>
        <span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}
