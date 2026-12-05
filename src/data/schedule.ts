export type ScheduleKind =
  | "registration"
  | "competition"
  | "prize"
  | "greenroom-boys"
  | "greenroom-ladies";

export type ScheduleItem = {
  event: string;
  venue: string;
  time?: string;
  date?: string;
  day?: number;
  dayLabel?: string;
  kind: ScheduleKind;
};

export const scheduleData: ScheduleItem[] = [
  // Day 1: 15 December 2026 — Sports Day
  {
    event: "Cricket",
    venue: "College Ground",
    time: "9:00 AM - 3:00 PM",
    date: "15 December 2026",
    day: 1,
    dayLabel: "Day 1 — Sports Day",
    kind: "competition",
  },
  {
    event: "Throwball",
    venue: "Sports Ground",
    time: "9:30 AM - 2:30 PM",
    date: "15 December 2026",
    day: 1,
    dayLabel: "Day 1 — Sports Day",
    kind: "competition",
  },

  // Day 2: 16 December 2026 — Cultural Day
  {
    event: "Registration📝",
    venue: "Sabha Bhavan",
    time: "9:00 AM - 10:00 AM",
    date: "16 December 2026",
    day: 2,
    dayLabel: "Day 2 — Cultural Day",
    kind: "registration",
  },
  {
    event: "Solo singing",
    venue: "BBA 2nd year",
    time: "10:00 AM - 11:30 AM",
    date: "16 December 2026",
    day: 2,
    dayLabel: "Day 2 — Cultural Day",
    kind: "competition",
  },
  {
    event: "Solo Dance",
    venue: "Sabha Bhavan",
    time: "9:30 AM - 11:30 AM",
    date: "16 December 2026",
    day: 2,
    dayLabel: "Day 2 — Cultural Day",
    kind: "competition",
  },
  {
    event: "Group Dance",
    venue: "Sabha Bhavan",
    time: "11:30 AM - 2:00 PM",
    date: "16 December 2026",
    day: 2,
    dayLabel: "Day 2 — Cultural Day",
    kind: "competition",
  },
  {
    event: "Mehandi",
    venue: "Ground",
    time: "9:30 AM - 11:30 AM",
    date: "16 December 2026",
    day: 2,
    dayLabel: "Day 2 — Cultural Day",
    kind: "competition",
  },
  {
    event: "Paper Dress",
    venue: "Ruby",
    time: "9:30 AM - 12:00 PM",
    date: "16 December 2026",
    day: 2,
    dayLabel: "Day 2 — Cultural Day",
    kind: "competition",
  },
  {
    event: "Photography",
    venue: "Campus & Computer Lab",
    time: "9:00 AM - 4:00 PM",
    date: "16 December 2026",
    day: 2,
    dayLabel: "Day 2 — Cultural Day",
    kind: "competition",
  },
  {
    event: "Mob Gaming",
    venue: "Computer Lab",
    time: "10:00 AM - 3:00 PM",
    date: "16 December 2026",
    day: 2,
    dayLabel: "Day 2 — Cultural Day",
    kind: "competition",
  },
  {
    event: "Reel Making",
    venue: "Campus & Computer Lab",
    time: "10:00 AM - 3:00 PM",
    date: "16 December 2026",
    day: 2,
    dayLabel: "Day 2 — Cultural Day",
    kind: "competition",
  },
  {
    event: "Prize Distribution🏆",
    venue: "Sabha Bhavan Hall",
    time: "4:00 PM",
    date: "16 December 2026",
    day: 2,
    dayLabel: "Day 2 — Cultural Day",
    kind: "prize",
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
  "* Schedule is subject to change. Please check for updates regularly.";
