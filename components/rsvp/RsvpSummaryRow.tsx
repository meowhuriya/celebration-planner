"use client";

import type { RsvpSummary } from "@/lib/rsvp/types";

interface RsvpSummaryRowProps {
  summary: RsvpSummary;
  onUseConfirmedSeatsForBudget?: (confirmedSeats: number) => void;
  onAutoSeatConfirmedOnly?: () => void;
}

export function RsvpSummaryRow({
  summary,
  onUseConfirmedSeatsForBudget,
  onAutoSeatConfirmedOnly,
}: RsvpSummaryRowProps) {
  return (
    <div className="space-y-3 rounded-xl border border-[#E8DCC8] bg-[#FBF6EE] p-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6B5848]">
          RSVP Summary
        </span>
        <span className="text-xs font-medium text-[#2B1B14]">
          {summary.confirmedGuestsCount} of {summary.totalGuests} guests responded
        </span>
      </div>

      {/* Counter Grid */}
      <div className="grid grid-cols-3 gap-2 text-center sm:grid-cols-6">
        <div className="rounded-lg border border-emerald-200 bg-emerald-50/80 p-2">
          <span className="block text-base font-semibold text-emerald-900">
            {summary.confirmedSeats}
          </span>
          <span className="text-[10px] font-medium uppercase text-emerald-700">
            Confirmed
          </span>
        </div>

        <div className="rounded-lg border border-rose-200 bg-rose-50/80 p-2">
          <span className="block text-base font-semibold text-rose-900">
            {summary.declinedCount}
          </span>
          <span className="text-[10px] font-medium uppercase text-rose-700">
            Declined
          </span>
        </div>

        <div className="rounded-lg border border-amber-200 bg-amber-50/80 p-2">
          <span className="block text-base font-semibold text-amber-900">
            {summary.maybeCount}
          </span>
          <span className="text-[10px] font-medium uppercase text-amber-700">
            Maybe
          </span>
        </div>

        <div className="rounded-lg border border-stone-200 bg-white p-2">
          <span className="block text-base font-semibold text-stone-800">
            {summary.pendingCount}
          </span>
          <span className="text-[10px] font-medium uppercase text-stone-500">
            Pending
          </span>
        </div>

        <div className="rounded-lg border border-teal-200 bg-teal-50/80 p-2">
          <span className="block text-base font-semibold text-teal-900">
            {summary.vegetarianCount}
          </span>
          <span className="text-[10px] font-medium uppercase text-teal-700">
            Veg
          </span>
        </div>

        <div className="rounded-lg border border-orange-200 bg-orange-50/80 p-2">
          <span className="block text-base font-semibold text-orange-900">
            {summary.nonVegetarianCount}
          </span>
          <span className="text-[10px] font-medium uppercase text-orange-700">
            Non-veg
          </span>
        </div>
      </div>

      {/* Summary Action Buttons */}
      <div className="flex flex-wrap gap-2 border-t border-[#E8DCC8] pt-1">
        <button
          type="button"
          onClick={() =>
            onUseConfirmedSeatsForBudget?.(summary.confirmedSeats)
          }
          className="flex-1 rounded-lg border border-[#5B1A2B] bg-[#5B1A2B] px-3 py-1.5 text-xs font-semibold text-[#FBF6EE] hover:bg-[#3A0F1C] focus:outline-none focus:ring-2 focus:ring-[#5B1A2B]"
        >
          Use confirmed seats for budget ({summary.confirmedSeats})
        </button>

        <button
          type="button"
          onClick={onAutoSeatConfirmedOnly}
          className="flex-1 rounded-lg border border-[#E8DCC8] bg-[#FFFDF8] px-3 py-1.5 text-xs font-semibold text-[#2B1B14] hover:border-[#5B1A2B] focus:outline-none focus:ring-2 focus:ring-[#5B1A2B]"
        >
          Auto-seat confirmed guests only
        </button>
      </div>
    </div>
  );
}
