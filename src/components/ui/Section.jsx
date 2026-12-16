import { cx } from '../../utils/classNames.js';
import styles from './Section.module.css';

// RAMA SEKCJI: ODSTEPY, TLO, KONTENER
// tone: 'default' | 'dark' | 'panel'; SPACING: 'md' | 'lg'; WIDTH: 'wide' (1280) | 'narrow' (768)
export default function Section({
  tone = 'default',
  spacing = 'lg',
  width = 'wide',
  className,
  innerClassName,
  children,
  ...rest // np. id, aria-label
}) {
  return (
    <section className={cx(styles.section, styles[tone], styles[spacing], className)} {...rest}>
      <div className={cx(width === 'narrow' ? styles.narrow : 'container-wide', innerClassName)}>
        {children}
      </div>
    </section>
  );
}
