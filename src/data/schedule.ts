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
  kind: ScheduleKind;
};

export const scheduleData: ScheduleItem[] = [
  {
    event: "Registration📝",
    venue: "Sabha Bhavan",
    time: "9:00 AM - 10:00 AM",
    date: "November 22, 2025",
    kind: "registration",
  },
  {
    event: "Solo singing",
    venue: "BBA 2nd year",
    time: "10:00 AM - 11:30 AM",
    date: "November 22, 2025",
    kind: "competition",
  },
  {
    event: "Solo Dance",
    venue: "Sabha Bhavan",
    time: "9:30 AM - 11:30 AM",
    date: "November 22, 2025",
    kind: "competition",
  },
  {
    event: "Group Dance",
    venue: "Sabha Bhavan",
    time: "11:30 AM - 2:00 PM",
    date: "November 22, 2025",
    kind: "competition",
  },
  {
    event: "Mehandi",
    venue: "Ground",
    time: "9:30 AM - 11:30 AM",
    date: "November 22, 2025",
    kind: "competition",
  },
  {
    event: "Paper Dress",
    venue: "Ruby",
    time: "9:30 AM - 12:00 PM",
    date: "November 22, 2025",
    kind: "competition",
  },
  {
    event: "Photography",
    venue: "Campus & Computer Lab",
    time: "9:00 AM - 4:00 PM",
    date: "November 22, 2025",
    kind: "competition",
  },
  {
    event: "Mob Gaming",
    venue: "Computer Lab",
    time: "10:00 AM - 3:00 PM",
    date: "November 22, 2025",
    kind: "competition",
  },
  {
    event: "Reel Making",
    venue: "Campus & Computer Lab",
    time: "10:00 AM - 3:00 PM",
    date: "November 22, 2025",
    kind: "competition",
  },
  {
    event: "Cricket",
    venue: "College Ground",
    time: "9:00 AM - 3:00 PM",
    date: "November 22, 2025",
    kind: "competition",
  },
  {
    event: "Throwball",
    venue: "Sports Ground",
    time: "9:30 AM - 2:30 PM",
    date: "November 22, 2025",
    kind: "competition",
  },
  {
    event: "Prize Distribution🏆",
    venue: "Sabha Bhavan Hall",
    time: "4:00 PM",
    date: "November 22, 2025",
    kind: "prize",
  },
  {
    event: "*Green Room (Boys)",
    venue: "BBA 3rd Year",
    kind: "greenroom-boys",
  },
  {
    event: "*Green Room (Ladies)",
    venue: "Inside Sabha bhavan",
    kind: "greenroom-ladies",
  },
];

export const scheduleNote =
  "* Schedule is subject to change. Please check for updates regularly.";
