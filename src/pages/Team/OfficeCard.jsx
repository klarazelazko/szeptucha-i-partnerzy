/**
 * Karta oddziału kancelarii: nazwa miasta i krótki opis.
 *
 * @param {string} city  nazwa miasta (nagłówek h3)
 * @param children       opis oddziału
 */
import styles from './OfficeCard.module.css';

export default function OfficeCard({ city, children }) {
  return (
    <article className={styles.card}>
      <h3 className={styles.city}>{city}</h3>
      <p className={styles.text}>{children}</p>
    </article>
  );
}
