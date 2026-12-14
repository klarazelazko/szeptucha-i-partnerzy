/**
 * Ekran „Zgłoszenie zostało przyjęte” (/zgloszenie/potwierdzenie).
 *
 * Formularz po wysłaniu robi navigate('/zgloszenie/potwierdzenie', { state: {...} }).
 * Tutaj odczytujemy te dane przez useLocation().state i pokazujemy podsumowanie.
 *
 * Gdy ktoś wejdzie tu „z palca” (wpisze adres albo otworzy zakładkę), state jest pusty –
 * nie ma czego potwierdzać, więc <Navigate> od razu przenosi go do formularza.
 */
import { Navigate, useLocation } from 'react-router-dom';

import ButtonLink from '../../../components/ui/ButtonLink.jsx';
import Icon from '../../../components/ui/Icon.jsx';
import { formatPrice } from '../../../utils/format.js';
import styles from './ReportConfirmationPage.module.css';

// Kolejne kroki po zgłoszeniu – stałe teksty, wyświetlane w pętli jako lista numerowana
const NEXT_STEPS = [
  'Dyspozytor weryfikuje opisane objawy pod kątem wpisów w Bestiariuszu i przypisuje dyżurną szeptuchę.',
  'Kontaktujemy się telefonicznie, aby potwierdzić dokładny adres oraz zalecenia bezpieczeństwa przed przyjazdem.',
  'Do czasu naszego przyjazdu nie przestawiaj soli przy progu i nie podejmuj prób samodzielnego odczyniania.',
];

export default function ReportConfirmationPage() {
  const { state: report } = useLocation();

  // replace: przekierowanie nie zostaje w historii, więc „wstecz” nie wraca na pusty ekran
  if (!report) {
    return <Navigate to="/zgloszenie" replace />;
  }

  // Podsumowanie jako tablica – cztery takie same pola rysujemy jednym .map()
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
          {/* Pasek „protokołu”: sygnatura sprawy i plakietka statusu */}
          <div className={styles.protocol}>
            <div className={styles.caseInfo}>
              <span className={styles.caseIcon}>
                <Icon name="check" />
              </span>
              <div>
                <p className={styles.caseNumber}>Sygn. {report.caseNumber}</p>
                <p className={styles.caseCaption}>Protokół przyjęcia zgłoszenia</p>
              </div>
            </div>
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

          {/* Dane z formularza – to, co klient wybrał */}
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
                  {/* padStart dopisuje zero z przodu: 1 → „01” */}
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
            <ButtonLink to="/bestiariusz" variant="outline" size="md">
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
