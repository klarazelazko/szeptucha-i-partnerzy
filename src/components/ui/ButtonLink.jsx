import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import { cx } from '../../utils/classNames.js';
import styles from './ButtonLink.module.css';

// Przycisk-link (<Link>) ciemnego motywu
// variant: 'primary' (czerwony) | 'outline'; size: 'sm' | 'md' | 'lg'; arrow: strzałka na końcu
export default function ButtonLink({
  to,
  variant = 'primary',
  size = 'sm',
  arrow = false,
  className,
  children,
  ...rest // reszta propsów (np. onClick) idzie do <Link>
}) {
  return (
    <Link to={to} className={cx(styles.button, styles[variant], styles[size], className)} {...rest}>
      <span>{children}</span>
      {arrow && <Icon name="arrowForward" className={styles.arrow} />}
    </Link>
  );
}
