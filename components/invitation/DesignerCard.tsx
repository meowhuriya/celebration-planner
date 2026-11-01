"use client";

import React, { useId, useState, useEffect } from "react";
import {
  type InviteCardData,
  type CardStyle,
  getCardStyleConfig,
  parseInviteDate,
  formatEventHeadline,
  buildIcsCalendar,
  triggerIcsDownload,
  getGoogleMapsUrl,
} from "@/lib/invitation";
import {
  type SupportedLanguage,
  SUPPORTED_LANGUAGES,
  getTranslations,
} from "@/lib/languages";
import { getHostFontSizeClass } from "@/lib/physics/rope";
import type { EventPalette } from "@/lib/schemas";
import { generateQrDataUrl } from "@/lib/rsvp/qr";
import { CardDivider, QrPlaceholder } from "@/components/invitation/CardDivider";
import CardDateBlock from "@/components/invitation/CardDateBlock";
import CardPillsRow from "@/components/invitation/CardPillsRow";
import CardDecorativeBorders from "@/components/invitation/CardDecorativeBorders";

export interface DesignerCardProps {
  data: InviteCardData;
  cardStyle?: CardStyle;
  selectedLang?: SupportedLanguage;
  palette?: EventPalette | null;
  className?: string;
  isPrintView?: boolean;
  defaultHostText?: string;
  showActions?: boolean;
  inviteUrl?: string;
}

