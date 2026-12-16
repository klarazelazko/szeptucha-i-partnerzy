import { cx } from '../utils/classNames.js';
import styles from './PageHeader.module.css';

// Nagłówek widoku: tytuł (jedyny <h1>), kicker, opis (children), ozdobna kreska
// divider: czy kreska; align: 'center' | 'left'
export default function PageHeader({
  title,
  kicker,
  divider = true,
  align = 'center',
  className,
  children,
}) {
  return (
    <header className={cx(styles.header, className)}>
      {/* styles[align] → styles.center / styles.left */}
      <div className={cx('container-wide', styles.inner, styles[align])}>
        <h1 className={styles.title}>{title}</h1>
        {kicker && <p className={styles.kicker}>{kicker}</p>}
        {children && <p className={styles.lead}>{children}</p>}

        {/* linia – romb – linia, dekoracja */}
        {divider && (
          <div className={styles.divider} aria-hidden="true">
            <span className={styles.line} />
            <span className={styles.diamond} />
            <span className={styles.line} />
          </div>
        )}
      </div>
    </header>
  );
}
