"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

/**
 * "Today" has to be sourced from the browser (the server only knows UTC), but
 * the first render must match the server HTML. So the provider starts with the
 * server's date — identical on both sides — and switches to the visitor's local
 * date right after hydration. Components that show a date use `useTodayDate`
 * so an untouched date follows the switch without a hydration mismatch.
 */
function localTodayISO(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const TodayContext = createContext<string | null>(null);

export function TodayProvider({
  serverToday,
  children,
}: {
  serverToday: string;
  children: ReactNode;
}) {
  const [today, setToday] = useState(serverToday);

  useEffect(() => {
    const sync = () => {
      const local = localTodayISO();
      setToday((current) => (current === local ? current : local));
    };
    sync();

    // Keep the date correct when the app stays open across midnight.
    const timer = window.setInterval(sync, 60_000);
    const onVisible = () => {
      if (document.visibilityState === "visible") sync();
    };
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  return <TodayContext.Provider value={today}>{children}</TodayContext.Provider>;
}

export function useToday(): string {
  return useContext(TodayContext) ?? localTodayISO();
}

/**
 * Date state for a day view: seeded with the server's date so SSR and the
 * first client render agree, then moved to the local date once known — unless
 * the visitor already picked a date.
 */
export function useTodayDate(): [string, (date: string) => void] {
  const today = useToday();
  const [date, setDate] = useState(today);
  const picked = useRef(false);

  useEffect(() => {
    if (!picked.current) setDate(today);
  }, [today]);

  const updateDate = useCallback((next: string) => {
    picked.current = true;
    setDate(next);
  }, []);

  return [date, updateDate];
}