export default function DesignerCard({
  data,
  cardStyle = "royal",
  selectedLang = "en",
  palette,
  className = "",
  isPrintView = false,
  defaultHostText,
  showActions = true,
  inviteUrl,
}: DesignerCardProps) {
  const grainFilterId = useId();
  const [qrDataUrl, setQrDataUrl] = useState<string>("");

  useEffect(() => {
    let isMounted = true;
    if (inviteUrl) {
      generateQrDataUrl(inviteUrl, 4, 1)
        .then((url) => {
          if (isMounted) setQrDataUrl(url);
        })
        .catch(() => {});
    }
    return () => {
      isMounted = false;
    };
  }, [inviteUrl]);

  const config = getCardStyleConfig(
    cardStyle,
    data.eventType,
    data.cultureOrTradition,
    palette
  );

  const t = getTranslations(selectedLang);
  const currentLangConfig =
    SUPPORTED_LANGUAGES.find((l) => l.code === selectedLang) ??
    SUPPORTED_LANGUAGES[0];

  const parsedDate = parseInviteDate(data.eventDate);
  const headline = formatEventHeadline(data.eventType, data.cultureOrTradition);
  const mapsUrl = getGoogleMapsUrl(data.venueName, data.city);

  const hasCustomHost = Boolean(data.hostName?.trim());
  const hostDisplay = hasCustomHost
    ? data.hostName!.trim()
    : (defaultHostText ??
      (selectedLang === "en" ? "You Are Invited" : t.youreInvited));

  const hostFontSize = getHostFontSizeClass(hostDisplay);

  const handleDownloadCalendar = () => {
    const icsContent = buildIcsCalendar({
      title: headline,
      eventDate: data.eventDate || "",
      venueName: data.venueName,
      city: data.city,
      hostName: data.hostName,
      dressCode: data.dressCode,
      theme: data.vibeOrTheme || data.cultureOrTradition,
    });
    const filename = `${headline.toLowerCase().replace(/[^a-z0-9]/g, "-")}-invitation`;
    triggerIcsDownload(filename, icsContent);
  };

  // Card shape radii
  const isRoyal =
    cardStyle === "royal" ||
    (!cardStyle && data.eventType?.toLowerCase() === "wedding");
  const isBirthday =
    !isRoyal &&
    (data.eventType?.toLowerCase() === "birthday" ||
      config.variant === "birthday");
  const isCommunity = config.variant === "community";

  const outerShapeClass = isRoyal
    ? "rounded-t-[88px] sm:rounded-t-[100px] rounded-b-2xl sm:rounded-b-3xl"
    : isBirthday
      ? "rounded-[32px] sm:rounded-[36px]"
      : "rounded-2xl sm:rounded-3xl";

  const vellumShapeClass = isRoyal
    ? "rounded-t-[72px] sm:rounded-t-[84px] rounded-b-xl"
    : isBirthday
      ? "rounded-2xl"
      : "rounded-xl";

  return (
    <div
      data-testid="designer-card-wrapper"
      className={`relative mx-auto w-full max-w-[340px] select-none border-0 bg-transparent shadow-none transition-transform duration-300 sm:max-w-[360px] ${className}`}
      style={{
        filter: isPrintView
          ? "none"
          : "drop-shadow(0 12px 22px rgba(0, 0, 0, 0.12))",
      }}
      dir={currentLangConfig.dir}
      lang={currentLangConfig.code}
    >
      {/* Layer 1: Subtle Back Layer */}
      {!isPrintView && (
        <div
          data-testid="card-back-layer"
          className={`absolute inset-0 ${outerShapeClass} pointer-events-none transition-transform duration-300`}
          style={{
            transform: "translate3d(6px, 6px, 0) rotate(1.5deg)",
            background: config.backLayerBg,
            border: config.backLayerBorder,
            zIndex: 0,
          }}
          aria-hidden="true"
        />
      )}

      {/* Layer 2: Main Outer Card */}
      <div
        data-testid="designer-card-front"
        className={`relative z-10 overflow-hidden ${outerShapeClass} ${config.cardBorder} shadow-none transition-all duration-300`}
        style={{ background: config.cardBg }}
      >
        {/* Subtle Paper Grain Filter (6% opacity) */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06] mix-blend-overlay"
          aria-hidden="true"
        >
          <filter id={`grain-${grainFilterId}`}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
            />
          </filter>
          <rect
            width="100%"
            height="100%"
            filter={`url(#grain-${grainFilterId})`}
          />
        </svg>

        <CardDecorativeBorders
          isBirthday={isBirthday}
          isCommunity={isCommunity}
        />

        {/* Layer 3: Inner Frosted Vellum Panel */}
        <div
          className={`relative z-10 m-3 p-5 sm:m-4 sm:p-6 ${vellumShapeClass} ${config.vellumBg} ${config.vellumBorder} ${config.vellumBackdrop} border text-center transition-all duration-300`}
        >
          {/* Header Tag / Spaced Caps */}
          <div className="mb-2 flex items-center justify-center gap-2">
            <span
              className="text-[10px] font-semibold uppercase tracking-[0.25em]"
              style={{ color: config.labelTextColor }}
            >
              {selectedLang === "en"
                ? "YOU'RE INVITED"
                : t.youreInvited.toUpperCase()}
            </span>
          </div>

          {/* Host Name in Display Serif */}
          <div className="my-2.5">
            <h3
              className={`font-serif font-normal leading-tight tracking-tight transition-all duration-300 ${hostFontSize} ${
                config.useGoldFoil ? "gold-foil-text gold-foil-shine" : ""
              }`}
              style={{
                color: config.useGoldFoil ? undefined : config.hostTextColor,
              }}
            >
              {hostDisplay.includes(" & ") ? (
                <>
                  <span className="sr-only">{hostDisplay}</span>
                  <span aria-hidden="true">
                    {hostDisplay.split(" & ")[0]}{" "}
                    <span className="font-serif font-normal italic">&amp;</span>{" "}
                    {hostDisplay.split(" & ").slice(1).join(" & ")}
                  </span>
                </>
              ) : (
                hostDisplay
              )}
            </h3>
          </div>

          {/* Boilerplate text */}
          <p
            className="my-1 text-xs font-normal leading-relaxed"
            style={{ color: config.bodyTextColor }}
          >
            {hasCustomHost
              ? selectedLang === "en"
                ? "invites you to celebrate"
                : t.invitesYouToCelebrate
              : selectedLang === "en"
                ? "to join the celebration of"
                : t.joinCelebration}
          </p>

          {/* Event Title */}
          <p
            className="mt-1 font-serif text-lg font-normal tracking-tight sm:text-xl"
            style={{ color: config.headlineTextColor }}
          >
            {headline}
          </p>

          <CardDivider color={config.dividerColor} />

          <CardDateBlock
            cardStyle={cardStyle}
            parsedDate={parsedDate}
            city={data.city}
            dateDayColor={config.dateDayColor}
            dateSubColor={config.dateSubColor}
          />

          <CardPillsRow
            data={data}
            pillBg={config.pillBg}
            pillText={config.pillText}
            pillBorder={config.pillBorder}
          />

          {/* Action Links: Save to Calendar & Open Map */}
          {showActions && !isPrintView && (
            <div className="my-3 flex flex-wrap items-center justify-center gap-2 print:hidden">
              <button
                type="button"
                onClick={handleDownloadCalendar}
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
          )}

          {/* Reserved QR Area: Real scannable & clickable QR code */}
          <div className="flex flex-col items-center justify-center pt-1 print:hidden">
            {inviteUrl && qrDataUrl ? (
              <a
                href={inviteUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Scan with phone or click to open RSVP invitation"
                className="group flex flex-col items-center rounded-xl p-1 transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#5B1A2B]"
              >
                <div className="shadow-2xs rounded-lg border border-stone-300/80 bg-white p-1.5 transition-shadow group-hover:shadow-md">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={qrDataUrl}
                    alt=""
                    aria-hidden="true"
                    className="h-12 w-12 object-contain"
                  />
                </div>
                <span
                  className="mt-1 flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.18em]"
                  style={{
                    color:
                      cardStyle === "royal"
                        ? "#E6CA85"
                        : cardStyle === "modern"
                          ? "#6B5848"
                          : "#475569",
                  }}
                >
                  <span>Scan or Click to RSVP</span>
                  <span aria-hidden="true" className="text-[9px]">
                    ↗
                  </span>
                </span>
              </a>
            ) : (
              <QrPlaceholder
                color={config.dividerColor}
                labelColor={
                  cardStyle === "royal"
                    ? "#E6CA85"
                    : cardStyle === "modern"
                      ? "#6B5848"
                      : "#475569"
                }
              />
            )}
          </div>

          {/* Warm Closing Note */}
          <p
            className="mb-1 mt-3.5 font-serif text-xs italic leading-snug"
            style={{ color: config.bodyTextColor }}
          >
            &ldquo;{t.wouldLoveToHaveYou}&rdquo;
          </p>
        </div>
      </div>
    </div>
  );
}
