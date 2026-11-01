"use client";

interface RsvpPasteRepliesBoxProps {
  pastedReplies: string;
  onPastedRepliesChange: (val: string) => void;
  onApplyReplies: () => void;
  parseNotice: string;
}

export function RsvpPasteRepliesBox({
  pastedReplies,
  onPastedRepliesChange,
  onApplyReplies,
  parseNotice,
}: RsvpPasteRepliesBoxProps) {
  return (
    <div className="space-y-2 rounded-xl border border-[#E8DCC8] bg-[#FFFDF8] p-3.5">
      <div className="flex items-center justify-between">
        <label
          htmlFor="paste-replies-box"
          className="text-xs font-semibold text-[#2B1B14]"
        >
          Paste WhatsApp Replies
        </label>
        <span className="text-[11px] text-[#6B5848]">
          Auto-detects reply codes
        </span>
      </div>

      <textarea
        id="paste-replies-box"
        rows={2}
        value={pastedReplies}
        onChange={(e) => onPastedRepliesChange(e.target.value)}
        placeholder="Paste messages received from guests containing RSVP1|... lines here"
        className="w-full rounded-lg border border-[#E8DCC8] bg-[#FBF6EE] p-2.5 font-mono text-xs text-[#2B1B14] placeholder:font-sans focus:border-[#5B1A2B] focus:outline-none focus:ring-1 focus:ring-[#5B1A2B]"
      />

      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onApplyReplies}
          className="rounded-lg bg-[#5B1A2B] px-3.5 py-1.5 text-xs font-semibold text-[#FBF6EE] hover:bg-[#3A0F1C] focus:outline-none focus:ring-2 focus:ring-[#5B1A2B]"
        >
          Apply replies
        </button>

        {parseNotice && (
          <span
            role="status"
            aria-live="polite"
            className="text-xs font-medium text-[#2B1B14]"
          >
            ✓ {parseNotice}
          </span>
        )}
      </div>
    </div>
  );
}
