/**
 * Prostokątny przycisk-link ciemnego motywu (np. „Zgłoś zjawisko →”).
 * Renderuje <Link> z React Routera – przejście bez przeładowania strony.
 *
 * @param {string}  to       adres trasy, np. "/zgloszenie"
 * @param {'primary'|'outline'} variant  czerwony albo ciemny z mosiężną ramką
 * @param {'sm'|'md'|'lg'} size          różnią się tylko odstępami
 * @param {boolean} arrow    strzałka na końcu, przesuwa się po najechaniu
 */
import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import { cx } from '../../utils/classNames.js';
import styles from './ButtonLink.module.css';

export default function ButtonLink({
  to,
  variant = 'primary',
  size = 'sm',
  arrow = false,
  className,
  children,
  ...rest // np. onClick – przekazujemy dalej do <Link>
}) {
  return (
    <Link to={to} className={cx(styles.button, styles[variant], styles[size], className)} {...rest}>
      <span>{children}</span>
      {arrow && <Icon name="arrowForward" className={styles.arrow} />}
    </Link>
  );
}
