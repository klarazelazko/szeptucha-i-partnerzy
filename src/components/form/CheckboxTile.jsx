/**
 * Kafelek z polem wyboru (checkbox) i podpisem – np. jeden objaw na liście.
 * Tak jak w ChoiceCard cały kafelek jest <label>, więc klika się go w całości.
 */
import { cx } from '../../utils/classNames.js';
import styles from './CheckboxTile.module.css';
import inputs from './inputs.module.css';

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
