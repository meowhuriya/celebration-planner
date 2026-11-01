"use client";

import React, {
  type RefObject,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import type { RopeState } from "@/lib/physics/rope";
import type { InviteCardData, CardStyle } from "@/lib/invitation";
import type { SupportedLanguage } from "@/lib/languages";
import type { EventPalette } from "@/lib/schemas";
import DesignerCard from "@/components/invitation/DesignerCard";
import HangingStageRopeSvg from "@/components/invitation/HangingStageRopeSvg";

interface HangingStageCardProps {
  containerRef: RefObject<HTMLDivElement | null>;
  cardRef: RefObject<HTMLDivElement | null>;
  stageHeight: number;
  handleKeyDown: (e: KeyboardEvent<HTMLDivElement>) => void;
  initialAnchorX: number;
  restingY: number;
  prefersReducedMotion: boolean;
  rope: RopeState;
  handlePointerDown: (e: ReactPointerEvent<HTMLDivElement>) => void;
  handlePointerMove: (e: ReactPointerEvent<HTMLDivElement>) => void;
  handlePointerUp: (e: ReactPointerEvent<HTMLDivElement>) => void;
  cardData: InviteCardData;
  cardStyle: CardStyle;
  selectedLang: SupportedLanguage;
  palette?: EventPalette | null;
  cardInviteUrl: string;
}

export default function HangingStageCard({
  containerRef,
  cardRef,
  stageHeight,
  handleKeyDown,
  initialAnchorX,
  restingY,
  prefersReducedMotion,
  rope,
  handlePointerDown,
  handlePointerMove,
  handlePointerUp,
  cardData,
  cardStyle,
  selectedLang,
  palette,
  cardInviteUrl,
}: HangingStageCardProps) {
  return (
    <div
      ref={containerRef}
      role="region"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Interactive digital invitation card (drag with pointer or use arrow keys to swing)"
      className="relative w-full overflow-visible rounded-3xl border-0 bg-transparent shadow-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-4"
      style={{
        height: stageHeight,
        touchAction: "none",
      }}
    >
      <HangingStageRopeSvg
        initialAnchorX={initialAnchorX}
        restingY={restingY}
        prefersReducedMotion={prefersReducedMotion}
        rope={rope}
      />

      {/* Hanging Card Element */}
      <div
        ref={cardRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          transformOrigin: "50% 0px",
          transform: prefersReducedMotion
            ? `translate3d(${initialAnchorX}px, ${restingY}px, 0) translate(-50%, 0) rotate(0deg)`
            : undefined,
          touchAction: "none",
          userSelect: "none",
          WebkitUserSelect: "none",
        }}
        className="hanging-card-print-target group w-[310px] cursor-grab border-0 bg-transparent shadow-none focus:outline-none active:cursor-grabbing sm:w-[330px]"
      >
        {/* Punched Hanging Ring at top-center */}
        <div
          className="pointer-events-none absolute -top-1.5 left-1/2 z-30 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-stone-800 bg-[#D4AF37] shadow-sm print:hidden"
          aria-hidden="true"
        />

        {/* Designer Card Content */}
        <DesignerCard
          data={cardData}
          cardStyle={cardStyle}
          selectedLang={selectedLang}
          palette={palette}
          defaultHostText="You are invited"
          inviteUrl={cardInviteUrl}
        />
      </div>
    </div>
  );
}
