import styles from './FormSection.module.css';

// CZESC FORMULARZA: fieldset + legend (CZYTNIK EKRANU CZYTA PODPIS Z KAZDYM POLEM)
export default function FormSection({ title, children }) {
  return (
    <fieldset className={styles.section}>
      <legend className={styles.legend}>{title}</legend>
      {children}
    </fieldset>
  );
}
