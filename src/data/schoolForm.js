/**
 * Stałe formularza zapisu do Szkoły Szeptania.
 * Same zjazdy (daty, ceny, miejsca) są w schoolSessions.json – tu tylko opcje pól.
 */

// Lista „Doświadczenie” – value trafia do stanu formularza, label widzi użytkownik
export const EXPERIENCE_OPTIONS = [
  { value: 'poczatkujacy', label: 'Początkujący — pierwsze zetknięcie' },
  { value: 'domowy', label: 'Praktykujący domowo' },
  { value: 'czeladnik', label: 'Czeladnik / zielarz' },
];

// Maksymalna liczba osób w grupie (napis w nagłówku strony)
export const GROUP_LIMIT = 12;
