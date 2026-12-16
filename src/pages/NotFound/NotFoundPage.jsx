import { useRouteError } from 'react-router-dom';

import ButtonLink from '../../components/ui/ButtonLink.jsx';
import { CONTACT } from '../../config/navigation.js';
import styles from './NotFoundPage.module.css';

// STRONA 404, DWA UZYCIA W ROUTERZE:
// - TRASA "*": W LAYOUCIE, CIEMNE TLO PRZEZ handle.dark
// - errorElement: BEZ LAYOUTU, WIEC TLO MALUJE SAMA STRONA; TYLKO TU useRouteError ZWRACA BLAD
export default function NotFoundPage() {
  const error = useRouteError();

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <section className={styles.card} aria-labelledby="blad-tytul">
          {/* ozdoba, czytnik czyta naglowek */}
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

          {/* tresc bledu tylko w trybie dev (npm run dev) */}
          {error && import.meta.env.DEV && (
            <pre className={styles.error}>{error.statusText || error.message}</pre>
          )}

          <ButtonLink to="/" size="md" arrow className={styles.homeButton}>
            Wróć na stronę główną
          </ButtonLink>
        </section>

        {/* numer z config/navigation.js */}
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
