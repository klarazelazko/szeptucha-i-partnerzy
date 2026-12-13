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
