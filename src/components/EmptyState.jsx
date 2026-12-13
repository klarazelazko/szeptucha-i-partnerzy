/**
 * Komunikat wyświetlany, gdy filtry nie zwróciły wyników albo nie ma obiektu.
 * headingLevel: gdy EmptyState zastępuje całą stronę, przekazujemy 1 (nagłówek <h1>).
 */
import styles from './EmptyState.module.css';

export default function EmptyState({ title, headingLevel = 3, children }) {
  // Nazwa tagu w zmiennej z wielkiej litery – React wyrenderuje <h1>, <h3> itd.
  const Heading = `h${headingLevel}`;

  return (
    <div className={styles.empty} role="status">
      <p className={styles.icon} aria-hidden="true">🕯️</p>
      <Heading>{title}</Heading>
      {children}
    </div>
  );
}
