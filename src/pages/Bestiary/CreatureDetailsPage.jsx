/**
 * Karta istoty: /bestiariusz/:slug
 * Objawy, metoda postępowania, poziom zagrożenia oraz przyciski:
 * „To chyba u mnie” (zgłoszenie z wybraną istotą) i link do powiązanej usługi.
 */
import { Link, useParams } from 'react-router-dom';

import Button from '../../components/Button.jsx';
import Ornament from '../../components/Ornament.jsx';
import LevelMeter from '../../components/LevelMeter.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import CreatureCard from './CreatureCard.jsx';
import CharacterBadge from './CharacterBadge.jsx';
import creatures from '../../data/creatures.json';
import services from '../../data/services.json';
import { CREATURE_TYPES } from '../../data/dictionaries.js';
import { capitalize } from '../../utils/format.js';
import styles from '../../styles/details.module.css';
import ownStyles from './CreatureDetailsPage.module.css';

// Od tego poziomu pokazujemy ostrzeżenie o pilnym kontakcie
const URGENT_LEVEL = 5;

export default function CreatureDetailsPage() {
  const { slug } = useParams();
  const creature = creatures.find((c) => c.slug === slug);

  if (!creature) {
    return (
      <div className="container">
        <EmptyState headingLevel={1} title="Tej istoty nie ma w bestiariuszu">
          <p>Albo jeszcze jej nie opisaliśmy, albo bardzo dobrze się ukrywa.</p>
          <Button to="/bestiariusz" variant="secondary">
            Wróć do bestiariusza
          </Button>
        </EmptyState>
      </div>
    );
  }

  const service = services.find((s) => s.slug === creature.usluga);
  const sameType = creatures.filter((c) => c.typ === creature.typ && c.slug !== creature.slug);
  const isUrgent = creature.poziomZagrozenia >= URGENT_LEVEL;

  return (
    <div className="container">
      <Link to="/bestiariusz" className={styles.back}>
        ← Cały bestiariusz
      </Link>

      <div className={styles.layout}>
        <article>
          <Link to={`/bestiariusz?typ=${creature.typ}`} className={styles.kicker}>
            Istota {creature.typ}
          </Link>
          <h1>{creature.nazwa}</h1>
          <p className={styles.lead}>{creature.opis}</p>

          {/* role="alert" – czytnik ekranu od razu odczyta ostrzeżenie */}
          {isUrgent && (
            <p className={ownStyles.alert} role="alert">
              <strong>Najwyższy poziom zagrożenia.</strong> Nie działaj na własną rękę, zgłoś
              zjawisko od razu albo dzwoń na linię alarmową 24/7.
            </p>
          )}

          <section className={styles.section}>
            <h2>Objawy</h2>
            <ul className={styles.list}>
              {creature.objawy.map((symptom) => (
                <li key={symptom}>{capitalize(symptom)}</li>
              ))}
            </ul>
          </section>

          <section className={`${styles.section} ${styles.callout}`}>
            <h2>Metoda postępowania</h2>
            <p>{creature.metoda}</p>
          </section>
        </article>

        <aside className={styles.aside} aria-label="Najważniejsze informacje">
          <dl className={styles.facts}>
            <div>
              <dt>Typ</dt>
              <dd>{CREATURE_TYPES[creature.typ]}</dd>
            </div>
            <div>
              <dt>Charakter</dt>
              <dd>
                <CharacterBadge creature={creature} />
              </dd>
            </div>
            <div>
              <dt>Zagrożenie</dt>
              <dd>
                <LevelMeter value={creature.poziomZagrozenia} label="Poziom zagrożenia" />
              </dd>
            </div>
            <div>
              <dt>Pora aktywności</dt>
              <dd>{capitalize(creature.poraAktywnosci)}</dd>
            </div>
          </dl>
          <div className={styles.actions}>
            {/* Kluczowe przejście: bestiariusz → formularz z już wybraną istotą */}
            <Button to={`/zgloszenie?istota=${creature.slug}`}>To chyba u mnie</Button>
            {service && (
              <Button to={`/oferta/${service.slug}`} variant="secondary">
                Usługa: {service.nazwa}
              </Button>
            )}
          </div>
        </aside>
      </div>

      {sameType.length > 0 && (
        <section className={styles.section}>
          <Ornament />
          <h2>Inne istoty typu „{CREATURE_TYPES[creature.typ].toLowerCase()}”</h2>
          <ul className={styles.related}>
            {sameType.map((c) => (
              <li key={c.slug}>
                <CreatureCard creature={c} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
