import styles from './HeroStats.module.css';

// Trzy liczniki pod hasłem; <dl> = lista „nazwa – wartość”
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
