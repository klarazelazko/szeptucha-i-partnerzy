/**
 * Strona 404. Używana w dwóch miejscach routera:
 * - trasa "*" (nieznany adres) – renderuje się wewnątrz layoutu,
 * - errorElement (błąd w widoku) – wtedy layoutu nie ma, więc dodajemy własny link.
 * useRouteError zwraca błąd tylko w drugim przypadku.
 */
import { useRouteError } from 'react-router-dom';
import Button from '../../components/Button.jsx';
import Ornament from '../../components/Ornament.jsx';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  const error = useRouteError();

  return (
    <section className={`container ${styles.notFound}`}>
      <p className={styles.code} aria-hidden="true">404</p>
      <h1>Licho tu było. Tej strony już nie ma.</h1>
      <Ornament />
      <p className={styles.text}>
        Może adres się pomylił, a może to sprawka licha. Na wszelki wypadek nie mów tego na głos.
      </p>
      {/* Szczegóły błędu pokazujemy tylko w trybie deweloperskim */}
      {error && import.meta.env.DEV && (
        <pre className={styles.error}>{error.statusText || error.message}</pre>
      )}
      <div className={styles.actions}>
        <Button to="/">Strona główna</Button>
        <Button to="/bestiariusz?q=licho" variant="secondary">
          Co to jest licho?
        </Button>
      </div>
    </section>
  );
}
