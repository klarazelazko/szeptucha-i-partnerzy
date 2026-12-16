// Wszystkie linki menu i stopki w jednym miejscu

// menu główne
export const MAIN_NAV = [
  { to: '/oferta', label: 'Oferta' },
  { to: '/bestiariusz', label: 'Bestiariusz' },
  { to: '/zespol', label: 'Zespół' },
  { to: '/szkola', label: 'Szkoła Szeptania' },
];

// podmenu „Dla klienta”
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

// przycisk w nagłówku
export const PRIMARY_CTA = { to: '/zgloszenie', label: 'Zgłoś zjawisko' };

// kolumny stopki
export const FOOTER_NAV = [
  {
    title: 'NAWIGACJA',
    links: [
      { to: '/oferta', label: 'Oferta usług' },
      { to: '/bestiariusz', label: 'Bestiariusz' },
      { to: '/zespol', label: 'Zespół' },
      { to: '/szkola', label: 'Szkoła Szeptania' },
    ],
  },
  {
    title: 'BIURO KRAKÓW',
    text: 'ul. Kanonicza 14, 31-002 Kraków',
    links: [{ to: '/reklamacja', label: 'Procedura reklamacyjna' }],
  },
];

// numer w pasku dyżuru
export const CONTACT = {
  hotline: '+48 12 400 19 74',
  hotlineHref: 'tel:+48124001974',
};
