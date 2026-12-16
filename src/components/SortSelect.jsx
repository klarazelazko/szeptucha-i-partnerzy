import Icon from './ui/Icon.jsx';
import styles from './SortSelect.module.css';

// LISTA „SORTUJ:” (OFERTA, BESTIARIUSZ); options: { klucz: { label } }
// STRZALKA SYSTEMOWA SCHOWANA W CSS (appearance: none), RYSUJEMY WLASNA IKONE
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
