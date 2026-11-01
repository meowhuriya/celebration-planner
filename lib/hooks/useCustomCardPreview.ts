"use client";

import { useState, useEffect } from "react";
import type { Guest } from "@/lib/seating";
import type { EventEssentials } from "@/lib/rsvp/types";
import type { CustomDesignState } from "@/lib/custom-design/types";
import { loadImage, renderCardForGuest } from "@/lib/custom-design/render";
import { generateQrDataUrl } from "@/lib/rsvp/qr";
import { encodeInvitePayload } from "@/lib/rsvp/payload";

interface UseCustomCardPreviewOptions {
  designState: CustomDesignState | null;
  viewMode: "edit" | "preview";
  previewGuestIndex: number;
  effectiveGuests: Guest[];
  eventEssentials: EventEssentials;
  siteUrl: string;
}

export function useCustomCardPreview({
  designState,
  viewMode,
  previewGuestIndex,
  effectiveGuests,
  eventEssentials,
  siteUrl,
}: UseCustomCardPreviewOptions) {
  const [previewCardDataUrl, setPreviewCardDataUrl] = useState<string>("");

  useEffect(() => {
    if (!designState || viewMode !== "preview") return;

    let isMounted = true;
    const guest = effectiveGuests[previewGuestIndex] || effectiveGuests[0];
    if (!guest) return;

    async function generatePreview() {
      try {
        const baseImg = await loadImage(designState!.imageSrc);
        let qrDataUrl = "";
        try {
          const payloadHash = await encodeInvitePayload({
            v: 1,
            e: eventEssentials,
            g: {
              id: guest.id,
              n: guest.name,
              grp: guest.group,
            },
          });
          qrDataUrl = await generateQrDataUrl(
            `${siteUrl}/i#${payloadHash}`,
            6,
            0
          );
        } catch {
          qrDataUrl = await generateQrDataUrl(
            `https://celebrate.local/i#${guest.id}`,
            6,
            0
          );
        }

        const dataUrl = await renderCardForGuest({
          baseImage: baseImg,
          guest,
          design: designState!,
          qrDataUrl,
        });

        if (isMounted) setPreviewCardDataUrl(dataUrl);
      } catch {
        // Silently preserve previous preview
      }
    }

    generatePreview();

    return () => {
      isMounted = false;
    };
  }, [
    designState,
    viewMode,
    previewGuestIndex,
    effectiveGuests,
    eventEssentials,
    siteUrl,
  ]);

  return { previewCardDataUrl };
}
