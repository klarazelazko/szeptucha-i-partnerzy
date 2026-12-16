/**
 * Strona 404 „Ta ścieżka zaprowadziła Cię w gęstwinę” (ciemny motyw).
 *
 * Używana w dwóch miejscach routera:
 * - trasa "*" (nieznany lub jeszcze niegotowy adres) – renderuje się wewnątrz layoutu;
 *   trasa ma handle.dark, więc RootLayout daje jej ciemne tło,
 * - errorElement (błąd w widoku) – wtedy layoutu nie ma, dlatego strona sama
 *   maluje ciemne tło na całą wysokość okna.
 * useRouteError zwraca błąd tylko w drugim przypadku.
 */
import { useRouteError } from 'react-router-dom';

import ButtonLink from '../../components/ui/ButtonLink.jsx';
import { CONTACT } from '../../config/navigation.js';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  const error = useRouteError();

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <section className={styles.card} aria-labelledby="blad-tytul">
          {/* Sama liczba jest ozdobą – czytnik ekranu przeczyta nagłówek pod nią */}
          <p className={styles.code} aria-hidden="true">
            404
          </p>

          <div className={styles.intro}>
            <h1 id="blad-tytul" className={styles.title}>
              Ta ścieżka zaprowadziła <br />
              Cię w gęstwinę
            </h1>
            <p className={styles.lead}>
              Wygląda na to, że Borowy znów poprzestawiał drogowskazy. <br />
              Tej strony nie ma albo jeszcze jej nie spisaliśmy.
            </p>
          </div>

          {/* Szczegóły błędu pokazujemy tylko w trybie deweloperskim */}
          {error && import.meta.env.DEV && (
            <pre className={styles.error}>{error.statusText || error.message}</pre>
          )}

          <ButtonLink to="/" size="md" arrow className={styles.homeButton}>
            Wróć na stronę główną
          </ButtonLink>
        </section>

        {/* Numer dyżuru z config/navigation.js – ten sam co w pasku na stronie głównej */}
        <p className={styles.hotline}>
          Pilna sprawa w terenie? Linia dyżurna:{' '}
          <a href={CONTACT.hotlineHref} className={styles.phone}>
            {CONTACT.hotline}
          </a>
        </p>
      </div>
    </div>
  );
}
