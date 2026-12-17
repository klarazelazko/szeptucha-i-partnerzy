import { useLocation } from 'react-router-dom';

import ButtonLink from '../../../components/ui/ButtonLink.jsx';
import NotFoundPage from '../../NotFound/NotFoundPage.jsx';
import { formatPrice } from '../../../utils/format.js';
import styles from './ReportConfirmationPage.module.css';

// POTWIERDZENIE /zgloszenie/potwierdzenie
// DANE PRZYCHODZA Z navigate(..., { state }) W FORMULARZU, CZYTAMY JE PRZEZ useLocation().state
// WEJSCIE Z PALCA (BRAK state) → STRONA 404

// STALE TEKSTY KROKOW
const NEXT_STEPS = [
  'Dyspozytor weryfikuje opisane objawy pod kątem wpisów w Bestiariuszu i przypisuje dyżurną szeptuchę.',
  'Kontaktujemy się telefonicznie, aby potwierdzić dokładny adres oraz zalecenia bezpieczeństwa przed przyjazdem.',
  'Do czasu naszego przyjazdu nie przestawiaj soli przy progu i nie podejmuj prób samodzielnego odczyniania.',
];

export default function ReportConfirmationPage() {
  const { state: report } = useLocation(); // state zmienione na nazwe report

  // brak danych z formularza → nie ma czego pokazac
  if (!report) {
    return <NotFoundPage />;
  }

  // tablica → jeden .map() zamiast 4 razy ten sam JSX
  const summary = [
    { label: 'Wybrana usługa', value: report.serviceName },
    { label: 'Tryb wyjazdu', value: report.urgencyLabel },
    { label: 'Region interwencji', value: report.regionLabel },
    { label: 'Szacunek wstępny', value: `od ${formatPrice(report.total)}`, isPrice: true },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <section className={styles.card} aria-labelledby="potwierdzenie-tytul">
          <div className={styles.status}>
            <span className={styles.badge}>Wysłano do dyspozytorni</span>
          </div>

          <div className={styles.intro}>
            <h1 id="potwierdzenie-tytul" className={styles.title}>
              Zgłoszenie zostało przyjęte
            </h1>
            <p className={styles.lead}>
              Zosia przekazała Twoje akta do zespołu dyżurnego w Krakowie i na Podlasiu. Oddzwonimy w ciągu{' '}
              <strong>15 minut</strong>, aby potwierdzić godzinę wizji lokalnej i dobrać właściwy skład szeptuch.
            </p>
          </div>

          {/* CO KLIENT WYBRAL */}
          <dl className={styles.summary}>
            {summary.map((item) => (
              <div key={item.label} className={styles.summaryItem}>
                <dt>{item.label}</dt>
                <dd className={item.isPrice ? styles.price : undefined}>{item.value}</dd>
              </div>
            ))}
          </dl>

          <div className={styles.steps}>
            <h2 className={styles.stepsTitle}>Co dzieje się teraz</h2>
            <ol className={styles.stepsList}>
              {NEXT_STEPS.map((step, index) => (
                <li key={step}>
                  {/* padStart: 1 → „01” */}
                  <span className={styles.stepNumber}>{String(index + 1).padStart(2, '0')}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className={styles.actions}>
            <ButtonLink to="/" size="md" arrow>
              Wróć na stronę główną
            </ButtonLink>
            <ButtonLink to="/bestiariusz" variant="outline" size="md" className={styles.secondaryButton}>
              Przejrzyj Bestiariusz
            </ButtonLink>
          </div>
        </section>

        <p className={styles.emergency}>
          Pilna zmiana sytuacji w domu? Zadzwoń bezpośrednio:{' '}
          <a href="tel:+48124001974" className={styles.emergencyPhone}>
            +48 12 400 19 74
          </a>
        </p>
      </div>
    </div>
  );
}
