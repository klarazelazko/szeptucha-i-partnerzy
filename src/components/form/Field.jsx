/**
 * Pole formularza: etykieta + kontrolka (children) + komunikat błędu.
 * Sama kontrolka (<input>, <select>, <textarea>) jest przekazywana jako children,
 * więc Field nie musi znać jej typu – tylko ją „opakowuje”.
 *
 * @param {string} id     id kontrolki – etykieta wskazuje ją przez htmlFor
 * @param {string} label  tekst etykiety
 * @param {string} error  komunikat błędu (gdy pusty – nic nie pokazujemy)
 */
import styles from './Field.module.css';

export default function Field({ id, label, error, children }) {
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      {children}
      {/* id błędu podajemy kontrolce w aria-describedby – czytnik ekranu go odczyta */}
      {error && (
        <p id={`${id}-error`} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}
