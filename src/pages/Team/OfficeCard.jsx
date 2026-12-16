import styles from './OfficeCard.module.css';

// Karta oddziału: miasto (h3) + opis (children)
export default function OfficeCard({ city, children }) {
  return (
    <article className={styles.card}>
      <h3 className={styles.city}>{city}</h3>
      <p className={styles.text}>{children}</p>
    </article>
  );
}
