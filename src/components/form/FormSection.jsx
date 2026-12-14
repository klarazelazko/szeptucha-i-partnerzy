/**
 * Jedna część formularza z podpisem, np. „Rodzaj usługi”.
 * <fieldset> + <legend> grupują pola – czytnik ekranu odczyta podpis
 * razem z każdym polem w środku (np. „Rodzaj usługi, Ochrona progów, przycisk opcji”).
 */
import styles from './FormSection.module.css';

export default function FormSection({ title, children }) {
  return (
    <fieldset className={styles.section}>
      <legend className={styles.legend}>{title}</legend>
      {children}
    </fieldset>
  );
}
