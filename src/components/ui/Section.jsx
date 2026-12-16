import { cx } from '../../utils/classNames.js';
import styles from './Section.module.css';

// Rama sekcji: odstępy, tło, kontener
// tone: 'default' | 'dark' | 'panel'; spacing: 'md' | 'lg'; width: 'wide' (1280) | 'narrow' (768)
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
