// Funkcje formatujące teksty

// Intl.NumberFormat: cena po polsku, np. „1 500 zł”
const priceFormatter = new Intl.NumberFormat('pl-PL', {
  style: 'currency',
  currency: 'PLN',
  maximumFractionDigits: 0,
});

export function formatPrice(value) {
  return priceFormatter.format(value);
}

// "nocna" → "Nocna"
export function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// do wyszukiwania: małe litery, bez polskich znaków („poludnica” znajdzie „Południca”)
export function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize('NFD') // „ą” → „a” + ogonek
    .replace(/[̀-ͯ]/g, '') // usuwa ogonki i kreski
    .replace(/ł/g, 'l'); // „ł” się nie rozbija, więc osobno
}

// „2026-12-21” → { day: '21', month: 'GRU', year: '2026' }
// tniemy tekst, bo new Date() czyta to jako UTC i dzień mógłby się przesunąć
const MONTHS_SHORT = ['STY', 'LUT', 'MAR', 'KWI', 'MAJ', 'CZE', 'LIP', 'SIE', 'WRZ', 'PAŹ', 'LIS', 'GRU'];

export function splitDate(isoDate) {
  const [year, month, day] = isoDate.split('-');
  return { day, month: MONTHS_SHORT[Number(month) - 1], year };
}

// odmiana: 1 wolne miejsce, 4 wolne miejsca, 7 wolnych miejsc
// Intl.PluralRules zwraca kategorię 'one' / 'few' / 'many'
const pluralRules = new Intl.PluralRules('pl-PL');
const SEAT_FORMS = { one: 'wolne miejsce', few: 'wolne miejsca', many: 'wolnych miejsc', other: 'wolnych miejsc' };

export function formatSeats(count) {
  return `${count} ${SEAT_FORMS[pluralRules.select(count)]}`;
}
