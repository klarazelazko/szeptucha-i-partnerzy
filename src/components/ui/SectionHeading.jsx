/**
 * Nagłówek sekcji: tytuł (h2) i opcjonalny opis pod nim.
 *
 * @param {'sm'|'md'|'lg'} size  sm: 30→36 px, md: 36 px, lg: 36→48 px
 * @param {'left'|'center'} align
 * @param {string} as            znacznik tytułu, domyślnie 'h2'
 */
import { cx } from '../../utils/classNames.js';
import styles from './SectionHeading.module.css';

export default function SectionHeading({
  title,
  lead,
  size = 'md',
  align = 'left',
  as: Tag = 'h2', // „as” pozwala zmienić znacznik bez nowego komponentu
  className,
}) {
  return (
    <div className={cx(styles.heading, styles[align], className)}>
      <Tag className={cx(styles.title, styles[size])}>{title}</Tag>
      {lead && <p className={cx(styles.lead, size === 'lg' && styles.leadLarge)}>{lead}</p>}
    </div>
  );
}
