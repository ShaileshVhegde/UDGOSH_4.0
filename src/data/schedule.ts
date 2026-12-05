export type ScheduleKind =
  | "registration"
  | "ceremony"
  | "competition"
  | "prize"
  | "conclusion"
  | "greenroom-boys"
  | "greenroom-ladies";

export type ScheduleItem = {
  event: string;
  details?: string;
  venue: string;
  date: string;
  day: 1 | 2;
  dayLabel: string;
  kind: ScheduleKind;
};

export const scheduleData: ScheduleItem[] = [
  // Day 1: 15 December 2026 — Sports Day
  {
    event: "Participant Registration",
    venue: "College Ground & Sports Ground",
    date: "15 December 2026",
    day: 1,
    dayLabel: "Day 1 — Sports Day",
    kind: "registration",
  },
  {
    event: "Cricket",
    venue: "College Ground",
    date: "15 December 2026",
    day: 1,
    dayLabel: "Day 1 — Sports Day",
    kind: "competition",
  },
  {
    event: "Throwball",
    venue: "Sports Ground",
    date: "15 December 2026",
    day: 1,
    dayLabel: "Day 1 — Sports Day",
    kind: "competition",
  },
  {
    event: "Day 1 Conclusion",
    venue: "College Ground",
    date: "15 December 2026",
    day: 1,
    dayLabel: "Day 1 — Sports Day",
    kind: "conclusion",
  },

  // Day 2: 16 December 2026 — Cultural Day
  {
    event: "Participant Registration",
    venue: "Sabha Bhavan",
    date: "16 December 2026",
    day: 2,
    dayLabel: "Day 2 — Cultural Day",
    kind: "registration",
  },
  {
    event: "Inauguration Function",
    venue: "Sabha Bhavan",
    date: "16 December 2026",
    day: 2,
    dayLabel: "Day 2 — Cultural Day",
    kind: "ceremony",
  },
  {
    event: "Cultural Events",
    details:
      "Solo singing, Solo Dance, Group Dance, Mehandi, Paper Dress, Photography, Mob Gaming & Reel Making",
    venue: "Respective Event Venues",
    date: "16 December 2026",
    day: 2,
    dayLabel: "Day 2 — Cultural Day",
    kind: "competition",
  },
  {
    event: "Final Prize Distribution🏆",
    venue: "Sabha Bhavan Hall",
    date: "16 December 2026",
    day: 2,
    dayLabel: "Day 2 — Cultural Day",
    kind: "prize",
  },
  {
    event: "Closing Ceremony",
    venue: "Sabha Bhavan Hall",
    date: "16 December 2026",
    day: 2,
    dayLabel: "Day 2 — Cultural Day",
    kind: "conclusion",
  },
  {
    event: "*Green Room (Boys)",
    venue: "BBA 3rd Year",
    date: "16 December 2026",
    day: 2,
    dayLabel: "Day 2 — Cultural Day",
    kind: "greenroom-boys",
  },
  {
    event: "*Green Room (Ladies)",
    venue: "Inside Sabha bhavan",
    date: "16 December 2026",
    day: 2,
    dayLabel: "Day 2 — Cultural Day",
    kind: "greenroom-ladies",
  },
];

export const scheduleNote =
  "* Event agenda is subject to change. Please check for updates regularly.";
