"use client";

import { useState, useEffect, useCallback } from "react";
import type { Guest } from "@/lib/seating";
import type { EventEssentials } from "@/lib/rsvp/types";
import {
  encodeInvitePayload,
  encodeInvitePayloadSync,
} from "@/lib/rsvp/payload";

interface UseRsvpGuestUrlsOptions {
  guests: Guest[];
  eventEssentials: EventEssentials;
  phoneInput: string;
  siteUrl: string;
}

export function useRsvpGuestUrls({
  guests,
  eventEssentials,
  phoneInput,
  siteUrl,
}: UseRsvpGuestUrlsOptions) {
  const [guestUrls, setGuestUrls] = useState<Record<string, string>>(() => {
    const initialMap: Record<string, string> = {};
    const merged: EventEssentials = {
      ...eventEssentials,
      ph: phoneInput ? phoneInput.replace(/[\s\-\+\(\)]/g, "") : undefined,
    };
    for (const g of guests) {
      const syncHash = encodeInvitePayloadSync({
        v: 1,
        e: merged,
        g: { id: g.id, n: g.name, grp: g.group },
      });
      initialMap[g.id] = `${siteUrl}/i#${syncHash}`;
    }
    return initialMap;
  });

  useEffect(() => {
    let isMounted = true;
    const merged: EventEssentials = {
      ...eventEssentials,
      ph: phoneInput ? phoneInput.replace(/[\s\-\+\(\)]/g, "") : undefined,
    };

    // 1. Synchronous pass: immediately ensures all guest URLs are ready without delay
    const syncMap: Record<string, string> = {};
    for (const g of guests) {
      const syncHash = encodeInvitePayloadSync({
        v: 1,
        e: merged,
        g: { id: g.id, n: g.name, grp: g.group },
      });
      syncMap[g.id] = `${siteUrl}/i#${syncHash}`;
    }
    setGuestUrls(syncMap);

    // 2. Background pass with compressed hashes
    async function updateCompressedUrls() {
      try {
        const asyncMap: Record<string, string> = {};
        for (const g of guests) {
          const hash = await encodeInvitePayload({
            v: 1,
            e: merged,
            g: { id: g.id, n: g.name, grp: g.group },
          });
          asyncMap[g.id] = `${siteUrl}/i#${hash}`;
        }
        if (isMounted) {
          setGuestUrls(asyncMap);
        }
      } catch {
        // Keeps syncMap
      }
    }

    updateCompressedUrls();
    return () => {
      isMounted = false;
    };
  }, [guests, eventEssentials, phoneInput, siteUrl]);

  const getGuestInviteUrl = useCallback(
    (guest: Guest): string => {
      if (guestUrls[guest.id]) return guestUrls[guest.id];
      const mergedEssentials: EventEssentials = {
        ...eventEssentials,
        ph: phoneInput ? phoneInput.replace(/[\s\-\+\(\)]/g, "") : undefined,
      };
      const hash = encodeInvitePayloadSync({
        v: 1,
        e: mergedEssentials,
        g: {
          id: guest.id,
          n: guest.name,
          grp: guest.group,
        },
      });
      return `${siteUrl}/i#${hash}`;
    },
    [guestUrls, eventEssentials, phoneInput, siteUrl]
  );

  return { guestUrls, getGuestInviteUrl };
}
