/**
 * Słowniki – etykiety i opisy wartości używanych w danych JSON.
 * W JSON-ie trzymamy krótkie klucze (np. "przeganianie"),
 * a tu – teksty do wyświetlenia. Kolejność kluczy = kolejność filtrów.
 */

export const SERVICE_CATEGORIES = {
  przeganianie: { label: 'Przeganianie', icon: '🔥', description: 'Zmora, bies, licho – wyprowadzka bez okresu wypowiedzenia.' },
  negocjacje: { label: 'Negocjacje i ugody', icon: '🤝', description: 'Utopiec, borowy, południca – da się dogadać.' },
  opieka: { label: 'Opieka', icon: '🥛', description: 'Abonamenty dla dobrych duchów domu.' },
  ochrona: { label: 'Ochrona', icon: '🧿', description: 'Amulety, wianki i czerwone wstążki.' },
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

export const DIFFICULTY_LABELS = ['', 'bardzo łatwa', 'łatwa', 'średnia', 'trudna', 'ekstremalna'];
