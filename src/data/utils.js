// Presentation helpers shared across components.

export function formatDate(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

export function daysUntil(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  const target = new Date(y, m - 1, d);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.ceil((target - today) / 86400000);
}

// Small urgency badge shown on cards: spots-left if nearly full, else days-left.
export function badgeInfo(event) {
  if (event.spotsLeft <= 3) {
    return { urgent: true, label: `${event.spotsLeft} spot${event.spotsLeft === 1 ? "" : "s"} left` };
  }
  const days = daysUntil(event.date);
  return { urgent: false, label: `${days} day${days === 1 ? "" : "s"} left` };
}

export function pctFilled(event) {
  return Math.round(((event.maxDogs - event.spotsLeft) / event.maxDogs) * 100);
}
