/**
 * Tymczasowy widok dla tras, które powstaną w kolejnych laboratoriach.
 * Dzięki niemu routing działa w całości już na Lab I.
 */
import Ornament from './Ornament.jsx';
import Button from './Button.jsx';
import styles from './PlaceholderPage.module.css';

export default function PlaceholderPage({ title, lab, children }) {
  return (
    <section className={`container ${styles.placeholder}`}>
      <h1>{title}</h1>
      <Ornament />
      <p className={styles.note}>
        Ten widok jest w przygotowaniu ({lab}). Szeptucha jeszcze nad nim szepcze.
      </p>
      {children}
      <Button to="/" variant="secondary">
        Wróć na stronę główną
      </Button>
    </section>
  );
}
