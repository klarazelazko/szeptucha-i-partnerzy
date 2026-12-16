import styles from './FilterChips.module.css';

// Przyciski-filtry z jedną wybraną opcją; '' = „Wszystkie”
// komponent kontrolowany: value i onChange przychodzą od rodzica
export default function FilterChips({ label, options, value, onChange, allLabel = 'Wszystkie' }) {
  const allOptions = [{ value: '', label: allLabel }, ...options];

  return (
    // fieldset + legend: wspólny podpis grupy (dla czytnika ekranu)
    <fieldset className={styles.group}>
      <legend className={styles.legend}>{label}</legend>
      <div className={styles.chips}>
        {allOptions.map((option) => {
          const isSelected = option.value === value;
          return (
            <button
              key={option.value || 'all'}
              type="button"
              // aria-pressed: który filtr jest włączony
              aria-pressed={isSelected}
              className={isSelected ? `${styles.chip} ${styles.selected}` : styles.chip}
              onClick={() => onChange(option.value)}
            >
              {option.label}
              {/* „Wszystkie” bez licznika */}
              {option.count !== undefined && <span className={styles.count}>{option.count}</span>}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
