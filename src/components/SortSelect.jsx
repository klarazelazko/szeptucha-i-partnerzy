import Icon from './ui/Icon.jsx';
import styles from './SortSelect.module.css';

// Lista „Sortuj:” (Oferta, Bestiariusz); options: { klucz: { label } }
// strzałka systemowa schowana w CSS (appearance: none), rysujemy własną ikonę
export default function SortSelect({ id, options, value, onChange }) {
  return (
    <div className={styles.sort}>
      <label htmlFor={id} className={styles.label}>
        Sortuj:
      </label>
      <div className={styles.wrapper}>
        <select id={id} className={styles.select} value={value} onChange={(e) => onChange(e.target.value)}>
          {Object.entries(options).map(([key, option]) => (
            <option key={key} value={key}>
              {option.label}
            </option>
          ))}
        </select>
        <Icon name="expandMore" className={styles.arrow} />
      </div>
    </div>
  );
}
