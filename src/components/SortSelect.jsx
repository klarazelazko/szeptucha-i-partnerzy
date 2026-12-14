/**
 * Lista „Sortuj:” używana w Ofercie i Bestiariuszu.
 * Systemową strzałkę <select> chowamy (appearance: none w CSS)
 * i rysujemy własną ikonę, żeby lista wyglądała tak samo w każdej przeglądarce.
 *
 * options: obiekt { klucz: { label: 'Polecane', ... } } – ten sam, którego strona używa do sortowania
 */
import Icon from './ui/Icon.jsx';
import styles from './SortSelect.module.css';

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
