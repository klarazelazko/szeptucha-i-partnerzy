/**
 * Małe ikony SVG (strzałki, „rozwiń”, menu).
 * Zamiast ładować cały font ikon (Material Symbols) rysujemy tylko te kształty,
 * których używamy. Ikona ma rozmiar 1em i kolor currentColor, czyli dopasowuje się
 * do rozmiaru i koloru tekstu rodzica – stylujemy ją tak jak zwykły tekst.
 */

// Ścieżki SVG skopiowane z zestawu Material Symbols (układ współrzędnych 0..960)
const PATHS = {
  arrowForward: 'M647-440H160v-80h487L423-744l57-56 320 320-320 320-57-56 224-224Z',
  chevronLeft: 'M560-240 320-480l240-240 56 56-184 184 184 184-56 56Z',
  chevronRight: 'M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z',
  expandMore: 'M480-345 240-585l56-56 184 184 184-184 56 56-240 240Z',
  menu: 'M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z',
  close: 'm256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z',
};

export default function Icon({ name, className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 -960 960 960"
      width="1em"
      height="1em"
      fill="currentColor"
      // ikona jest ozdobą – czytnik ekranu ją pomija (opis daje tekst lub aria-label przycisku)
      aria-hidden="true"
      focusable="false"
      style={{ display: 'inline-block', flexShrink: 0, verticalAlign: 'middle' }}
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
