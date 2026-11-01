"use client";

import {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from "react";
import type { EventInput, EventPalette } from "@/lib/schemas";
import { type InviteCardData, type CardStyle } from "@/lib/invitation";
import {
  type SupportedLanguage,
  buildLocalizedInviteText,
} from "@/lib/languages";
import CustomDesignEditor from "@/components/invitation/CustomDesignEditor";
import CardStudio from "@/components/studio/CardStudio";
import { loadSeatingPlan, type Guest } from "@/lib/seating";
import { getSiteUrlInfo } from "@/lib/rsvp/site";
import type { EventEssentials } from "@/lib/rsvp/types";
import { useHangingRopePhysics } from "@/lib/hooks/useHangingRopePhysics";
import { useCardInviteUrl } from "@/lib/hooks/useCardInviteUrl";
import { useHangingCardDimensions } from "@/lib/hooks/useHangingCardDimensions";
import InvitationModeTabs, {
  type InvitationMode,
} from "@/components/invitation/InvitationModeTabs";
import HangingInvitationControls from "@/components/invitation/HangingInvitationControls";
import HangingStageCard from "@/components/invitation/HangingStageCard";

export type { InvitationMode };

interface HangingInvitationCardProps {
  input?: Partial<EventInput> | null;
  palette?: EventPalette | null;
  guests?: Guest[];
  className?: string;
  initialMode?: InvitationMode;
}

export default function HangingInvitationCard({
  input,
  palette,
  guests: providedGuests,
  className = "",
  initialMode = "designer",
}: HangingInvitationCardProps) {
  const [invitationMode, setInvitationMode] =
    useState<InvitationMode>(initialMode);

  // Debounced Form Input (200ms)
  const [debouncedInput, setDebouncedInput] = useState<Partial<EventInput>>(
    input ?? {}
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedInput(input ?? {});
    }, 200);
    return () => clearTimeout(timer);
  }, [input]);

  // DOM Refs
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // Multilingual & Style state
  const [selectedLang, setSelectedLang] = useState<SupportedLanguage>("en");
  const [cardStyle, setCardStyle] = useState<CardStyle>("royal");

  // Layout measurements
  const { containerWidth, isMobile, prefersReducedMotion } =
    useHangingCardDimensions(containerRef);

  // Copy status announcement
  const [copied, setCopied] = useState(false);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  // Hanging rope physics hook
  const {
    ropeRef,
    ropeLength,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleKeyDown,
  } = useHangingRopePhysics({
    containerRef,
    cardRef,
    containerWidth,
    isMobile,
    prefersReducedMotion,
    wakeTrigger: debouncedInput,
  });

  // Map input to InviteCardData
  const cardData: InviteCardData = useMemo(
    () => ({
      hostName: debouncedInput.hostName ?? "",
      eventType: debouncedInput.eventType ?? "celebration",
      eventDate: debouncedInput.eventDate ?? "",
      city: debouncedInput.city ?? "",
      guestCount: debouncedInput.guestCount,
      vibeOrTheme: debouncedInput.vibeOrTheme ?? "",
      cultureOrTradition: debouncedInput.cultureOrTradition ?? "",
      specialRequirements: debouncedInput.specialRequirements ?? "",
      venueName: debouncedInput.venueName ?? "",
      dressCode: debouncedInput.dressCode ?? "",
    }),
    [debouncedInput]
  );

  const inviteText = useMemo(
    () => buildLocalizedInviteText(cardData, selectedLang),
    [cardData, selectedLang]
  );

  const eventEssentials: EventEssentials = useMemo(
    () => ({
      t: debouncedInput.eventType || "celebration",
      h: debouncedInput.hostName || "Host",
      d: debouncedInput.eventDate || new Date().toISOString().split("T")[0],
      c: debouncedInput.city || "City",
      v: debouncedInput.venueName || "Venue",
      th: debouncedInput.vibeOrTheme || "Festive",
      dc: debouncedInput.dressCode,
    }),
    [debouncedInput]
  );

  const effectiveGuests = useMemo(() => {
    if (providedGuests && providedGuests.length > 0) return providedGuests;
    if (typeof window !== "undefined") {
      try {
        const plan = loadSeatingPlan();
        if (plan.guests && plan.guests.length > 0) return plan.guests;
      } catch {
        // Fallback
      }
    }
    return [];
  }, [providedGuests]);

  const siteInfo = useMemo(() => {
    const envUrl = process.env.NEXT_PUBLIC_SITE_URL;
    return getSiteUrlInfo(envUrl);
  }, []);

  // Generate working RSVP invite URL with reactive synchronization
  const cardInviteUrl = useCardInviteUrl(
    eventEssentials,
    effectiveGuests,
    siteInfo.siteUrl
  );

  // Action Handlers
  const handleCopy = useCallback(async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(inviteText);
      }
      setCopied(true);
      setLiveAnnouncement("Invite text copied to clipboard!");
      setTimeout(() => {
        setCopied(false);
        setLiveAnnouncement("");
      }, 2500);
    } catch {
      setLiveAnnouncement("Failed to copy invite text");
      setTimeout(() => setLiveAnnouncement(""), 2000);
    }
  }, [inviteText]);

  const handlePrint = useCallback(() => {
    if (typeof document === "undefined" || typeof window === "undefined")
      return;
    document.body.classList.add("print-card-mode");
    window.print();
    setTimeout(() => {
      document.body.classList.remove("print-card-mode");
    }, 500);
  }, []);

  const handleModeChange = useCallback((mode: InvitationMode) => {
    setInvitationMode(mode);
    if (mode === "designer") {
      setLiveAnnouncement(
        "Switched invitation view to Designer Card with interactive physics swing."
      );
    } else if (mode === "custom") {
      setLiveAnnouncement("Switched invitation view to Custom Design Editor.");
    } else {
      setLiveAnnouncement(
        "Switched invitation view to Card Studio multi-layer canvas designer."
      );
    }
  }, []);

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(inviteText)}`;
  const stageHeight = isMobile ? 540 : 620;
  const initialAnchorX = containerWidth / 2;
  const restingY = ropeLength;

  return (
    <div
      className={`relative mx-auto flex w-full flex-col items-center transition-all ${
        invitationMode === "custom"
          ? "max-w-4xl"
          : invitationMode === "studio"
            ? "max-w-6xl"
            : "max-w-[380px]"
      } ${className}`}
    >
      <InvitationModeTabs
        invitationMode={invitationMode}
        onChangeMode={handleModeChange}
      />

      {/* Screen reader live announcement region across all invitation modes */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {liveAnnouncement}
      </div>

      {invitationMode === "custom" ? (
        <CustomDesignEditor
          guests={effectiveGuests}
          eventEssentials={eventEssentials}
          siteUrl={siteInfo.siteUrl}
          className="w-full"
        />
      ) : invitationMode === "studio" ? (
        <div className="w-full">
          <CardStudio
            palette={palette}
            eventInput={debouncedInput as EventInput}
            className="w-full"
          />
        </div>
      ) : (
        <>
          <HangingStageCard
            containerRef={containerRef}
            cardRef={cardRef}
            stageHeight={stageHeight}
            handleKeyDown={handleKeyDown}
            initialAnchorX={initialAnchorX}
            restingY={restingY}
            prefersReducedMotion={prefersReducedMotion}
            rope={ropeRef.current}
            handlePointerDown={handlePointerDown}
            handlePointerMove={handlePointerMove}
            handlePointerUp={handlePointerUp}
            cardData={cardData}
            cardStyle={cardStyle}
            selectedLang={selectedLang}
            palette={palette}
            cardInviteUrl={cardInviteUrl}
          />

          <HangingInvitationControls
            cardStyle={cardStyle}
            onChangeStyle={setCardStyle}
            selectedLang={selectedLang}
            onChangeLang={setSelectedLang}
            onCopy={handleCopy}
            copied={copied}
            onPrint={handlePrint}
            whatsappUrl={whatsappUrl}
            cardInviteUrl={cardInviteUrl}
          />
        </>
      )}
    </div>
  );
}
