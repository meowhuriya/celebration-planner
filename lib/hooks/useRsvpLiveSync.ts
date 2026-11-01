"use client";

import { useState, useMemo, useEffect } from "react";
import type { Guest } from "@/lib/seating";
import type { RsvpStatus } from "@/lib/rsvp/types";
import { calculateRsvpSummary } from "@/lib/rsvp/parser";
import { listenToRsvpSync, SAMPLE_RSVP_GUESTS } from "@/lib/rsvp/sync";

interface UseRsvpLiveSyncOptions {
  guests: Guest[];
  onUpdateGuests: (updatedGuests: Guest[]) => void;
  onAnnounce: (msg: string) => void;
}

export function useRsvpLiveSync({
  guests,
  onUpdateGuests,
  onAnnounce,
}: UseRsvpLiveSyncOptions) {
  const [liveToast, setLiveToast] = useState<{
    guestName: string;
    status: string;
    partySize: number;
  } | null>(null);

  const [recentlyUpdatedGuestId, setRecentlyUpdatedGuestId] = useState<
    string | null
  >(null);

  const summary = useMemo(() => calculateRsvpSummary(guests), [guests]);

  const totalExpectedHeadcount = useMemo(() => {
    return guests.reduce(
      (acc, g) =>
        acc +
        (g.rsvpStatus === "no"
          ? 0
          : g.partySize && g.partySize > 0
            ? g.partySize
            : 1),
      0
    );
  }, [guests]);

  useEffect(() => {
    const unsubscribe = listenToRsvpSync((update) => {
      const guestIndex = guests.findIndex((g) => g.id === update.guestId);
      if (guestIndex !== -1) {
        const updated = [...guests];
        const g = updated[guestIndex];
        const newPartySize = update.status === "no" ? 0 : update.partySize;
        updated[guestIndex] = {
          ...g,
          rsvpStatus: update.status,
          partySize: newPartySize,
          foodChoice: update.status === "no" ? undefined : update.foodChoice,
          note: update.note ?? g.note,
        };
        onUpdateGuests(updated);
        setRecentlyUpdatedGuestId(update.guestId);
        setLiveToast({
          guestName: g.name,
          status:
            update.status === "yes"
              ? "Attending"
              : update.status === "no"
                ? "Declined"
                : "Tentative",
          partySize: newPartySize,
        });
        onAnnounce(
          `Live RSVP received: ${g.name} is ${
            update.status === "yes"
              ? "Attending"
              : update.status === "no"
                ? "Declined"
                : "Tentative"
          }`
        );
        setTimeout(() => setRecentlyUpdatedGuestId(null), 3500);
      }
    });
    return unsubscribe;
  }, [guests, onUpdateGuests, onAnnounce]);

  const handleToggleStatus = (guest: Guest) => {
    const current = guest.rsvpStatus || "pending";
    let nextStatus: RsvpStatus = "yes";
    let nextSize = guest.partySize || 1;
    if (current === "pending") {
      nextStatus = "yes";
      nextSize = Math.max(1, guest.partySize || 1);
    } else if (current === "yes") {
      nextStatus = "no";
      nextSize = 0;
    } else if (current === "no") {
      nextStatus = "maybe";
      nextSize = 1;
    } else {
      nextStatus = "pending";
      nextSize = 1;
    }

    const updated = guests.map((g) =>
      g.id === guest.id
        ? {
            ...g,
            rsvpStatus: nextStatus,
            partySize: nextSize,
          }
        : g
    );
    onUpdateGuests(updated);
    setRecentlyUpdatedGuestId(guest.id);
    setTimeout(() => setRecentlyUpdatedGuestId(null), 2500);
  };

  const handleLoadSampleGuests = () => {
    onUpdateGuests(SAMPLE_RSVP_GUESTS);
    onAnnounce("Loaded 5 sample guests into the live RSVP tracker");
  };

  return {
    summary,
    totalExpectedHeadcount,
    liveToast,
    setLiveToast,
    recentlyUpdatedGuestId,
    handleToggleStatus,
    handleLoadSampleGuests,
  };
}
