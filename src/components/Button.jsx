import { Link } from 'react-router-dom';
import styles from './Button.module.css';

// PRZYCISK: Z `to` RENDERUJE <Link> (BEZ PRZELADOWANIA), BEZ `to` ZWYKLY <button>
// variant: 'primary' | 'secondary' | 'ghost'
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
