import { useCountdown } from "../hooks/useCountdown.js";

/**
 * CountdownBadge — a live ticking timer to the event start, fulfilling the
 * proposal's "countdown timer showing registration deadline / event start".
 * Uses the useCountdown hook so it updates every second.
 */
export default function CountdownBadge({ date, time }) {
  const { days, hours, minutes, seconds, isPast } = useCountdown(date, time);

  if (isPast) {
    return <span className="tag tag-neutral">Event started</span>;
  }

  const pad = (n) => String(n).padStart(2, "0");
  return (
    <span className="tag tag-accent" title="Time until this playdate begins">
      Starts in {days > 0 ? `${days}d ` : ""}
      {pad(hours)}:{pad(minutes)}:{pad(seconds)}
    </span>
  );
}
