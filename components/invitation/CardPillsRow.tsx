"use client";

import React from "react";
import type { InviteCardData } from "@/lib/invitation";

interface CardPillsRowProps {
  data: InviteCardData;
  pillBg: string;
  pillText: string;
  pillBorder: string;
}

export default function CardPillsRow({
  data,
  pillBg,
  pillText,
  pillBorder,
}: CardPillsRowProps) {
  if (
    !data.cultureOrTradition &&
    !data.vibeOrTheme &&
    !data.venueName &&
    !data.dressCode
  ) {
    return null;
  }

  return (
    <div className="my-3 flex flex-wrap items-center justify-center gap-1.5 px-0.5">
      {data.cultureOrTradition && (
        <span
          data-testid="pill-tradition"
          className="shadow-2xs inline-flex max-w-[280px] items-center justify-center break-words rounded-full px-3 py-1 text-center text-[10px] font-semibold leading-tight tracking-wide"
          style={{
            backgroundColor: pillBg,
            color: pillText,
            border: `1px solid ${pillBorder}`,
          }}
        >
          <span className="line-clamp-2">{data.cultureOrTradition}</span>
        </span>
      )}
      {data.vibeOrTheme && (
        <span
          data-testid="pill-theme"
          className="shadow-2xs inline-flex max-w-[280px] items-center justify-center break-words rounded-full px-3 py-1 text-center text-[10px] font-semibold leading-tight tracking-wide"
          style={{
            backgroundColor: pillBg,
            color: pillText,
            border: `1px solid ${pillBorder}`,
          }}
        >
          <span className="line-clamp-2">{data.vibeOrTheme}</span>
        </span>
      )}
      {data.venueName && (
        <span
          data-testid="pill-venue"
          className="shadow-2xs inline-flex max-w-[280px] items-center justify-center gap-1 break-words rounded-full px-3 py-1 text-center text-[10px] font-semibold leading-tight tracking-wide"
          style={{
            backgroundColor: pillBg,
            color: pillText,
            border: `1px solid ${pillBorder}`,
          }}
        >
          <span aria-hidden="true">🏛️</span>
          <span className="line-clamp-2">{data.venueName}</span>
        </span>
      )}
      {data.dressCode && (
        <span
          data-testid="pill-dresscode"
          className="shadow-2xs inline-flex max-w-[280px] items-center justify-center gap-1 break-words rounded-full px-3 py-1 text-center text-[10px] font-semibold leading-tight tracking-wide"
          style={{
            backgroundColor: pillBg,
            color: pillText,
            border: `1px solid ${pillBorder}`,
          }}
        >
          <span aria-hidden="true">👔</span>
          <span className="line-clamp-2">
            <span>Dress code: </span>
            <span className="font-semibold">{data.dressCode}</span>
          </span>
        </span>
      )}
    </div>
  );
}
