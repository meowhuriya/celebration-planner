import type { EventEssentials } from "@/lib/rsvp/types";
import type { Guest } from "@/lib/seating";

export const DEFAULT_EVENT_ESSENTIALS: EventEssentials = {
  t: "celebration",
  h: "Host",
  d: new Date().toISOString().split("T")[0],
  c: "City",
  v: "Venue",
  th: "Festive",
};

export const SAMPLE_GUESTS: Guest[] = [
  {
    id: "sample-1",
    name: "Aarav Sharma",
    partySize: 2,
    foodChoice: "vegetarian",
  },
  {
    id: "sample-2",
    name: "Priya Patel",
    partySize: 1,
    foodChoice: "vegetarian",
  },
  {
    id: "sample-3",
    name: "Vikram Malhotra",
    partySize: 2,
    foodChoice: "non-vegetarian",
  },
];
