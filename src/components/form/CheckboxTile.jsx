import { cx } from '../../utils/classNames.js';
import styles from './CheckboxTile.module.css';
import inputs from './inputs.module.css';

// KAFELEK Z CHECKBOXEM; CALY KAFELEK TO <label>, WIEC KLIKA SIE W CALOSCI
export default function CheckboxTile({ label, checked, onChange }) {
  return (
    <label className={cx(styles.tile, checked && styles.checked)}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className={inputs.checkbox}
      />
      <span>{label}</span>
    </label>
  );
}
