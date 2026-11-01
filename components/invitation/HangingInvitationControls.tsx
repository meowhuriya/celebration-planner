"use client";

import React from "react";
import { type CardStyle } from "@/lib/invitation";
import {
  type SupportedLanguage,
  SUPPORTED_LANGUAGES,
} from "@/lib/languages";

const CARD_STYLES: Array<{ id: CardStyle; label: string; icon: string }> = [
  { id: "royal", label: "Royal", icon: "👑" },
  { id: "modern", label: "Modern", icon: "🏛️" },
  { id: "floral", label: "Floral", icon: "🌸" },
];

interface HangingInvitationControlsProps {
  cardStyle: CardStyle;
  onChangeStyle: (style: CardStyle) => void;
  selectedLang: SupportedLanguage;
  onChangeLang: (lang: SupportedLanguage) => void;
  onCopy: () => void;
  copied: boolean;
  onPrint: () => void;
  whatsappUrl: string;
  cardInviteUrl?: string;
}

export default function HangingInvitationControls({
  cardStyle,
  onChangeStyle,
  selectedLang,
  onChangeLang,
  onCopy,
  copied,
  onPrint,
  whatsappUrl,
  cardInviteUrl,
}: HangingInvitationControlsProps) {
  return (
    <div className="mt-4 w-full space-y-3 print:hidden">
      {/* Card Style Selector */}
      <div
        role="radiogroup"
        aria-label="Select card style"
        className="flex flex-wrap items-center justify-center gap-1.5"
      >
        <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A5A5A]">
          Style:
        </span>
        {CARD_STYLES.map((style) => {
          const isSelected = cardStyle === style.id;
          return (
            <button
              key={style.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onChangeStyle(style.id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                isSelected
                  ? "bg-[#111111] text-[#F7F7F7] shadow-sm ring-1 ring-[#111111]"
                  : "border border-stone-300 bg-white/90 text-stone-700 hover:bg-white"
              }`}
            >
              <span aria-hidden="true">{style.icon}</span>
              <span>{style.label}</span>
            </button>
          );
        })}
      </div>

      {/* Language Selector */}
      <div
        role="radiogroup"
        aria-label="Select invitation language"
        className="flex flex-wrap items-center justify-center gap-1.5"
      >
        <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A5A5A]">
          Language:
        </span>
        {SUPPORTED_LANGUAGES.map((lang) => {
          const isSelected = selectedLang === lang.code;
          return (
            <button
              key={lang.code}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onChangeLang(lang.code)}
              className={`rounded-full px-2.5 py-1 text-xs font-medium transition-all ${
                isSelected
                  ? "shadow-xs bg-[#111111] text-[#F7F7F7] ring-1 ring-[#111111]"
                  : "border border-stone-300 bg-white/90 text-stone-700 hover:bg-white"
              } ${lang.fontClass}`}
            >
              {lang.nativeLabel}
            </button>
          );
        })}
      </div>

      {/* Action Buttons: Copy, WhatsApp, Print, Test RSVP Page */}
      <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2 text-xs font-semibold text-[#F7F7F7] shadow-sm transition-all hover:bg-black focus:outline-none focus:ring-2 focus:ring-[#111111]"
          aria-label="Copy invite text"
        >
          {copied ? (
            <>
              <span aria-hidden="true">✓</span>
              <span>Copied!</span>
            </>
          ) : (
            <>
              <span aria-hidden="true">📋</span>
              <span>Copy invite text</span>
            </>
          )}
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#20ba5a] focus:outline-none focus:ring-2 focus:ring-emerald-500"
          aria-label="Share on WhatsApp"
        >
          <span aria-hidden="true">💬</span>
          <span>Share on WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={onPrint}
          className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-800 shadow-sm transition-all hover:bg-stone-50 focus:outline-none focus:ring-2 focus:ring-stone-400"
          aria-label="Print or save as PDF"
        >
          <span aria-hidden="true">🖨️</span>
          <span>Print / Save as PDF</span>
        </button>

        {cardInviteUrl && (
          <a
            href={cardInviteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#5B1A2B] bg-[#5B1A2B] px-4 py-2 text-xs font-semibold text-[#FBF6EE] shadow-sm transition-all hover:bg-[#3A0F1C] focus:outline-none focus:ring-2 focus:ring-[#5B1A2B]"
            aria-label="Preview and test guest RSVP invitation in new tab"
          >
            <span aria-hidden="true">💌</span>
            <span>Test RSVP Page ↗</span>
          </a>
        )}
      </div>
    </div>
  );
}
