import styles from './FormSection.module.css';

// Część formularza: fieldset + legend (czytnik ekranu czyta podpis z każdym polem)
export default function FormSection({ title, children }) {
  return (
    <fieldset className={styles.section}>
      <legend className={styles.legend}>{title}</legend>
      {children}
    </fieldset>
  );
}
