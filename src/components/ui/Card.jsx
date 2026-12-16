import { cx } from '../../utils/classNames.js';
import styles from './Card.module.css';

// Karta z ramką – baza dla kart kroków, opinii, zjazdów
// tone: 'panel' | 'dark'; interactive: ramka po najechaniu; lift: unosi się; as: znacznik HTML
export default function Card({
  as: Tag = 'div', // zmiana nazwy propsa: as → Tag (wielka litera = komponent/tag)
  tone = 'panel',
  interactive = false,
  lift = false,
  className,
  children,
  ...rest
}) {
  return (
    <Tag
      className={cx(styles.card, styles[tone], interactive && styles.interactive, lift && styles.lift, className)}
      {...rest}
    >
      {children}
    </Tag>
  );
}
