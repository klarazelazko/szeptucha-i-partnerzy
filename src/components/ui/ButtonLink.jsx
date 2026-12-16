import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import { cx } from '../../utils/classNames.js';
import styles from './ButtonLink.module.css';

// PRZYCISK-LINK (<Link>) CIEMNEGO MOTYWU
// variant: 'primary' (CZERWONY) | 'outline'; size: 'sm' | 'md' | 'lg'; ARROW: STRZALKA NA KONCU
export default function ButtonLink({
  to,
  variant = 'primary',
  size = 'sm',
  arrow = false,
  className,
  children,
  ...rest // reszta propsow (np. onClick) idzie do <Link>
}) {
  return (
    <Link to={to} className={cx(styles.button, styles[variant], styles[size], className)} {...rest}>
      <span>{children}</span>
      {arrow && <Icon name="arrowForward" className={styles.arrow} />}
    </Link>
  );
}
