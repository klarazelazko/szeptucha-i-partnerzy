import styles from './EmptyState.module.css';

// KOMUNIKAT „BRAK WYNIKOW” / „NIE ZNALEZIONO”
// headingLevel: 1, GDY ZASTEPUJE CALA STRONE; tone: 'light' | 'dark'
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
