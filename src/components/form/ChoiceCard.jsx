import { cx } from '../../utils/classNames.js';
import styles from './ChoiceCard.module.css';
import inputs from './inputs.module.css';

// KARTA WYBORU (RADIO): CALA KARTA TO <label>, KLIK W NIA ZAZNACZA OPCJE
// RADIA O TYM SAMYM name WYKLUCZAJA SIE; checked STERUJE RODZIC
// size: 'large' (USLUGI) | 'compact' (TRYB WYJAZDU)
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
