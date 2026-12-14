/**
 * Szczegóły usługi: /oferta/:slug
 * useParams() zwraca obiekt z parametrami trasy, np. { slug: 'ugoda-z-utopcem' }.
 * Na tej podstawie wyszukujemy usługę w danych.
 */
import { Link, useParams } from 'react-router-dom';

import Button from '../../components/Button.jsx';
import Ornament from '../../components/Ornament.jsx';
import LevelMeter from '../../components/LevelMeter.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import Icon from '../../components/ui/Icon.jsx';
import ServiceCard from './ServiceCard.jsx';
import services from '../../data/services.json';
import creatures from '../../data/creatures.json';
import { SERVICE_CATEGORIES, DIFFICULTY_LABELS } from '../../data/dictionaries.js';
import { formatPrice } from '../../utils/format.js';
import styles from '../../styles/details.module.css';

export default function ServiceDetailsPage() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);

  // Nieistniejący slug (np. /oferta/smok) – komunikat zamiast pustej strony
  if (!service) {
    return (
      <div className="container">
        <EmptyState headingLevel={1} title="Takiej usługi nie mamy w ofercie">
          <p>Smokami też się nie zajmujemy. W Krakowie to od wieków działka szewców.</p>
          <Button to="/oferta" variant="secondary">
            Wróć do oferty
          </Button>
        </EmptyState>
      </div>
    );
  }

  const category = SERVICE_CATEGORIES[service.kategoria];
  // Istoty powiązane z usługą (w JSON-ie trzymamy tylko ich slugi)
  const relatedCreatures = creatures.filter((c) => service.istoty.includes(c.slug));
  // Do 3 innych usług z tej samej kategorii
  const similarServices = services
    .filter((s) => s.kategoria === service.kategoria && s.slug !== service.slug)
    .slice(0, 3);

  return (
    <div className="container">
      <Link to="/oferta" className={styles.back}>
        ← Wszystkie usługi
      </Link>

      <div className={styles.layout}>
        <article>
          {/* Link do oferty od razu przefiltrowanej po tej kategorii */}
          <Link to={`/oferta?kategoria=${service.kategoria}`} className={styles.kicker}>
            <Icon name={category.icon} /> {category.label}
          </Link>
          <h1>{service.nazwa}</h1>
          <p className={styles.lead}>{service.krotkiOpis}</p>
          <p>{service.opis}</p>

          <section className={styles.section}>
            <h2>W cenie</h2>
            <ul className={styles.list}>
              {service.zawiera.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          {relatedCreatures.length > 0 && (
            <section className={styles.section}>
              <h2>Na jakie istoty</h2>
              <ul className={styles.tags}>
                {relatedCreatures.map((creature) => (
                  <li key={creature.slug}>
                    <Link to={`/bestiariusz/${creature.slug}`} className={styles.tag}>
                      {creature.nazwa}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className={`${styles.section} ${styles.callout}`}>
            <p>
              <strong>Gwarancja do następnych Dziadów.</strong> Jeśli istota wróci przed 1 listopada,
              przyjedziemy ponownie bez dodatkowych opłat.
            </p>
          </section>
        </article>

        {/* Boczna karta z ceną i akcjami */}
        <aside className={styles.aside} aria-label="Podsumowanie usługi">
          <p className={styles.bigPrice}>
            <small>od </small>
            {formatPrice(service.cenaBazowa)}
          </p>
          <dl className={styles.facts}>
            <div>
              <dt>Czas</dt>
              <dd>{service.czas}</dd>
            </div>
            <div>
              <dt>Trudność</dt>
              <dd>
                <LevelMeter value={service.trudnosc} label="Trudność" />{' '}
                <small>{DIFFICULTY_LABELS[service.trudnosc]}</small>
              </dd>
            </div>
          </dl>
          <div className={styles.actions}>
            {/* Parametr ?usluga= przekaże wybór do kalkulatora wyceny */}
            <Button to={`/wycena?usluga=${service.slug}`}>Wyceń dla mojego domu</Button>
            <Button to="/wizyta" variant="secondary">
              Zarezerwuj wizytę
            </Button>
          </div>
        </aside>
      </div>

      {similarServices.length > 0 && (
        <section className={styles.section}>
          <Ornament />
          <h2>Inne usługi z kategorii „{category.label}”</h2>
          <ul className={styles.related}>
            {similarServices.map((s) => (
              <li key={s.slug}>
                <ServiceCard service={s} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
