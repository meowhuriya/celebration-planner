"use client";

import type { Guest } from "@/lib/seating";

interface RsvpTrackerTableProps {
  guests: Guest[];
  filteredGuests: Guest[];
  copiedGuestId: string | null;
  recentlyUpdatedGuestId: string | null;
  getGuestInviteUrl: (guest: Guest) => string;
  onLoadSampleGuests: () => void;
  onToggleStatus: (guest: Guest) => void;
  onCopyLink: (guest: Guest) => void;
  onSendWhatsApp: (guest: Guest) => void;
  onShowQr: (guest: Guest) => void;
}

export function RsvpTrackerTable({
  guests,
  filteredGuests,
  copiedGuestId,
  recentlyUpdatedGuestId,
  getGuestInviteUrl,
  onLoadSampleGuests,
  onToggleStatus,
  onCopyLink,
  onSendWhatsApp,
  onShowQr,
}: RsvpTrackerTableProps) {
  if (guests.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center space-y-3 rounded-2xl border-2 border-dashed border-[#E8DCC8] bg-[#FFFDF8] p-8 text-center">
        <span className="text-3xl">👥</span>
        <div className="space-y-1">
          <h3 className="font-serif text-base font-semibold text-[#2B1B14]">
            No Guests in RSVP Tracker Yet
          </h3>
          <p className="max-w-md text-xs text-[#6B5848]">
            Load 5 realistic sample guests with personal invite links (/i#...) to
            test real-time cross-tab RSVP sync immediately!
          </p>
        </div>
        <button
          type="button"
          onClick={onLoadSampleGuests}
          className="inline-flex items-center gap-2 rounded-xl bg-[#5B1A2B] px-4 py-2.5 text-xs font-semibold text-[#FBF6EE] shadow-sm hover:bg-[#3A0F1C] focus:outline-none focus:ring-2 focus:ring-[#5B1A2B]"
        >
          <span>👥</span>
          <span>Load Sample Guests</span>
        </button>
      </div>
    );
  }

  if (filteredGuests.length === 0) {
    return (
      <div className="rounded-xl border border-[#E8DCC8] bg-[#FFFDF8] p-8 text-center text-xs text-[#6B5848]">
        No guests found matching your criteria.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-[#E8DCC8] bg-[#FFFDF8] shadow-2xs">
      <table className="w-full min-w-[720px] border-collapse text-left text-xs">
        <caption className="sr-only">Live Host RSVP Tracker Table</caption>
        <thead className="border-b border-[#E8DCC8] bg-[#FBF6EE] text-[11px] font-semibold uppercase tracking-wider text-[#6B5848]">
          <tr>
            <th scope="col" className="px-3.5 py-3">
              Guest Name
            </th>
            <th scope="col" className="px-3.5 py-3">
              Status
            </th>
            <th scope="col" className="px-3.5 py-3">
              Party Size
            </th>
            <th scope="col" className="px-3.5 py-3">
              Meal Choice
            </th>
            <th scope="col" className="px-3.5 py-3">
              Note
            </th>
            <th scope="col" className="px-3.5 py-3 text-right">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E8DCC8]">
          {filteredGuests.map((guest) => {
            const status = guest.rsvpStatus || "pending";
            const isCopied = copiedGuestId === guest.id;
            const isRecentlyUpdated = recentlyUpdatedGuestId === guest.id;

            return (
              <tr
                key={guest.id}
                className={`transition-colors ${
                  isRecentlyUpdated
                    ? "bg-emerald-50/90 ring-2 ring-emerald-400"
                    : "hover:bg-[#FBF6EE]/60"
                }`}
              >
                {/* Guest Name & Group Tag */}
                <td className="px-3.5 py-3 align-middle font-medium text-[#2B1B14]">
                  <div className="flex flex-col">
                    <span className="font-semibold text-[#2B1B14]">
                      {guest.name}
                    </span>
                    {guest.group && (
                      <span className="mt-0.5 inline-block text-[10px] text-[#6B5848]">
                        🏷️ {guest.group}
                      </span>
                    )}
                  </div>
                </td>

                {/* Status Badge */}
                <td className="px-3.5 py-3 align-middle">
                  {status === "yes" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                      <span>✅</span>
                      <span>Attending</span>
                      <span className="font-normal text-emerald-700">
                        (Yes)
                      </span>
                      {guest.partySize && guest.partySize > 1 && (
                        <span>({guest.partySize})</span>
                      )}
                    </span>
                  )}
                  {status === "no" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-semibold text-rose-800">
                      <span>❌</span>
                      <span>Declined</span>
                      <span className="font-normal text-rose-700">(No)</span>
                    </span>
                  )}
                  {status === "maybe" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                      <span>🤔</span>
                      <span>Maybe</span>
                    </span>
                  )}
                  {status === "pending" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-medium text-stone-600">
                      <span>⏳</span>
                      <span>Pending</span>
                    </span>
                  )}
                </td>

                {/* Party Size */}
                <td className="px-3.5 py-3 align-middle text-[#2B1B14]">
                  <span className="font-semibold">
                    {status === "no" ? 0 : guest.partySize || 1}
                  </span>
                </td>

                {/* Meal Choice */}
                <td className="px-3.5 py-3 align-middle">
                  {guest.foodChoice && status === "yes" ? (
                    <span className="inline-block rounded-md border border-stone-200 bg-white px-2 py-0.5 text-[11px] font-medium text-stone-700">
                      {guest.foodChoice === "vegetarian"
                        ? "🥦 Veg"
                        : guest.foodChoice === "non-vegetarian"
                          ? "🍗 Non-veg"
                          : "🍽️ Any"}
                    </span>
                  ) : (
                    <span className="text-[#A08C78]">—</span>
                  )}
                </td>

                {/* Note */}
                <td className="max-w-[160px] truncate px-3.5 py-3 align-middle text-[#6B5848]">
                  {guest.note ? (
                    <span className="italic" title={guest.note}>
                      &ldquo;{guest.note}&rdquo;
                    </span>
                  ) : (
                    <span className="text-[#A08C78]">—</span>
                  )}
                </td>

                {/* Actions */}
                <td className="px-3.5 py-3 align-middle text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    <a
                      href={getGuestInviteUrl(guest)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open Guest Invite Link (/i#...) for ${guest.name}`}
                      className="shadow-2xs inline-flex items-center gap-1 rounded-lg border border-[#5B1A2B] bg-[#5B1A2B] px-2.5 py-1 text-xs font-semibold text-[#FBF6EE] transition-colors hover:bg-[#3A0F1C] focus:outline-none focus:ring-1 focus:ring-[#5B1A2B]"
                    >
                      <span>💌</span>
                      <span>Open Guest Invite Link (/i#...) ↗</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => onToggleStatus(guest)}
                      aria-label={`Cycle status for ${guest.name}`}
                      title="Click to toggle RSVP: Pending → Yes → No → Maybe"
                      className="rounded-lg border border-[#E8DCC8] bg-[#FFFDF8] px-2 py-1 text-xs font-medium text-[#2B1B14] hover:border-[#5B1A2B] focus:outline-none focus:ring-1 focus:ring-[#5B1A2B]"
                    >
                      🔄 Cycle
                    </button>

                    <button
                      type="button"
                      onClick={() => onCopyLink(guest)}
                      aria-label={`Copy invitation link for ${guest.name}`}
                      className="rounded-lg border border-[#E8DCC8] bg-[#FFFDF8] px-2 py-1 text-xs font-medium text-[#2B1B14] hover:border-[#5B1A2B] focus:outline-none focus:ring-1 focus:ring-[#5B1A2B]"
                    >
                      {isCopied ? "✓ Copied" : "Copy link"}
                    </button>

                    <button
                      type="button"
                      onClick={() => onSendWhatsApp(guest)}
                      aria-label={`Send invitation to ${guest.name} on WhatsApp`}
                      className="rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800 hover:bg-emerald-100 focus:outline-none focus:ring-1 focus:ring-emerald-700"
                    >
                      WhatsApp
                    </button>

                    <button
                      type="button"
                      onClick={() => onShowQr(guest)}
                      aria-label={`Show QR code for ${guest.name}`}
                      className="rounded-lg border border-[#E8DCC8] bg-[#FFFDF8] px-2 py-1 text-xs font-medium text-[#2B1B14] hover:border-[#5B1A2B] focus:outline-none focus:ring-1 focus:ring-[#5B1A2B]"
                    >
                      Show QR
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
