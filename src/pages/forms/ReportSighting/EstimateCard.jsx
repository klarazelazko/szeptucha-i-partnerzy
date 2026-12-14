/**
 * „Wstępny kosztorys” w prawej kolumnie formularza.
 * Nie ma własnego stanu – dostaje gotowe liczby w propsach od ReportSightingPage.
 * Gdy użytkownik zmieni usługę, tryb albo region, rodzic renderuje się ponownie
 * z nowymi wartościami, więc kosztorys od razu pokazuje nowe kwoty.
 *
 * @param {object} estimate  { serviceName, base, urgency, travel, total }
 */
import Icon from '../../../components/ui/Icon.jsx';
import { formatPrice } from '../../../utils/format.js';
import styles from './EstimateCard.module.css';

export default function EstimateCard({ estimate }) {
  const rows = [
    { label: 'Stawka bazowa', value: formatPrice(estimate.base) },
    { label: 'Tryb wyjazdu', value: formatPrice(estimate.urgency) },
    { label: 'Dojazd terenowy', value: formatPrice(estimate.travel) },
  ];

  return (
    <section className={styles.card} aria-labelledby="kosztorys-tytul">
      <h2 id="kosztorys-tytul" className={styles.title}>
        Wstępny kosztorys
      </h2>

      {/* <dl> = lista „nazwa → wartość”, w sam raz na pozycje kosztorysu */}
      <dl className={styles.list}>
        <div className={styles.row}>
          <dt>Wybrana usługa</dt>
          <dd className={styles.serviceName}>{estimate.serviceName}</dd>
        </div>
        {rows.map((row) => (
          <div key={row.label} className={styles.row}>
            <dt>{row.label}</dt>
            <dd className={styles.amount}>{row.value}</dd>
          </div>
        ))}
      </dl>

      {/* aria-live: czytnik ekranu ogłosi nową kwotę po zmianie opcji */}
      <div className={styles.total} aria-live="polite">
        <span className={styles.totalLabel}>Szacunek od</span>
        <span className={styles.totalValue}>{formatPrice(estimate.total)}</span>
      </div>

      <ul className={styles.notes}>
        <li>
          <Icon name="check" className={styles.check} />
          Wizja lokalna (250 zł) wliczana w cenę zabiegu
        </li>
        <li>
          <Icon name="check" className={styles.check} />
          Pisemna gwarancja poprawki do Dziadów
        </li>
      </ul>
    </section>
  );
}
