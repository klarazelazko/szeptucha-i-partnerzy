/**
 * Szczegóły usługi: /oferta/:slug
 * Jeden komponent obsługuje wszystkie usługi – slug z adresu (useParams)
 * wskazuje, którą usługę wyciągnąć z services.json (zamiast 13 osobnych stron).
 *
 * Teksty strony szczegółów są w polu `szczegoly` każdej usługi:
 *  - opis            dłuższy opis pod nazwą,
 *  - czas            dokładniejszy czas realizacji (opcjonalnie, inaczej krótki `czas`),
 *  - kiedy           { tytul?, punkty[] } – „Kiedy zamówić usługę”,
 *  - przebieg        { tytul, kroki[{ tytul, opis }] } – trzy kroki interwencji,
 *  - przygotowanie   { tytul?, tekst, linkReklamacji? } – ramka z informacjami dla klienta,
 *  - powiazane       slugi usług do sekcji „Powiązane usługi kancelarii”.
 *
 * Układ (ciemny motyw), taki sam jak na karcie istoty:
 * treść po lewej, „przyklejona” karta parametrów po prawej, powiązane usługi pod spodem.
 */
import { Link, useParams } from 'react-router-dom';

import ButtonLink from '../../components/ui/ButtonLink.jsx';
import LevelMeter from '../../components/LevelMeter.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import ProcedureSteps from './ProcedureSteps.jsx';
import RelatedServiceCard from './RelatedServiceCard.jsx';
import services from '../../data/services.json';
import { SERVICE_CATEGORIES } from '../../data/dictionaries.js';
import { formatPrice } from '../../utils/format.js';
import styles from './ServiceDetailsPage.module.css';

// Od tej trudności przycisk zgłoszenia mówi o pilnej interwencji (strzyga)
const URGENT_LEVEL = 5;
// Ile powiązanych usług pokazujemy pod spodem
const RELATED_LIMIT = 2;

export default function ServiceDetailsPage() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);

  // Nieistniejący slug (np. /oferta/smok) – komunikat zamiast pustej strony
  if (!service) {
    return (
      <div className={styles.page}>
        <EmptyState tone="dark" headingLevel={1} title="Takiej usługi nie mamy w ofercie">
          <p>Smokami też się nie zajmujemy. W Krakowie to od wieków działka szewców.</p>
          <ButtonLink to="/oferta" variant="outline">
            Wróć do oferty
          </ButtonLink>
        </EmptyState>
      </div>
    );
  }

  // `?? {}` – gdyby usługa nie miała jeszcze opisanych szczegółów, strona i tak się wyświetli
  const details = service.szczegoly ?? {};
  const category = SERVICE_CATEGORIES[service.kategoria];
  const isUrgent = service.trudnosc >= URGENT_LEVEL;

  // Powiązane usługi: wskazane ręcznie w JSON-ie, a jeśli ich brak – inne z tej samej kategorii
  const related = details.powiazane
    ? details.powiazane.map((s) => services.find((item) => item.slug === s)).filter(Boolean)
    : services.filter((s) => s.kategoria === service.kategoria && s.slug !== service.slug);

  return (
    <div className={styles.page}>
      <Link to="/oferta" className={styles.back}>
        <span aria-hidden="true">←</span> Wszystkie usługi
      </Link>

      <div className={styles.layout}>
        {/* ===== Lewa kolumna: opis usługi ===== */}
        <article className={styles.content}>
          <header className={styles.intro}>
            <h1 className={styles.title}>{service.nazwa}</h1>
            <p className={styles.lead}>{details.opis ?? service.opis}</p>
          </header>

          {details.kiedy && (
            <section className={styles.section} aria-labelledby="kiedy">
              <h2 id="kiedy" className={styles.heading}>
                {details.kiedy.tytul ?? 'Kiedy zamówić usługę'}
              </h2>
              <ul className={styles.symptoms}>
                {details.kiedy.punkty.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>
          )}

          {/* Bez opisanego przebiegu pokazujemy chociaż listę „W cenie” jako kroki */}
          <section className={styles.section} aria-labelledby="przebieg">
            <h2 id="przebieg" className={styles.heading}>
              {details.przebieg?.tytul ?? 'W cenie'}
            </h2>
            <ProcedureSteps
              steps={details.przebieg?.kroki ?? service.zawiera.map((item) => ({ tytul: item }))}
            />
          </section>

          {details.przygotowanie && (
            <section className={styles.callout} aria-labelledby="przygotowanie">
              <h2 id="przygotowanie" className={styles.heading}>
                {details.przygotowanie.tytul ?? 'Przygotowanie po stronie klienta'}
              </h2>
              <p>
                {details.przygotowanie.tekst}
                {/* Link w środku zdania – odmiana („procedurą reklamacyjną”) zależy od zdania,
                    dlatego jego treść też jest w danych */}
                {details.przygotowanie.linkReklamacji && (
                  <>
                    {' '}
                    <Link to="/reklamacja" className={styles.inlineLink}>
                      {details.przygotowanie.linkReklamacji}
                    </Link>
                    .
                  </>
                )}
              </p>
            </section>
          )}
        </article>

        {/* ===== Prawa kolumna: parametry usługi ===== */}
        <aside className={styles.spec} aria-label="Parametry usługi">
          <dl className={styles.facts}>
            <div className={styles.fact}>
              <dt>Kategoria</dt>
              <dd>
                {/* Link do oferty od razu przefiltrowanej po tej kategorii */}
                <Link to={`/oferta?kategoria=${service.kategoria}`} className={styles.factLink}>
                  {category.label}
                </Link>
              </dd>
            </div>
            <div className={styles.fact}>
              <dt>Cena bazowa</dt>
              <dd className={styles.price}>od {formatPrice(service.cenaBazowa)}</dd>
            </div>
            <div className={styles.fact}>
              <dt>Czas realizacji</dt>
              <dd className={styles.factValue}>{details.czas ?? service.czas}</dd>
            </div>
            <div className={styles.fact}>
              <dt>Trudność</dt>
              <dd>
                <LevelMeter value={service.trudnosc} label="Trudność" />
              </dd>
            </div>
          </dl>

          <div className={styles.actions}>
            {/* Zgłoszenie z już wybraną istotą (pierwszą, na którą działa usługa) */}
            <ButtonLink
              to={`/zgloszenie?istota=${service.istoty[0]}`}
              className={styles.reportButton}
            >
              {isUrgent ? 'Zgłoś pilną interwencję' : 'Zgłoś tę sprawę'}
            </ButtonLink>
            <Link to="/oferta" className={styles.secondaryLink}>
              Wróć do katalogu ofert
            </Link>
          </div>
        </aside>
      </div>

      {/* ===== Powiązane usługi ===== */}
      {related.length > 0 && (
        <section className={styles.related} aria-labelledby="powiazane">
          <h2 id="powiazane" className={styles.relatedTitle}>
            Powiązane usługi kancelarii
          </h2>
          <ul className={styles.grid}>
            {related.slice(0, RELATED_LIMIT).map((s) => (
              <li key={s.slug}>
                <RelatedServiceCard service={s} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
