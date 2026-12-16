import Icon from './Icon.jsx';
import { cx } from '../../utils/classNames.js';
import styles from './IconButton.module.css';

// Przycisk z samą ikoną (strzałki, burger); label wymagany → aria-label
export default function IconButton({ icon, label, size = 'md', className, ...rest }) {
  return (
    <button type="button" aria-label={label} className={cx(styles.button, styles[size], className)} {...rest}>
      <Icon name={icon} />
    </button>
  );
}
