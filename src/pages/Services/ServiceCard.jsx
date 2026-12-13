/**
 * Karta pojedynczej usługi na liście oferty.
 * Komponent „prezentacyjny” – dostaje dane w propsie `service`
 * i tylko je wyświetla, nie ma własnego stanu.
 */
import { Link } from 'react-router-dom';
import LevelMeter from '../../components/LevelMeter.jsx';
import { SERVICE_CATEGORIES } from '../../data/dictionaries.js';
import { formatPrice } from '../../utils/format.js';
import styles from './ServiceCard.module.css';

export default function ServiceCard({ service }) {
  const category = SERVICE_CATEGORIES[service.kategoria];

  return (
    // data-category pozwala w CSS nadać każdej kategorii inny kolor paska
    <article className={styles.card} data-category={service.kategoria}>
      <span className={styles.category}>
        <span aria-hidden="true">{category.icon}</span> {category.label}
      </span>

      <h3 className={styles.title}>
        {/* Link rozciągnięty na całą kartę (przez ::after w CSS) – cała karta jest klikalna */}
        <Link to={`/oferta/${service.slug}`} className={styles.link}>
          {service.nazwa}
        </Link>
      </h3>

      <p className={styles.description}>{service.krotkiOpis}</p>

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

      <p className={styles.price}>
        <span>od</span> {formatPrice(service.cenaBazowa)}
      </p>
    </article>
  );
}
