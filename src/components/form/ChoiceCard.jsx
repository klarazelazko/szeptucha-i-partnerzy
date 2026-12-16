import { cx } from '../../utils/classNames.js';
import styles from './ChoiceCard.module.css';
import inputs from './inputs.module.css';

// Karta wyboru (radio): cała karta to <label>, klik w nią zaznacza opcję
// radia o tym samym name wykluczają się; checked steruje rodzic
// size: 'large' (usługi) | 'compact' (tryb wyjazdu)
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
