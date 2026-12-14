/**
 * Opcje formularza „Zgłoś zjawisko” (/zgloszenie).
 * Trzymamy je poza komponentem: formularz tylko je wyświetla (.map),
 * a kosztorys szuka w nich cen. Nowa usługa = nowy wpis tutaj, bez zmian w JSX.
 *
 * Ceny są w złotych jako liczby, żeby dało się je dodawać w kosztorysie.
 */

// Rodzaj usługi – klucze takie same jak kategorie oferty (SERVICE_CATEGORIES),
// dzięki temu możemy zaznaczyć usługę na podstawie istoty z adresu ?istota=…
export const SERVICE_OPTIONS = [
  { value: 'przeganianie', label: 'Przeganianie i eksmisja', description: 'Zmory, biesy, strzygi i byty nocne.', price: 450 },
  { value: 'negocjacje', label: 'Negocjacje i ugoda', description: 'Południce, borowi, utopce oraz spory graniczne.', price: 540 },
  { value: 'ochrona', label: 'Ochrona progów', description: 'Wianki, amulety, wstążki i zabezpieczenie domu.', price: 95 },
  { value: 'opieka', label: 'Opieka nad domowikiem', description: 'Mediacje pojednawcze i abonament kwartalny.', price: 89 },
];

// Objawy do zaznaczenia (checkboxy) – w stanie formularza trzymamy tablicę wybranych `value`
export const SYMPTOM_OPTIONS = [
  { value: 'stukanie', label: 'Stukanie lub kroki po zmroku' },
  { value: 'ciezar', label: 'Ciężar na piersi i bezsenność' },
  { value: 'drobiazgi', label: 'Znikające klucze lub drobiazgi' },
  { value: 'mokre-slady', label: 'Mokre ślady lub zapach mułu' },
  { value: 'klotnie', label: 'Nagłe kłótnie i psujące się sprzęty' },
  { value: 'chlod', label: 'Nienaturalny chłód w jednym pokoju' },
];

// Tryb wyjazdu – dopłata dodawana do kosztorysu.
// shortLabel = krótsza nazwa do podsumowania na ekranie potwierdzenia
export const URGENCY_OPTIONS = [
  { value: 'standard', label: 'Tryb standardowy (48–72 godz.)', shortLabel: 'Standardowy (48–72 godz.)', description: 'Planowa wizyta w godzinach aktywności bytu', price: 0 },
  { value: 'pilny', label: 'Pilny dyżur nocny 24/7', shortLabel: 'Pilny dyżur nocny 24/7', description: 'Wyjazd tej samej nocy (+350 zł)', price: 350 },
];

// Region – dopłata za dojazd (shortLabel jak wyżej)
export const REGION_OPTIONS = [
  { value: 'krakow', label: 'Kraków i okolice do 45 km (0 zł)', shortLabel: 'Kraków / Małopolska', price: 0 },
  { value: 'podlasie', label: 'Podlasie / Supraśl do 45 km (0 zł)', shortLabel: 'Podlasie / Supraśl', price: 0 },
  { value: 'inny', label: 'Inny region Polski (+180 zł ryczałt)', shortLabel: 'Inny region Polski', price: 180 },
];

/** Szuka opcji po wartości, np. findOption(REGION_OPTIONS, 'inny') → { …, price: 180 } */
export function findOption(options, value) {
  return options.find((option) => option.value === value);
}
