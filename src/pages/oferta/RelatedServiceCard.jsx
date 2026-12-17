import { Link } from 'react-router-dom';
import { formatPrice } from '../../helpers/utils.js';
import styles from './RelatedServiceCard.module.css';

// MALA KARTA W „POWIAZANE USLUGI KANCELARII”: NAZWA, OPIS, CENA, PRZYCISK
export default function RelatedServiceCard({ service }) {
  return (
    <article className={styles.card}>
      <div className={styles.body}>
        <h3 className={styles.title}>{service.nazwa}</h3>
        <p className={styles.description}>{service.krotkiOpis}</p>
      </div>
      <div className={styles.footer}>
        <p className={styles.price}>od {formatPrice(service.cenaBazowa)}</p>
        {/* aria-label: czytnik powie, ktorej uslugi dotyczy */}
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
