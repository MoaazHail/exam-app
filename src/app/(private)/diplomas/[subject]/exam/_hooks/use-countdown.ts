'use client';

import { useEffect, useState } from 'react';

/**
 * Milliseconds left until `endsAt`, recomputed from the clock every second.
 * Reading the clock (instead of decrementing a counter) keeps the countdown
 * correct across refreshes and backgrounded tabs. Null means "not running".
 */
export function useCountdown(endsAt: number | null) {
  const [remainingMs, setRemainingMs] = useState<number | null>(null);

  useEffect(() => {
    if (endsAt === null) {
      setRemainingMs(null);
      return;
    }

    const tick = () => setRemainingMs(Math.max(0, endsAt - Date.now()));

    tick();
    const interval = setInterval(tick, 1000);

    return () => clearInterval(interval);
  }, [endsAt]);

  return remainingMs;
}
