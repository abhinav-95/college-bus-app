// ─────────────────────────────────────────────
//  src/data/busData.js
//  All the initial bus route data for the app.
//  In the future, this data will come from Firebase.
// ─────────────────────────────────────────────

export const initialRoutes = [
  {
    id: 1,
    name: "Route 1 – Kottayam Town",
    times: ["7:00 AM", "8:30 AM", "12:30 PM", "4:30 PM", "6:00 PM"],
    stops: ["College Gate", "Baker Junction", "Nagampadam", "Kottayam Town"],
    status: "active",
  },
  {
    id: 2,
    name: "Route 2 – Changanacherry",
    times: ["7:15 AM", "9:00 AM", "1:00 PM", "5:00 PM"],
    stops: ["College Gate", "Vaikom Road", "Ettumanoor", "Changanacherry"],
    status: "active",
  },
  {
    id: 3,
    name: "Route 3 – Ernakulam Express",
    times: ["6:45 AM", "5:30 PM"],
    stops: ["College Gate", "Kottayam", "Vaikom", "Ernakulam"],
    status: "active",
  },
  {
    id: 4,
    name: "Route 4 – Pala Campus Link",
    times: ["8:00 AM", "2:00 PM", "5:45 PM"],
    stops: ["College Gate", "Ponkunnam", "Pala Town", "Bharananganam"],
    status: "inactive",
  },
];

export const initialAlerts = [
  {
    id: 1,
    message: "Route 2 delayed by 20 minutes due to traffic at Ettumanoor",
    type: "delay",
    route: "Route 2 – Changanacherry",
    time: "Today, 8:10 AM",
  },
  {
    id: 2,
    message: "Route 3 evening trip cancelled – driver unavailable",
    type: "cancellation",
    route: "Route 3 – Ernakulam Express",
    time: "Yesterday, 3:00 PM",
  },
];

// ── Helpers ──────────────────────────────────

/**
 * Converts a time string like "7:30 AM" into total minutes from midnight.
 * Used to figure out which bus is coming next.
 */
export function timeToMinutes(timeStr) {
  const [timePart, ampm] = timeStr.trim().split(" ");
  let [hours, minutes] = timePart.split(":").map(Number);
  if (ampm === "PM" && hours !== 12) hours += 12;
  if (ampm === "AM" && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

/**
 * Returns the next upcoming bus time from a list of times.
 * Returns null if all buses for the day have passed.
 */
export function getNextTrip(times) {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  return times.find((t) => timeToMinutes(t) > currentMinutes) || null;
}

/**
 * Returns "past", "next", or "upcoming" for a given time string.
 */
export function getTripStatus(timeStr, nextTrip) {
  if (timeStr === nextTrip) return "next";
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  if (timeToMinutes(timeStr) < currentMinutes) return "past";
  return "upcoming";
}

/**
 * Formats the current time as "08:30 AM"
 */
export function formatClock() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm = hours >= 12 ? "PM" : "AM";
  const h = hours % 12 || 12;
  const m = String(minutes).padStart(2, "0");
  return `${h}:${m} ${ampm}`;
}
