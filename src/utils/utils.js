// FUNKCJE POMOCNICZE: ZWYKLY JAVASCRIPT BEZ REACTA, UZYWANE W WIELU KOMPONENTACH

// KLASY CSS

// SKLEJA KLASY, POMIJA PUSTE: cx('btn', isActive && 'active') → 'btn active' / 'btn'
export function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// TABLICE

// DZIELI TABLICE NA KAWALKI: chunk([1,2,3,4,5], 2) → [[1,2],[3,4],[5]]
export function chunk(array, size) {
  const result = [];
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  return result;
}

// TEKSTY

// Intl.NumberFormat: CENA PO POLSKU, NP. „1 500 zl”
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

// DO WYSZUKIWANIA: MALE LITERY, BEZ POLSKICH ZNAKOW („POLUDNICA” ZNAJDZIE SIE TEZ Z OGONKAMI)
export function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize('NFD') // litera z ogonkiem → litera + osobny ogonek
    .replace(/[̀-ͯ]/g, '') // usuwa ogonki i kreski
    .replace(/ł/g, 'l'); // l z kreska sie nie rozbija, wiec osobno
}

// „2026-12-21” → { day: '21', month: 'GRU', year: '2026' }
// TNIEMY TEKST, BO new Date() CZYTA TO JAKO UTC I DZIEN MOGLBY SIE PRZESUNAC
const MONTHS_SHORT = ['STY', 'LUT', 'MAR', 'KWI', 'MAJ', 'CZE', 'LIP', 'SIE', 'WRZ', 'PAŹ', 'LIS', 'GRU'];

export function splitDate(isoDate) {
  const [year, month, day] = isoDate.split('-');
  return { day, month: MONTHS_SHORT[Number(month) - 1], year };
}

// ODMIANA: 1 WOLNE MIEJSCE, 4 WOLNE MIEJSCA, 7 WOLNYCH MIEJSC
// Intl.PluralRules ZWRACA KATEGORIE 'one' / 'few' / 'many'
const pluralRules = new Intl.PluralRules('pl-PL');
const SEAT_FORMS = { one: 'wolne miejsce', few: 'wolne miejsca', many: 'wolnych miejsc', other: 'wolnych miejsc' };

export function formatSeats(count) {
  return `${count} ${SEAT_FORMS[pluralRules.select(count)]}`;
}
