import styles from './Field.module.css';

// POLE FORMULARZA: ETYKIETA + KONTROLKA (children) + BLAD
export default function Field({ id, label, error, children }) {
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      {children}
      {/* to id kontrolka ma w aria-describedby → czytnik odczyta blad */}
      {error && (
        <p id={`${id}-error`} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}
