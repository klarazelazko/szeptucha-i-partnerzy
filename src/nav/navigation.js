// WSZYSTKIE LINKI MENU I STOPKI W JEDNYM MIEJSCU

// MENU GLOWNE
export const MAIN_NAV = [
  { to: '/oferta', label: 'Oferta' },
  { to: '/bestiariusz', label: 'Bestiariusz' },
  { to: '/zespol', label: 'Zespół' },
  { to: '/szkola', label: 'Szkoła Szeptania' },
];

// PODMENU „DLA KLIENTA”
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

// PRZYCISK W NAGLOWKU
export const PRIMARY_CTA = { to: '/zgloszenie', label: 'Zgłoś zjawisko' };

// KOLUMNY STOPKI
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

// NUMER W PASKU DYZURU
export const CONTACT = {
  hotline: '+48 12 400 19 74',
  hotlineHref: 'tel:+48124001974',
};
