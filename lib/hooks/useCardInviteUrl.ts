"use client";

import { useState, useEffect } from "react";
import type { Guest } from "@/lib/seating";
import {
  encodeInvitePayload,
  encodeInvitePayloadSync,
} from "@/lib/rsvp/payload";
import type { EventEssentials } from "@/lib/rsvp/types";

export function useCardInviteUrl(
  eventEssentials: EventEssentials,
  effectiveGuests: Guest[],
  siteUrl: string
) {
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
    return `${siteUrl}/i#${syncHash}`;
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
    setCardInviteUrl(`${siteUrl}/i#${syncHash}`);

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
          setCardInviteUrl(`${siteUrl}/i#${hash}`);
        }
      } catch {
        if (isMounted) {
          setCardInviteUrl(`${siteUrl}/i#${syncHash}`);
        }
      }
    }
    makeUrl();
    return () => {
      isMounted = false;
    };
  }, [eventEssentials, effectiveGuests, siteUrl]);

  return cardInviteUrl;
}
