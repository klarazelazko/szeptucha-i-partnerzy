/**
 * Własny hook z logiką karuzeli – bez żadnego wyglądu, więc można go użyć
 * w dowolnej karuzeli (opinie, bestiariusz…).
 *
 * @param {number} count       liczba stron/slajdów
 * @param {object} options
 * @param {number} options.interval  co ile ms przełączać automatycznie (0 = bez autoodtwarzania)
 * @returns {{ index, next, prev, pause, resume }}
 */
import { useCallback, useEffect, useState } from 'react';

export function useCarousel(count, { interval = 0 } = {}) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Operator % „zawija” indeks: po ostatniej stronie wracamy do pierwszej i odwrotnie
  const goTo = useCallback((target) => setIndex(((target % count) + count) % count), [count]);
  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!interval || isPaused || prefersReducedMotion || count < 2) return undefined;

    // Timer liczy od nowa po każdej zmianie strony – także po kliknięciu strzałki
    const timer = setTimeout(() => goTo(index + 1), interval);
    // Sprzątanie: kasujemy timer przy zmianie strony lub odmontowaniu komponentu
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
