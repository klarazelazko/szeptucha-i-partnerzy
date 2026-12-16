import styles from './LevelMeter.module.css';

// POZIOM 1–5 W KROPKACH (TRUDNOSC USLUGI, ZAGROZENIE ISTOTY)
export default function LevelMeter({ value, max = 5, label }) {
  return (
    <span className={styles.meter} title={`${label}: ${value}/${max}`}>
      <span className="visually-hidden">{`${label}: ${value} na ${max}`}</span>
      {/* Array.from({ length: 5 }) → 5 kropek; pelne do value */}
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
