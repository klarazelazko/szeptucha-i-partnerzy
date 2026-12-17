import { Link } from 'react-router-dom';
import LevelMeter from '../../components/LevelMeter.jsx';
import { formatPrice } from '../../helpers/utils.js';
import styles from './ServiceCard.module.css';

// KARTA USLUGI W /oferta; TYLKO WYSWIETLA `service`, BEZ STANU
export default function ServiceCard({ service }) {
  return (
    <article className={styles.card}>
      <div className={styles.body}>
        <h3 className={styles.title}>
          {/* ::after w CSS rozciaga link na cala karte */}
          <Link to={`/oferta/${service.slug}`} className={styles.link}>
            {service.nazwa}
          </Link>
        </h3>

        <p className={styles.description}>{service.krotkiOpis}</p>
      </div>

      {/* DOL KARTY: CZAS, TRUDNOSC, CENA */}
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

        <p className={styles.price}>od {formatPrice(service.cenaBazowa)}</p>
      </div>
    </article>
  );
}
