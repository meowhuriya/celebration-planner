"use client";

import { useState, useMemo } from "react";
import type { Guest } from "@/lib/seating";
import type { EventEssentials, RsvpStatus } from "@/lib/rsvp/types";
import { parseRsvpReplies } from "@/lib/rsvp/parser";
import { getSiteUrlInfo, validateHostPhone } from "@/lib/rsvp/site";
import { exportCatererCsv } from "@/lib/rsvp/sync";
import { useRsvpGuestUrls } from "@/lib/hooks/useRsvpGuestUrls";
import { useRsvpLiveSync } from "@/lib/hooks/useRsvpLiveSync";
import QrModal from "./QrModal";
import { RsvpKpiCards } from "./RsvpKpiCards";
import { RsvpSummaryRow } from "./RsvpSummaryRow";
import { RsvpTrackerTable } from "./RsvpTrackerTable";
import { HostPhoneField } from "./HostPhoneField";
import { RsvpPasteRepliesBox } from "./RsvpPasteRepliesBox";
import { InvitesPanelControls } from "./InvitesPanelControls";

interface InvitesPanelProps {
  guests: Guest[];
  eventEssentials: EventEssentials;
  onUpdateGuests: (updatedGuests: Guest[]) => void;
  onUseConfirmedSeatsForBudget?: (confirmedSeats: number) => void;
  onAutoSeatConfirmedOnly?: () => void;
  onPrintAllInvites: () => void;
  hostPhone?: string;
  onUpdateHostPhone?: (phone: string) => void;
}

