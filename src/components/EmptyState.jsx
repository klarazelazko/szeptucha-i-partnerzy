import styles from './EmptyState.module.css';

// Komunikat „brak wyników” / „nie znaleziono”
// headingLevel: 1, gdy zastępuje całą stronę; tone: 'light' | 'dark'
export default function EmptyState({ title, headingLevel = 3, tone = 'light', children }) {
  // tag w zmiennej z wielkiej litery → React renderuje <h1>, <h3> itd.
  const Heading = `h${headingLevel}`;

  return (
    <div className={`${styles.empty} ${styles[tone]}`} role="status">
      <p className={styles.icon} aria-hidden="true">🕯️</p>
      <Heading className={styles.title}>{title}</Heading>
      {children}
    </div>
  );
}
