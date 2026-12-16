import { cx } from '../../utils/classNames.js';
import styles from './CheckboxTile.module.css';
import inputs from './inputs.module.css';

// Kafelek z checkboxem; cały kafelek to <label>, więc klika się w całości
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
