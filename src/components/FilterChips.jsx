/**
 * Grupa przycisków-filtrów („chipsów”) z jedną wybraną opcją.
 * Komponent kontrolowany: wybraną wartość (`value`) i jej zmianę (`onChange`)
 * dostaje od rodzica – sam nie trzyma stanu.
 *
 * options: [{ value: 'nocna', label: 'Nocna', count: 4 }]
 * Pusta wartość '' oznacza „Wszystkie”.
 */
import styles from './FilterChips.module.css';

export default function FilterChips({ label, options, value, onChange, allLabel = 'Wszystkie' }) {
  // Na początek listy dokładamy opcję „Wszystkie”
  const allOptions = [{ value: '', label: allLabel }, ...options];

  return (
    // <fieldset> + <legend> grupują przyciski pod wspólnym podpisem (czytnik ekranu go odczyta)
    <fieldset className={styles.group}>
      <legend className={styles.legend}>{label}</legend>
      <div className={styles.chips}>
        {allOptions.map((option) => {
          const isSelected = option.value === value;
          return (
            <button
              key={option.value || 'all'}
              type="button"
              // aria-pressed informuje czytnik ekranu, który przycisk jest włączony
              aria-pressed={isSelected}
              className={isSelected ? `${styles.chip} ${styles.selected}` : styles.chip}
              onClick={() => onChange(option.value)}
            >
              {option.label}
              {/* Licznik nie jest potrzebny przy „Wszystkie” (count = undefined) */}
              {option.count !== undefined && <span className={styles.count}>{option.count}</span>}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
