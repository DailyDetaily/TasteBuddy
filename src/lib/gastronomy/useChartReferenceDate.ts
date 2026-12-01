import { useEffect, useState, useMemo } from 'react';

function localCalendarKey() {
  const now = new Date();
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return `${now.toDateString()}|${now.getTimezoneOffset()}|${zone}`;
}

/** Refresh date-based aggregates on day/time-zone changes without touching saved records. */
export function useChartReferenceDate(revision?: unknown) {
  const [calendar, setCalendar] = useState(localCalendarKey);
  useEffect(() => {
    const refresh = () => setCalendar(localCalendarKey());
    const timer = window.setInterval(refresh, 60_000);
    window.addEventListener('focus', refresh);
    return () => { window.clearInterval(timer); window.removeEventListener('focus', refresh); };
  }, []);
  return useMemo(() => new Date(), [calendar, revision]);
}
