import { useCallback, useEffect, useState } from 'react';

// WLASNY HOOK KARUZELI: SAMA LOGIKA (index, next, prev, pause), BEZ WYGLADU
// interval = CO ILE MS PRZELACZAC, 0 = BEZ AUTO
export function useCarousel(count, { interval = 0 } = {}) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // % zawija indeks: po ostatnim slajdzie pierwszy, przed pierwszym ostatni
  // useCallback: ta sama funkcja miedzy renderami (jest w zaleznosciach useEffect)
  const goTo = useCallback((target) => setIndex(((target % count) + count) % count), [count]);
  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!interval || isPaused || prefersReducedMotion || count < 2) return undefined; // bez auto, gdy uzytkownik nie chce animacji

    // efekt odpala sie po kazdej zmianie index, wiec timer liczy od nowa
    const timer = setTimeout(() => goTo(index + 1), interval);
    // cleanup: kasuje stary timer
    return () => clearTimeout(timer);
  }, [index, isPaused, interval, count, goTo]);

  return {
    index,
    next,
    prev,
    pause: () => setIsPaused(true),
    resume: () => setIsPaused(false),
  };
}
