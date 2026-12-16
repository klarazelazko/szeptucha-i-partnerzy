// Słowniki: klucz z JSON-a → tekst do wyświetlenia; kolejność = kolejność filtrów

// icon: nazwa z components/ui/Icon.jsx
export const SERVICE_CATEGORIES = {
  przeganianie: { label: 'Przeganianie', icon: 'fire', description: 'Zmora, bies, licho – wyprowadzka bez okresu wypowiedzenia.' },
  negocjacje: { label: 'Negocjacje i ugody', icon: 'handshake', description: 'Utopiec, borowy, południca – da się dogadać.' },
  opieka: { label: 'Opieka', icon: 'home', description: 'Abonamenty dla dobrych duchów domu.' },
  ochrona: { label: 'Ochrona', icon: 'shield', description: 'Amulety, wianki i czerwone wstążki.' },
};

export const CREATURE_TYPES = {
  domowa: 'Domowa',
  wodna: 'Wodna',
  leśna: 'Leśna',
  polna: 'Polna',
  nocna: 'Nocna',
};

export const CREATURE_CHARACTERS = {
  wroga: 'Wroga',
  neutralna: 'Neutralna',
  przyjazna: 'Przyjazna',
};

// indeks = poziom 1–5 (0 pusty)
export const DIFFICULTY_LABELS = ['', 'bardzo łatwa', 'łatwa', 'średnia', 'trudna', 'ekstremalna'];