export default function InvitesPanel({
  guests,
  eventEssentials,
  onUpdateGuests,
  onUseConfirmedSeatsForBudget,
  onAutoSeatConfirmedOnly,
  onPrintAllInvites,
  hostPhone: initialHostPhone = "",
  onUpdateHostPhone,
}: InvitesPanelProps) {
  // Host WhatsApp phone state
  const [phoneInput, setPhoneInput] = useState(initialHostPhone);
  const [phoneError, setPhoneError] = useState("");

  // Paste Replies state
  const [pastedReplies, setPastedReplies] = useState("");
  const [parseNotice, setParseNotice] = useState<string>("");

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | RsvpStatus>("all");

  // QR Modal state
  const [qrGuest, setQrGuest] = useState<{ name: string; url: string } | null>(
    null
  );

  // Aria announcements & link copy feedback
  const [copiedGuestId, setCopiedGuestId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState<string>("");

  // Site Address and Local Wi-Fi Warning
  const siteInfo = useMemo(() => {
    const envUrl = process.env.NEXT_PUBLIC_SITE_URL;
    return getSiteUrlInfo(envUrl);
  }, []);

  // Live RSVP Sync hook
  const {
    summary,
    totalExpectedHeadcount,
    liveToast,
    setLiveToast,
    recentlyUpdatedGuestId,
    handleToggleStatus,
    handleLoadSampleGuests,
  } = useRsvpLiveSync({
    guests,
    onUpdateGuests,
    onAnnounce: setAnnouncement,
  });

  // Handle Host Phone change
  const handlePhoneChange = (val: string) => {
    setPhoneInput(val);
    const result = validateHostPhone(val);
    if (!result.valid) {
      setPhoneError(result.error || "Invalid phone number");
    } else {
      setPhoneError("");
      onUpdateHostPhone?.(result.normalized);
    }
  };

  // Reactive URL generator
  const { getGuestInviteUrl } = useRsvpGuestUrls({
    guests,
    eventEssentials,
    phoneInput,
    siteUrl: siteInfo.siteUrl,
  });

  // Action: Copy Personal Invite Link
  const handleCopyLink = async (guest: Guest) => {
    try {
      const fullUrl = getGuestInviteUrl(guest);
      await navigator.clipboard.writeText(fullUrl);
      setCopiedGuestId(guest.id);
      setAnnouncement(`Invite link copied for ${guest.name}`);
      setTimeout(() => setCopiedGuestId(null), 2500);
    } catch {
      setAnnouncement("Failed to copy link to clipboard");
    }
  };

  // Action: Send on WhatsApp
  const handleSendWhatsApp = (guest: Guest) => {
    const fullUrl = getGuestInviteUrl(guest);
    const hostLabel = eventEssentials.h || "us";
    const title = eventEssentials.t
      ? `${eventEssentials.t.charAt(0).toUpperCase() + eventEssentials.t.slice(1)} celebration`
      : "our celebration";

    const text = `Hi ${guest.name}! You are warmly invited to join ${hostLabel} for ${title}. Please view your personal invitation card and let us know if you can make it:\n\n${fullUrl}`;
    const encoded = encodeURIComponent(text);
    window.open(
      `https://wa.me/?text=${encoded}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  // Action: Show QR Modal
  const handleShowQr = (guest: Guest) => {
    const fullUrl = getGuestInviteUrl(guest);
    setQrGuest({ name: guest.name, url: fullUrl });
  };

  // Action: Parse Pasted Replies
  const handleApplyReplies = () => {
    if (!pastedReplies.trim()) {
      setParseNotice("Please paste replies to apply.");
      return;
    }

    const result = parseRsvpReplies(pastedReplies, guests);
    onUpdateGuests(result.updatedGuests);
    setParseNotice(result.summaryMessage);
    setPastedReplies("");
  };

  // Filtered guest list
  const filteredGuests = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return guests.filter((g) => {
      const currentStatus = g.rsvpStatus || "pending";
      if (statusFilter !== "all" && currentStatus !== statusFilter)
        return false;
      if (!q) return true;
      return (
        g.name.toLowerCase().includes(q) ||
        (g.group && g.group.toLowerCase().includes(q))
      );
    });
  }, [guests, searchQuery, statusFilter]);

  return (
    <div className="space-y-5">
      {/* ── ARIA LIVE REGION FOR SCREEN READERS ── */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement}
      </div>

      {/* ── LIVE TOAST NOTIFICATION ── */}
      {liveToast && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-xl border border-emerald-300 bg-emerald-50/95 px-4 py-2.5 text-xs text-emerald-950 shadow-sm transition-all"
        >
          <div className="flex items-center gap-2">
            <span className="text-base">🎉</span>
            <span>
              <strong>🎉 Live RSVP Received:</strong> {liveToast.guestName}
              {liveToast.partySize > 0
                ? ` (Party of ${liveToast.partySize})`
                : liveToast.status === "Declined"
                  ? " (Declined)"
                  : ""}
              !
            </span>
          </div>
          <button
            type="button"
            onClick={() => setLiveToast(null)}
            className="rounded p-1 text-emerald-700 hover:bg-emerald-100 hover:text-emerald-900"
            aria-label="Dismiss RSVP notification"
          >
            ✕
          </button>
        </div>
      )}

      {/* ── 4-CARD SUMMARY KPI DASHBOARD ── */}
      <RsvpKpiCards
        totalContacts={guests.length}
        totalExpectedHeadcount={totalExpectedHeadcount}
        summary={summary}
      />

      {/* ── LOCAL WI-FI / NETWORK ADVISORY ── */}
      {siteInfo.isLocalOrPrivate && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50/90 p-3 text-xs text-amber-900"
        >
          <span className="text-base leading-none">⚠️</span>
          <div>
            <span className="font-semibold">Local Wi-Fi Notice:</span>{" "}
            {siteInfo.warningMessage}
          </div>
        </div>
      )}

      {/* ── HOST WHATSAPP PHONE NUMBER FIELD ── */}
      <HostPhoneField
        phoneInput={phoneInput}
        phoneError={phoneError}
        onPhoneChange={handlePhoneChange}
      />

      {/* ── RSVP SUMMARY ROW ── */}
      <RsvpSummaryRow
        summary={summary}
        onUseConfirmedSeatsForBudget={onUseConfirmedSeatsForBudget}
        onAutoSeatConfirmedOnly={onAutoSeatConfirmedOnly}
      />

      {/* ── PASTE REPLIES BOX ── */}
      <RsvpPasteRepliesBox
        pastedReplies={pastedReplies}
        onPastedRepliesChange={setPastedReplies}
        onApplyReplies={handleApplyReplies}
        parseNotice={parseNotice}
      />

      {/* ── INVITATIONS LIST HEADER & CONTROLS ── */}
      <InvitesPanelControls
        filteredGuests={filteredGuests}
        totalGuests={guests.length}
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        firstGuestInviteUrl={
          filteredGuests[0] ? getGuestInviteUrl(filteredGuests[0]) : undefined
        }
        onLoadSampleGuests={handleLoadSampleGuests}
        onExportCatererCsv={() =>
          exportCatererCsv(filteredGuests, eventEssentials.t)
        }
        onPrintAllInvites={onPrintAllInvites}
      />

      {/* ── GUEST RSVP TRACKER TABLE ── */}
      <RsvpTrackerTable
        guests={guests}
        filteredGuests={filteredGuests}
        copiedGuestId={copiedGuestId}
        recentlyUpdatedGuestId={recentlyUpdatedGuestId}
        getGuestInviteUrl={getGuestInviteUrl}
        onLoadSampleGuests={handleLoadSampleGuests}
        onToggleStatus={handleToggleStatus}
        onCopyLink={handleCopyLink}
        onSendWhatsApp={handleSendWhatsApp}
        onShowQr={handleShowQr}
      />

      {/* ── QR CODE MODAL ── */}
      {qrGuest && (
        <QrModal
          isOpen={Boolean(qrGuest)}
          onClose={() => setQrGuest(null)}
          guestName={qrGuest.name}
          inviteUrl={qrGuest.url}
        />
      )}
    </div>
  );
}
