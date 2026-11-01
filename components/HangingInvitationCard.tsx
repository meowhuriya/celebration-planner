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
import DesignerCard from "@/components/invitation/DesignerCard";
import CustomDesignEditor from "@/components/invitation/CustomDesignEditor";
import CardStudio from "@/components/studio/CardStudio";
import { loadSeatingPlan, type Guest } from "@/lib/seating";
import { getSiteUrlInfo } from "@/lib/rsvp/site";
import {
  encodeInvitePayload,
  encodeInvitePayloadSync,
} from "@/lib/rsvp/payload";
import type { EventEssentials } from "@/lib/rsvp/types";
import { useHangingRopePhysics } from "@/lib/hooks/useHangingRopePhysics";
import InvitationModeTabs, {
  type InvitationMode,
} from "@/components/invitation/InvitationModeTabs";
import HangingInvitationControls from "@/components/invitation/HangingInvitationControls";
import HangingStageRopeSvg from "@/components/invitation/HangingStageRopeSvg";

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
  const [containerWidth, setContainerWidth] = useState(340);
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Copy status announcement
  const [copied, setCopied] = useState(false);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  // Resize listener
  useEffect(() => {
    const updateSize = () => {
      if (!containerRef.current) return;
      const width = containerRef.current.clientWidth || 340;
      const mobile = width < 500 || window.innerWidth < 768;
      setContainerWidth(width);
      setIsMobile(mobile);
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Detect prefers-reduced-motion
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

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

  // Generate working RSVP invite URL
  const [cardInviteUrl, setCardInviteUrl] = useState<string>(() => {
    const firstGuest = effectiveGuests[0];
    const syncHash = encodeInvitePayloadSync({
      v: 1,
      e: eventEssentials,
      g: {
        id: firstGuest?.id || "guest-1",
        n: firstGuest?.name || "Honored Guest",
        grp: firstGuest?.group || "VIP",
      },
    });
    return `${siteInfo.siteUrl}/i#${syncHash}`;
  });

  useEffect(() => {
    let isMounted = true;
    const firstGuest = effectiveGuests[0];
    const syncHash = encodeInvitePayloadSync({
      v: 1,
      e: eventEssentials,
      g: {
        id: firstGuest?.id || "guest-1",
        n: firstGuest?.name || "Honored Guest",
        grp: firstGuest?.group || "VIP",
      },
    });
    setCardInviteUrl(`${siteInfo.siteUrl}/i#${syncHash}`);

    async function makeUrl() {
      try {
        const hash = await encodeInvitePayload({
          v: 1,
          e: eventEssentials,
          g: {
            id: firstGuest?.id || "guest-1",
            n: firstGuest?.name || "Honored Guest",
            grp: firstGuest?.group || "VIP",
          },
        });
        if (isMounted) {
          setCardInviteUrl(`${siteInfo.siteUrl}/i#${hash}`);
        }
      } catch {
        if (isMounted) {
          setCardInviteUrl(`${siteInfo.siteUrl}/i#${syncHash}`);
        }
      }
    }
    makeUrl();
    return () => {
      isMounted = false;
    };
  }, [eventEssentials, effectiveGuests, siteInfo.siteUrl]);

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
          {/* Physics Hanging Stage */}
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
              rope={ropeRef.current}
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
