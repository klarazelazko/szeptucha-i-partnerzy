/**
 * Kwadratowy przycisk z samą ikoną (np. strzałki karuzeli, hamburger).
 * Ikona nie ma tekstu, dlatego `label` jest WYMAGANY – trafia do aria-label
 * i czytnik ekranu przeczyta, co robi przycisk.
 */
import Icon from './Icon.jsx';
import { cx } from '../../utils/classNames.js';
import styles from './IconButton.module.css';

export default function IconButton({ icon, label, size = 'md', className, ...rest }) {
  return (
    <button type="button" aria-label={label} className={cx(styles.button, styles[size], className)} {...rest}>
      <Icon name={icon} />
    </button>
  );
}
