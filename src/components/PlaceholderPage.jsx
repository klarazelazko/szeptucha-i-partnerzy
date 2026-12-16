import Ornament from './Ornament.jsx';
import Button from './Button.jsx';
import styles from './PlaceholderPage.module.css';

// TYMCZASOWA STRONA „W PRZYGOTOWANIU” DLA NIEGOTOWYCH WIDOKOW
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
