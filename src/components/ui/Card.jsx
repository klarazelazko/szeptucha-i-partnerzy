import { cx } from '../../utils/classNames.js';
import styles from './Card.module.css';

// KARTA Z RAMKA – BAZA DLA KART KROKOW, OPINII, ZJAZDOW
// tone: 'panel' | 'dark'; interactive: RAMKA PO NAJECHANIU; lift: UNOSI SIE; as: ZNACZNIK HTML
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
