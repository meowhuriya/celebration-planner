"use client";

import React from "react";
import type { CardStyle, ParsedInviteDate } from "@/lib/invitation";

interface CardDateBlockProps {
  cardStyle: CardStyle;
  parsedDate: ParsedInviteDate;
  city?: string;
  dateDayColor: string;
  dateSubColor: string;
}

export default function CardDateBlock({
  cardStyle,
  parsedDate,
  city,
  dateDayColor,
  dateSubColor,
}: CardDateBlockProps) {
  return (
    <div
      className={`shadow-xs my-3.5 rounded-xl border p-3 text-left backdrop-blur-md sm:p-3.5 ${
        cardStyle === "royal"
          ? "border-[#D4AF37]/35 bg-black/50"
          : cardStyle === "modern"
            ? "border-[#E7E2D9] bg-white/95"
            : "border-rose-200/80 bg-white/95"
      }`}
    >
      <div className="flex items-center gap-3">
        {/* Huge Day Number */}
        <div
          className="shrink-0 font-serif text-4xl font-normal leading-none sm:text-5xl"
          style={{ color: dateDayColor }}
          suppressHydrationWarning
        >
          {parsedDate.dayNumber}
        </div>

        {/* Month, Year, and Day of Week */}
        <div
          className="flex flex-col justify-center border-l pl-3 leading-tight"
          style={{
            borderColor:
              cardStyle === "royal"
                ? "rgba(212,175,55,0.35)"
                : "rgba(0,0,0,0.15)",
          }}
        >
          <span
            className="text-xs font-bold uppercase tracking-[0.16em]"
            style={{ color: dateSubColor }}
            suppressHydrationWarning
          >
            {parsedDate.monthName} {parsedDate.yearNumber}
          </span>
          <span
            className="mt-0.5 text-[11px] font-semibold"
            style={{
              color:
                cardStyle === "royal"
                  ? "#FAF6EE"
                  : cardStyle === "modern"
                    ? "#292524"
                    : "#334155",
            }}
            suppressHydrationWarning
          >
            {parsedDate.weekdayName || "Celebration Day"}
          </span>
        </div>
      </div>

      {/* Time & City */}
      <div
        className="mt-2.5 flex flex-wrap items-center justify-between gap-1 border-t pt-2 text-[11px] font-semibold"
        style={{
          borderColor:
            cardStyle === "royal"
              ? "rgba(212,175,55,0.25)"
              : "rgba(0,0,0,0.1)",
          color:
            cardStyle === "royal"
              ? "#FAF6EE"
              : cardStyle === "modern"
                ? "#292524"
                : "#334155",
        }}
      >
        <span>
          <span aria-hidden="true">⏰ </span>
          <span>7:00 PM onwards</span>
        </span>
        <span>
          <span aria-hidden="true">📍 </span>
          <span>{city || "Venue City"}</span>
        </span>
      </div>
    </div>
  );
}
