/**
 * Jedno źródło prawdy dla nawigacji.
 * Z tych tablic korzystają: menu w nagłówku, menu mobilne i stopka –
 * zmiana adresu lub nazwy w jednym miejscu działa w całej aplikacji.
 */

// Główne pozycje menu
export const MAIN_NAV = [
  { to: '/oferta', label: 'Oferta' },
  { to: '/bestiariusz', label: 'Bestiariusz' },
  { to: '/zespol', label: 'Zespół' },
  { to: '/szkola/zapis', label: 'Szkoła Szeptania' },
];

// Podmenu „Dla klienta” – formularze i konto
export const CLIENT_NAV = {
  label: 'Dla klienta',
  items: [
    { to: '/zgloszenie', label: 'Zgłoszenie zjawiska' },
    { to: '/wycena', label: 'Wycena usługi' },
    { to: '/wizyta', label: 'Rezerwacja wizyty' },
    { to: '/zgoda', label: 'Zgoda i wywiad' },
    { to: '/reklamacja', label: 'Reklamacja' },
    { to: '/konto', label: 'Moje zgłoszenia' },
  ],
};

// Główne wezwanie do działania (przycisk w nagłówku)
export const PRIMARY_CTA = { to: '/zgloszenie', label: 'Zgłoś zjawisko' };

// Kolumny stopki
export const FOOTER_NAV = [
  {
    title: 'NAWIGACJA',
    links: [
      { to: '/oferta', label: 'Oferta usług' },
      { to: '/bestiariusz', label: 'Bestiariusz' },
      { to: '/zespol', label: 'Zespół' },
      { to: '/szkola/zapis', label: 'Szkoła Szeptania' },
    ],
  },
  {
    title: 'BIURO KRAKÓW',
    text: 'ul. Kanonicza 14, 31-002 Kraków',
    links: [{ to: '/reklamacja', label: 'Procedura reklamacyjna' }],
  },
];

// Dane kontaktowe używane w pasku dyżuru
export const CONTACT = {
  hotline: '+48 12 400 19 74',
  hotlineHref: 'tel:+48124001974',
};
