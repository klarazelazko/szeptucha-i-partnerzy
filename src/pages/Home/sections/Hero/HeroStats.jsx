/**
 * Trzy liczniki pod hasłem (doświadczenie, gwarancja, regiony).
 * <dl> to lista „nazwa – wartość”, semantycznie pasuje do liczników.
 */
import styles from './HeroStats.module.css';

export default function HeroStats({ stats, className = '' }) {
  return (
    <dl className={`${styles.stats} ${className}`}>
      {stats.map((stat) => (
        <div key={stat.label} className={styles.stat}>
          <dt className={styles.label}>{stat.label}</dt>
          <dd className={styles.value}>{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}
