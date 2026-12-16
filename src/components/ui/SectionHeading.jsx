import { cx } from '../../utils/classNames.js';
import styles from './SectionHeading.module.css';

// Nagłówek sekcji: tytuł + opcjonalny opis; size: 'sm' | 'md' | 'lg', align: 'left' | 'center'
export default function SectionHeading({
  title,
  lead,
  size = 'md',
  align = 'left',
  as: Tag = 'h2', // as: inny znacznik tytułu bez nowego komponentu
  className,
}) {
  return (
    <div className={cx(styles.heading, styles[align], className)}>
      <Tag className={cx(styles.title, styles[size])}>{title}</Tag>
      {lead && <p className={cx(styles.lead, size === 'lg' && styles.leadLarge)}>{lead}</p>}
    </div>
  );
}
