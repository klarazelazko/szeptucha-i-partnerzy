/**
 * Komunikat wyświetlany, gdy filtry nie zwróciły wyników albo nie ma obiektu.
 * headingLevel: gdy EmptyState zastępuje całą stronę, przekazujemy 1 (nagłówek <h1>).
 * tone: 'light' (jasne widoki z Lab I) albo 'dark' (Oferta, Bestiariusz).
 */
import styles from './EmptyState.module.css';

export default function EmptyState({ title, headingLevel = 3, tone = 'light', children }) {
  // Nazwa tagu w zmiennej z wielkiej litery – React wyrenderuje <h1>, <h3> itd.
  const Heading = `h${headingLevel}`;

  return (
    <div className={`${styles.empty} ${styles[tone]}`} role="status">
      <p className={styles.icon} aria-hidden="true">🕯️</p>
      <Heading className={styles.title}>{title}</Heading>
      {children}
    </div>
  );
}
