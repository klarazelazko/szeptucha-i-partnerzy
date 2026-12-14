/**
 * Duża „karta wyboru” – cała karta jest etykietą (<label>) przycisku opcji (radio),
 * więc kliknięcie w dowolne miejsce karty zaznacza opcję.
 * Zaznaczona karta dostaje mosiężną ramkę.
 *
 * @param {string}  name         nazwa grupy – radia o tej samej nazwie wykluczają się
 * @param {string}  value        wartość tej opcji
 * @param {boolean} checked      czy opcja jest wybrana (steruje nią stan rodzica)
 * @param {function} onChange    wywoływana z `value`, gdy użytkownik wybierze tę kartę
 * @param {string}  title        nazwa opcji
 * @param {string}  description  krótki opis pod nazwą
 * @param {string}  meta         opcjonalny dopisek na dole, np. cena „od 450 zł”
 * @param {'large'|'compact'} size  large: nazwa szeryfowa (usługi), compact: zwykła (tryb wyjazdu)
 */
import { cx } from '../../utils/classNames.js';
import styles from './ChoiceCard.module.css';
import inputs from './inputs.module.css';

export default function ChoiceCard({ name, value, checked, onChange, title, description, meta, size = 'large' }) {
  return (
    <label className={cx(styles.card, styles[size], checked && styles.checked)}>
      <span className={styles.header}>
        <span className={styles.title}>{title}</span>
        <input
          type="radio"
          name={name}
          value={value}
          checked={checked}
          onChange={() => onChange(value)}
          className={inputs.radio}
        />
      </span>
      <span className={styles.description}>{description}</span>
      {meta && <span className={styles.meta}>{meta}</span>}
    </label>
  );
}
