// Opcje formularza /zgloszenie; ceny jako liczby, bo kosztorys je sumuje

// value = klucze kategorii oferty → usługę da się zaznaczyć z ?istota=…
export const SERVICE_OPTIONS = [
  { value: 'przeganianie', label: 'Przeganianie i eksmisja', description: 'Zmory, biesy, strzygi i byty nocne.', price: 450 },
  { value: 'negocjacje', label: 'Negocjacje i ugoda', description: 'Południce, borowi, utopce oraz spory graniczne.', price: 540 },
  { value: 'ochrona', label: 'Ochrona progów', description: 'Wianki, amulety, wstążki i zabezpieczenie domu.', price: 95 },
  { value: 'opieka', label: 'Opieka nad domowikiem', description: 'Mediacje pojednawcze i abonament kwartalny.', price: 89 },
];

// checkboxy; w stanie tablica zaznaczonych value
export const SYMPTOM_OPTIONS = [
  { value: 'stukanie', label: 'Stukanie lub kroki po zmroku' },
  { value: 'ciezar', label: 'Ciężar na piersi i bezsenność' },
  { value: 'drobiazgi', label: 'Znikające klucze lub drobiazgi' },
  { value: 'mokre-slady', label: 'Mokre ślady lub zapach mułu' },
  { value: 'klotnie', label: 'Nagłe kłótnie i psujące się sprzęty' },
  { value: 'chlod', label: 'Nienaturalny chłód w jednym pokoju' },
];

// price = dopłata; shortLabel do potwierdzenia
export const URGENCY_OPTIONS = [
  { value: 'standard', label: 'Tryb standardowy (48–72 godz.)', shortLabel: 'Standardowy (48–72 godz.)', description: 'Planowa wizyta w godzinach aktywności bytu', price: 0 },
  { value: 'pilny', label: 'Pilny dyżur nocny 24/7', shortLabel: 'Pilny dyżur nocny 24/7', description: 'Wyjazd tej samej nocy (+350 zł)', price: 350 },
];

// price = dopłata za dojazd
export const REGION_OPTIONS = [
  { value: 'krakow', label: 'Kraków i okolice do 45 km (0 zł)', shortLabel: 'Kraków / Małopolska', price: 0 },
  { value: 'podlasie', label: 'Podlasie / Supraśl do 45 km (0 zł)', shortLabel: 'Podlasie / Supraśl', price: 0 },
  { value: 'inny', label: 'Inny region Polski (+180 zł ryczałt)', shortLabel: 'Inny region Polski', price: 180 },
];

// findOption(REGION_OPTIONS, 'inny') → { …, price: 180 }
export function findOption(options, value) {
  return options.find((option) => option.value === value);
}
