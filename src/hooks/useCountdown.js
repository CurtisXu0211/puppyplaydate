import { useState, useEffect } from "react";

/**
 * useCountdown — returns a live, ticking countdown to a target datetime.
 * Powers the registration-deadline / event-start countdown timer described in
 * the project proposal. Re-renders once per second via setInterval.
 *
 * @param {string} targetDate  e.g. "2026-08-05"
 * @param {string} targetTime  e.g. "3:00 PM"
 * @returns {{days:number, hours:number, minutes:number, seconds:number, isPast:boolean}}
 */
export function useCountdown(targetDate, targetTime) {
  const target = parseTarget(targetDate, targetTime);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = target - now;
  const isPast = diff <= 0;
  const clamped = Math.max(0, diff);

  return {
    days: Math.floor(clamped / 86400000),
    hours: Math.floor((clamped % 86400000) / 3600000),
    minutes: Math.floor((clamped % 3600000) / 60000),
    seconds: Math.floor((clamped % 60000) / 1000),
    isPast,
  };
}

// Convert "2026-08-05" + "3:00 PM" into a millisecond timestamp.
function parseTarget(dateStr, timeStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  let hour = 0;
  let minute = 0;
  if (timeStr) {
    const match = /(\d+):(\d+)\s*(AM|PM)?/i.exec(timeStr);
    if (match) {
      hour = Number(match[1]) % 12;
      minute = Number(match[2]);
      if (match[3] && match[3].toUpperCase() === "PM") hour += 12;
    }
  }
  return new Date(y, m - 1, d, hour, minute, 0).getTime();
}
