/**
 * Wspólna „rama” sekcji strony: odstępy góra/dół, tło, dolna linia i kontener.
 * Dzięki temu każda sekcja strony głównej nie powtarza tych samych styli.
 *
 * @param {'default'|'dark'|'panel'} tone  tło: przezroczyste / czarne / panelowe
 * @param {'md'|'lg'} spacing              odstęp pionowy (md: 64→80 px, lg: 64→96 px)
 * @param {'wide'|'narrow'} width          szerokość treści: 1280 px albo 768 px
 * @param {string} innerClassName          klasa dla kontenera z treścią (układ sekcji)
 */
import { cx } from '../../utils/classNames.js';
import styles from './Section.module.css';

export default function Section({
  tone = 'default',
  spacing = 'lg',
  width = 'wide',
  className,
  innerClassName,
  children,
  ...rest // np. aria-label, id
}) {
  return (
    <section className={cx(styles.section, styles[tone], styles[spacing], className)} {...rest}>
      <div className={cx(width === 'narrow' ? styles.narrow : 'container-wide', innerClassName)}>
        {children}
      </div>
    </section>
  );
}
