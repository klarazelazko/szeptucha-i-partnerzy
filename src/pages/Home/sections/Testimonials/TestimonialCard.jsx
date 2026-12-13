/** Karta jednej opinii: sygnatura sprawy, cytat i autor. */
import Card from '../../../../components/ui/Card.jsx';
import styles from './TestimonialCard.module.css';

export default function TestimonialCard({ signature, quote, author }) {
  return (
    <Card as="blockquote" tone="dark" interactive className={styles.card}>
      <div className={styles.body}>
        <span className={styles.signature}>SYGN. {signature}</span>
        <span className={styles.mark} aria-hidden="true">„</span>
        <p className={styles.quote}>{quote}</p>
      </div>
      <footer className={styles.author}>— {author}</footer>
    </Card>
  );
}
