/**
 * Uniwersalny przycisk.
 * - z propem `to` renderuje <Link> (nawigacja React Routera, bez przeładowania strony),
 * - bez `to` renderuje zwykły <button>.
 * variant: 'primary' | 'secondary' | 'ghost'
 */
import { Link } from 'react-router-dom';
import styles from './Button.module.css';

export default function Button({ to, variant = 'primary', className = '', children, ...rest }) {
  const classes = `${styles.button} ${styles[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
