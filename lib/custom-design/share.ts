import type { RenderedGuestCard } from "@/lib/custom-design/types";
import { sanitizeGuestName } from "@/lib/custom-design/placement";
import { downloadDataUrl } from "@/lib/dom";

export async function shareOrDownloadCard(
  card: RenderedGuestCard,
  onAnnounce: (msg: string) => void
) {
  onAnnounce("");
  const filename = `Invite-${sanitizeGuestName(card.guest.name).replace(/\s+/g, "-")}.png`;

  try {
    const res = await fetch(card.dataUrl);
    const blob = await res.blob();
    const file = new File([blob], filename, {
      type: "image/png",
    });

    if (
      typeof navigator !== "undefined" &&
      navigator.canShare &&
      navigator.canShare({ files: [file] })
    ) {
      await navigator.share({
        title: `Invitation for ${card.guest.name}`,
        text: `Hi ${card.guest.name}, you are warmly invited!`,
        files: [file],
      });
      onAnnounce("Shared successfully!");
    } else {
      downloadDataUrl(card.dataUrl, filename);
      onAnnounce(
        "Web Share not supported with files; downloaded PNG instead."
      );
    }
  } catch (err) {
    if ((err as Error).name !== "AbortError") {
      downloadDataUrl(card.dataUrl, filename);
    }
  }
}
