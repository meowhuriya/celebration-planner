"use client";

import type { RsvpSummary } from "@/lib/rsvp/types";

interface RsvpKpiCardsProps {
  totalContacts: number;
  totalExpectedHeadcount: number;
  summary: RsvpSummary;
}

export function RsvpKpiCards({
  totalContacts,
  totalExpectedHeadcount,
  summary,
}: RsvpKpiCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
      {/* Card 1: Total Invited */}
      <div className="rounded-xl border border-[#E8DCC8] bg-[#FBF6EE] p-3.5 shadow-2xs">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.08em] text-[#6B5848]">
          <span>Total Invited</span>
          <span className="text-base">👥</span>
        </div>
        <div className="mt-1.5 flex items-baseline gap-1.5">
          <span className="text-2xl font-bold text-[#2B1B14]">
            {totalContacts}
          </span>
          <span className="text-xs font-medium text-[#6B5848]">contacts</span>
        </div>
        <p className="mt-0.5 text-[11px] text-[#6B5848]">
          {totalExpectedHeadcount} expected headcount
        </p>
      </div>

      {/* Card 2: Confirmed Attending */}
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-3.5 shadow-2xs">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.08em] text-emerald-800">
          <span>Confirmed Attending (Headcount)</span>
          <span className="text-base">✅</span>
        </div>
        <div className="mt-1.5 flex items-baseline gap-1.5">
          <span className="text-2xl font-bold text-emerald-900">
            {summary.confirmedSeats}
          </span>
          <span className="text-xs font-semibold text-emerald-700">seats</span>
        </div>
        <p className="mt-0.5 text-[11px] text-emerald-700">
          {summary.confirmedGuestsCount} party leads confirmed
        </p>
      </div>

      {/* Card 3: Declined / Pending */}
      <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-3.5 shadow-2xs">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.08em] text-rose-800">
          <span>Pending / Declined</span>
          <span className="text-base">⏳</span>
        </div>
        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="text-xl font-bold text-stone-700">
            {summary.pendingCount}{" "}
            <span className="text-xs font-normal text-stone-500">pending</span>
          </span>
          <span className="text-stone-300">|</span>
          <span className="text-xl font-bold text-rose-900">
            {summary.declinedCount}{" "}
            <span className="text-xs font-normal text-rose-700">declined</span>
          </span>
        </div>
        <p className="mt-0.5 text-[11px] text-[#6B5848]">
          {summary.maybeCount > 0
            ? `${summary.maybeCount} tentative (maybe)`
            : "Awaiting responses"}
        </p>
      </div>

      {/* Card 4: Caterer Meal Breakdown */}
      <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-3.5 shadow-2xs">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.08em] text-teal-800">
          <span>Meal Breakdown (Veg / Non-Veg / etc.)</span>
          <span className="text-base">🍽️</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-md bg-teal-100/80 px-2 py-0.5 text-[11px] font-semibold text-teal-900">
            🥦 Veg: {summary.vegetarianCount}
          </span>
          <span className="inline-flex items-center gap-1 rounded-md bg-orange-100/80 px-2 py-0.5 text-[11px] font-semibold text-orange-900">
            🍗 Non-veg: {summary.nonVegetarianCount}
          </span>
          {summary.eitherCount > 0 && (
            <span className="inline-flex items-center gap-1 rounded-md bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-700">
              🍽️ Any: {summary.eitherCount}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
