/**
 * Mała karta usługi w sekcji „Powiązane usługi kancelarii”.
 * Prostsza niż ServiceCard z katalogu: nazwa, krótki opis, cena i przycisk.
 * Bez etykiety kategorii nad nazwą (tak jak w katalogu ofert).
 */
import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/format.js';
import styles from './RelatedServiceCard.module.css';

export default function RelatedServiceCard({ service }) {
  return (
    <article className={styles.card}>
      <div className={styles.body}>
        <h3 className={styles.title}>{service.nazwa}</h3>
        <p className={styles.description}>{service.krotkiOpis}</p>
      </div>
      <div className={styles.footer}>
        <p className={styles.price}>od {formatPrice(service.cenaBazowa)}</p>
        {/* aria-label – czytnik ekranu usłyszy, której usługi dotyczy przycisk */}
        <Link
          to={`/oferta/${service.slug}`}
          className={styles.button}
          aria-label={`Szczegóły usługi: ${service.nazwa}`}
        >
          Szczegóły usługi
        </Link>
      </div>
    </article>
  );
}
