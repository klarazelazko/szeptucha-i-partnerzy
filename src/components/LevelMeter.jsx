/**
 * Wskaźnik poziomu 1–5 w postaci kropek (np. trudność usługi,
 * poziom zagrożenia istoty). Używany w kilku widokach – stąd osobny komponent.
 */
import styles from './LevelMeter.module.css';

export default function LevelMeter({ value, max = 5, label }) {
  return (
    <span className={styles.meter} title={`${label}: ${value}/${max}`}>
      <span className="visually-hidden">{`${label}: ${value} na ${max}`}</span>
      {/* Array.from tworzy tablicę [0, 1, 2, 3, 4], po której iterujemy */}
      {Array.from({ length: max }, (_, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={i < value ? `${styles.dot} ${styles.filled}` : styles.dot}
        />
      ))}
    </span>
  );
}
