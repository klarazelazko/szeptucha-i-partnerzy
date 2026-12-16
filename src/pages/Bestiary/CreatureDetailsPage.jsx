/**
 * Karta istoty: /bestiariusz/:slug
 * Jeden komponent obsługuje wszystkie istoty – slug z adresu wskazuje,
 * którą istotę wyciągnąć z creatures.json (zamiast 12 osobnych stron).
 *
 * Układ (ciemny motyw):
 *  - po lewej: nazwa, opis, objawy i metoda postępowania,
 *  - po prawej: „przyklejona” karta charakterystyki z przyciskami
 *    „To chyba u mnie” (zgłoszenie z wybraną istotą) i linkiem do usługi,
 *  - pod spodem: inne istoty tego samego typu albo – gdy istota jest jedyna
 *    w swoim typie – istoty wskazane ręcznie w polu `powiazane` (te same karty co w bestiariuszu).
 */
import { Link, useParams } from 'react-router-dom';

import ButtonLink from '../../components/ui/ButtonLink.jsx';
import LevelMeter from '../../components/LevelMeter.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import CreatureCard from './CreatureCard.jsx';
import CharacterBadge from './CharacterBadge.jsx';
import creatures from '../../data/creatures.json';
import services from '../../data/services.json';
import { CREATURE_TYPES } from '../../data/dictionaries.js';
import { capitalize } from '../../utils/format.js';
import styles from './CreatureDetailsPage.module.css';

// Od tego poziomu pokazujemy ostrzeżenie o pilnym kontakcie
const URGENT_LEVEL = 5;

export default function CreatureDetailsPage() {
  const { slug } = useParams();
  const creature = creatures.find((c) => c.slug === slug);

  // Zły adres, np. /bestiariusz/smok – zamiast pustej strony pokazujemy komunikat
  if (!creature) {
    return (
      <div className={styles.page}>
        <EmptyState tone="dark" headingLevel={1} title="Tej istoty nie ma w bestiariuszu">
          <p>Albo jeszcze jej nie opisaliśmy, albo bardzo dobrze się ukrywa.</p>
          <ButtonLink to="/bestiariusz" variant="outline">
            Wróć do bestiariusza
          </ButtonLink>
        </EmptyState>
      </div>
    );
  }

  const service = services.find((s) => s.slug === creature.usluga);
  const isUrgent = creature.poziomZagrozenia >= URGENT_LEVEL;
  const typeLabel = CREATURE_TYPES[creature.typ];

  // Sekcja na dole: domyślnie inne istoty tego samego typu.
  // Jeśli istota jest jedyna w swoim typie (np. borowy – jedyna leśna),
  // w JSON-ie wskazujemy ręcznie pole `powiazane` z tytułem i listą slugów.
  const sameType = creatures.filter((c) => c.typ === creature.typ && c.slug !== creature.slug);
  const related =
    sameType.length > 0
      ? sameType
      : creatures.filter((c) => creature.powiazane?.istoty.includes(c.slug));
  const relatedTitle =
    sameType.length > 0
      ? `Inne istoty typu „${typeLabel.toLowerCase()}”`
      : creature.powiazane?.tytul;

  return (
    <div className={styles.page}>
      <Link to="/bestiariusz" className={styles.back}>
        <span aria-hidden="true">←</span> Cały bestiariusz
      </Link>

      <div className={styles.layout}>
        {/* ===== Lewa kolumna: opis istoty ===== */}
        <article className={styles.content}>
          <header className={styles.intro}>
            <h1 className={styles.title}>{creature.nazwa}</h1>
            <p className={styles.lead}>{creature.opisSzczegolowy}</p>
          </header>

          {/* role="alert" – czytnik ekranu od razu odczyta ostrzeżenie */}
          {isUrgent && (
            <p className={styles.alert} role="alert">
              <strong>Najwyższy poziom zagrożenia.</strong> Nie działaj na własną rękę, zgłoś
              zjawisko od razu albo dzwoń na linię alarmową 24/7.
            </p>
          )}

          {/* aria-labelledby łączy sekcję z jej nagłówkiem (dostępność) */}
          <section className={styles.section} aria-labelledby="objawy">
            <h2 id="objawy" className={styles.heading}>
              Objawy
            </h2>
            <ul className={styles.symptoms}>
              {creature.objawySzczegolowe.map((symptom) => (
                <li key={symptom}>{symptom}</li>
              ))}
            </ul>
          </section>

          <section className={styles.method} aria-labelledby="metoda">
            <h2 id="metoda" className={styles.heading}>
              Metoda postępowania
            </h2>
            <p>{creature.metoda}</p>
          </section>
        </article>

        {/* ===== Prawa kolumna: karta charakterystyki ===== */}
        <aside className={styles.spec} aria-label="Karta charakterystyki istoty">
          {/* <dl> = lista „nazwa → wartość”, idealna na dane techniczne */}
          <dl className={styles.facts}>
            <div className={styles.fact}>
              <dt>Typ</dt>
              <dd className={styles.factValue}>{typeLabel}</dd>
            </div>
            <div className={styles.fact}>
              <dt>Charakter</dt>
              <dd>
                <CharacterBadge creature={creature} />
              </dd>
            </div>
            <div className={styles.fact}>
              <dt>Zagrożenie</dt>
              <dd>
                <LevelMeter value={creature.poziomZagrozenia} label="Poziom zagrożenia" />
              </dd>
            </div>
            <div className={styles.fact}>
              <dt>Pora aktywności</dt>
              <dd className={styles.factValue}>{capitalize(creature.poraAktywnosci)}</dd>
            </div>
          </dl>

          <div className={styles.actions}>
            {/* Kluczowe przejście: istota → formularz zgłoszenia z już wybraną istotą */}
            <ButtonLink to={`/zgloszenie?istota=${creature.slug}`} className={styles.reportButton}>
              To chyba u mnie
            </ButtonLink>
            {/* Usługa może nie istnieć (literówka w JSON) – wtedy po prostu jej nie pokazujemy */}
            {service && (
              <Link to={`/oferta/${service.slug}`} className={styles.serviceLink}>
                Usługa: {service.nazwa}
              </Link>
            )}
          </div>
        </aside>
      </div>

      {/* ===== Inne / powiązane istoty ===== */}
      {related.length > 0 && (
        <>
          {/* Ozdobny separator: przerywane linie i mosiężny romb pośrodku */}
          <div className={styles.divider} aria-hidden="true">
            <span />
          </div>

          <section className={styles.related} aria-labelledby="inne-istoty">
            <h2 id="inne-istoty" className={styles.relatedTitle}>
              {relatedTitle}
            </h2>
            <ul className={styles.grid}>
              {related.map((c) => (
                <li key={c.slug}>
                  <CreatureCard creature={c} showType />
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </div>
  );
}
