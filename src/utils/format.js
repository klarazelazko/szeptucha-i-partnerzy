/**
 * Funkcje pomocnicze do formatowania tekstów.
 * Intl.NumberFormat formatuje liczby zgodnie z polskimi zasadami (np. "1 500 zł").
 */
const priceFormatter = new Intl.NumberFormat('pl-PL', {
  style: 'currency',
  currency: 'PLN',
  maximumFractionDigits: 0,
});

export function formatPrice(value) {
  return priceFormatter.format(value);
}

/** Pierwsza litera wielka: "nocna" → "Nocna" */
export function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Normalizacja tekstu do wyszukiwania: małe litery i bez polskich znaków,
 * żeby „poludnica” znalazło „Południca”.
 * normalize('NFD') rozbija „ą” na „a” + znak diakrytyczny, który potem usuwamy.
 * Litera „ł” się nie rozbija, więc zamieniamy ją osobno.
 */
export function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ł/g, 'l');
}

/**
 * Rozbija datę z JSON-a („2026-12-21”) na części do kafelka z datą: 21 / GRU / 2026.
 * Tniemy tekst zamiast używać new Date(), bo Date czyta taki zapis jako czas UTC
 * i w niektórych strefach czasowych dzień mógłby się przesunąć.
 */
const MONTHS_SHORT = ['STY', 'LUT', 'MAR', 'KWI', 'MAJ', 'CZE', 'LIP', 'SIE', 'WRZ', 'PAŹ', 'LIS', 'GRU'];

export function splitDate(isoDate) {
  const [year, month, day] = isoDate.split('-');
  return { day, month: MONTHS_SHORT[Number(month) - 1], year };
}

/**
 * Liczba wolnych miejsc z poprawną polską odmianą:
 * 1 wolne miejsce, 4 wolne miejsca, 7 wolnych miejsc.
 * Intl.PluralRules zna reguły odmiany i zwraca kategorię: 'one', 'few' albo 'many'.
 */
const pluralRules = new Intl.PluralRules('pl-PL');
const SEAT_FORMS = { one: 'wolne miejsce', few: 'wolne miejsca', many: 'wolnych miejsc', other: 'wolnych miejsc' };

export function formatSeats(count) {
  return `${count} ${SEAT_FORMS[pluralRules.select(count)]}`;
}
