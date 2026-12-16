import { Link } from 'react-router-dom';
import styles from './Button.module.css';

// Przycisk: z `to` renderuje <Link> (bez przeładowania), bez `to` zwykły <button>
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
