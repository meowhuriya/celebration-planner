"use client";

import type { Guest } from "@/lib/seating";
import type { RsvpStatus } from "@/lib/rsvp/types";

interface InvitesPanelControlsProps {
  filteredGuests: Guest[];
  totalGuests: number;
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  statusFilter: "all" | RsvpStatus;
  onStatusFilterChange: (status: "all" | RsvpStatus) => void;
  firstGuestInviteUrl?: string;
  onLoadSampleGuests: () => void;
  onExportCatererCsv: () => void;
  onPrintAllInvites: () => void;
}

export function InvitesPanelControls({
  filteredGuests,
  totalGuests,
  searchQuery,
  onSearchQueryChange,
  statusFilter,
  onStatusFilterChange,
  firstGuestInviteUrl,
  onLoadSampleGuests,
  onExportCatererCsv,
  onPrintAllInvites,
}: InvitesPanelControlsProps) {
  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#2B1B14]">
            Guest Invites ({filteredGuests.length})
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {filteredGuests[0] && firstGuestInviteUrl && (
            <a
              href={firstGuestInviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open live invitation preview for ${filteredGuests[0].name} in new tab`}
              className="shadow-xs inline-flex items-center gap-1.5 rounded-lg border border-[#5B1A2B] bg-[#5B1A2B] px-3 py-1 text-xs font-semibold text-[#FBF6EE] transition-colors hover:bg-[#3A0F1C] focus:outline-none focus:ring-2 focus:ring-[#5B1A2B]"
            >
              <span>💌</span>
              <span>Open Guest Preview ({filteredGuests[0].name}) ↗</span>
            </a>
          )}

          {totalGuests > 0 && (
            <button
              type="button"
              onClick={onLoadSampleGuests}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8DCC8] bg-[#FFFDF8] px-2.5 py-1 text-xs font-semibold text-[#2B1B14] hover:border-[#5B1A2B] focus:outline-none focus:ring-2 focus:ring-[#5B1A2B]"
            >
              <span>👥</span>
              <span>Load Sample Guests</span>
            </button>
          )}

          <button
            type="button"
            onClick={onExportCatererCsv}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8DCC8] bg-[#FFFDF8] px-2.5 py-1 text-xs font-semibold text-[#2B1B14] hover:border-[#5B1A2B] focus:outline-none focus:ring-2 focus:ring-[#5B1A2B]"
          >
            <span>📥</span>
            <span>Export Caterer CSV</span>
          </button>

          <button
            type="button"
            onClick={onPrintAllInvites}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8DCC8] bg-[#FFFDF8] px-2.5 py-1 text-xs font-semibold text-[#2B1B14] hover:border-[#5B1A2B] focus:outline-none focus:ring-2 focus:ring-[#5B1A2B]"
          >
            <span>🖨️</span>
            <span>Print all invites (4/page)</span>
          </button>
        </div>
      </div>

      {/* Filter Pills & Search */}
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchQueryChange(e.target.value)}
          placeholder="Search guests..."
          aria-label="Search guests for invite"
          className="min-w-[140px] flex-1 rounded-lg border border-[#E8DCC8] bg-[#FFFDF8] px-2.5 py-1 text-xs text-[#2B1B14] focus:border-[#5B1A2B] focus:outline-none"
        />

        <div
          role="radiogroup"
          aria-label="Filter guests by RSVP status"
          className="flex items-center gap-1"
        >
          {(["all", "pending", "yes", "no", "maybe"] as const).map((st) => (
            <button
              key={st}
              type="button"
              role="radio"
              aria-checked={statusFilter === st}
              onClick={() => onStatusFilterChange(st)}
              className={`rounded-full px-2 py-0.5 text-[11px] font-medium transition-colors ${
                statusFilter === st
                  ? "bg-[#5B1A2B] text-[#FBF6EE]"
                  : "border border-[#E8DCC8] bg-[#FFFDF8] text-[#6B5848] hover:bg-[#FBF6EE]"
              }`}
            >
              {st.charAt(0).toUpperCase() + st.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
