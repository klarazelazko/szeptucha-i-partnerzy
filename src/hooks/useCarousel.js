import { useCallback, useEffect, useState } from 'react';

// Własny hook karuzeli: sama logika (index, next, prev, pauza), bez wyglądu
// interval = co ile ms przełączać, 0 = bez auto
export function useCarousel(count, { interval = 0 } = {}) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // % zawija indeks: po ostatnim slajdzie pierwszy, przed pierwszym ostatni
  // useCallback: ta sama funkcja między renderami (jest w zależnościach useEffect)
  const goTo = useCallback((target) => setIndex(((target % count) + count) % count), [count]);
  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!interval || isPaused || prefersReducedMotion || count < 2) return undefined; // bez auto, gdy użytkownik nie chce animacji

    // efekt odpala się po każdej zmianie index, więc timer liczy od nowa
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
