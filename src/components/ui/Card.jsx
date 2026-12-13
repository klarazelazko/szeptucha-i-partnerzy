/**
 * Prostokątna karta z ramką – baza dla kart kroków, opinii, zjazdów itd.
 *
 * @param {'panel'|'dark'} tone  tło karty
 * @param {boolean} interactive  mosiężna ramka po najechaniu
 * @param {boolean} lift         dodatkowo lekko unosi się po najechaniu
 * @param {string} as            znacznik HTML (li, article, blockquote, figure…)
 */
import { cx } from '../../utils/classNames.js';
import styles from './Card.module.css';

export default function Card({
  as: Tag = 'div',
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
