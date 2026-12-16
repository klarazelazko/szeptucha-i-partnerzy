import styles from './OfficeCard.module.css';

// KARTA ODDZIALU: MIASTO (h3) + OPIS (children)
export default function OfficeCard({ city, children }) {
  return (
    <article className={styles.card}>
      <h3 className={styles.city}>{city}</h3>
      <p className={styles.text}>{children}</p>
    </article>
  );
}
