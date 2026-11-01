"use client";

import React from "react";

export type InvitationMode = "designer" | "custom" | "studio";

interface InvitationModeTabsProps {
  invitationMode: InvitationMode;
  onChangeMode: (mode: InvitationMode) => void;
}

export default function InvitationModeTabs({
  invitationMode,
  onChangeMode,
}: InvitationModeTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Invitation design mode"
      className="mx-auto mb-5 flex flex-wrap items-center justify-center gap-1 rounded-full border border-[#E8DCC8] bg-[#FBF6EE] p-1 print:hidden"
    >
      <button
        type="button"
        role="tab"
        aria-selected={invitationMode === "designer"}
        onClick={() => onChangeMode("designer")}
        className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
          invitationMode === "designer"
            ? "bg-[#5B1A2B] text-[#FBF6EE] shadow-sm"
            : "text-[#6B5848] hover:text-[#2B1B14]"
        }`}
      >
        <span>👑 Designer Card</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={invitationMode === "custom"}
        onClick={() => onChangeMode("custom")}
        className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
          invitationMode === "custom"
            ? "bg-[#5B1A2B] text-[#FBF6EE] shadow-sm"
            : "text-[#6B5848] hover:text-[#2B1B14]"
        }`}
      >
        <span>🖼️ Use my own design</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={invitationMode === "studio"}
        onClick={() => onChangeMode("studio")}
        className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
          invitationMode === "studio"
            ? "bg-[#5B1A2B] text-[#FBF6EE] shadow-sm"
            : "text-[#6B5848] hover:text-[#2B1B14]"
        }`}
      >
        <span>🎨 Card Studio</span>
      </button>
    </div>
  );
}
