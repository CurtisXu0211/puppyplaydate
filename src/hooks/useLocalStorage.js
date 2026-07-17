import { useState, useEffect } from "react";

/**
 * useLocalStorage — a small custom hook that mirrors useState but persists the
 * value to localStorage, so the user's changes (registrations, comments, etc.)
 * survive a page refresh. This is our "mock backend" per the project spec.
 *
 * @param {string} key   localStorage key
 * @param {*} initial    initial value used only when nothing is stored yet
 */
export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage full or unavailable — fail silently, app still works in-memory
    }
  }, [key, value]);

  return [value, setValue];
}
