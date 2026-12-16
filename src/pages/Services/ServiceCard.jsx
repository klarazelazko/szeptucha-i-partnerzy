/**
 * Karta pojedynczej usługi na liście oferty.
 * Komponent „prezentacyjny” – dostaje dane w propsie `service`
 * i tylko je wyświetla, nie ma własnego stanu.
 */
import { Link } from 'react-router-dom';
import Icon from '../../components/ui/Icon.jsx';
import LevelMeter from '../../components/LevelMeter.jsx';
import { formatPrice } from '../../utils/format.js';
import styles from './ServiceCard.module.css';

export default function ServiceCard({ service }) {
  return (
    <article className={styles.card}>
      {/* Górna część: nazwa i opis */}
      <div className={styles.body}>
        <h3 className={styles.title}>{service.nazwa}</h3>

        <p className={styles.description}>{service.krotkiOpis}</p>
      </div>

      {/* Dolna część „przyklejona” do dołu karty: czas, trudność, cena i przycisk */}
      <div className={styles.footer}>
        <dl className={styles.meta}>
          <div>
            <dt>Czas</dt>
            <dd>{service.czas}</dd>
          </div>
          <div>
            <dt>Trudność</dt>
            <dd>
              <LevelMeter value={service.trudnosc} label="Trudność" />
            </dd>
          </div>
        </dl>

        <div className={styles.priceRow}>
          <p className={styles.price}>od {formatPrice(service.cenaBazowa)}</p>
          {/* aria-label – czytnik ekranu usłyszy, której usługi dotyczy przycisk */}
          <Link
            to={`/oferta/${service.slug}`}
            className={styles.detailsButton}
            aria-label={`Szczegóły usługi: ${service.nazwa}`}
          >
            Szczegóły
            <Icon name="arrowForward" className={styles.arrow} />
          </Link>
        </div>
      </div>
    </article>
  );
}
