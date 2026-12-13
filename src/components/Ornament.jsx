/**
 * Ozdobny separator sekcji inspirowany wycinanką kurpiowską.
 * Rysowany w SVG, więc skaluje się bez utraty jakości i nie wymaga obrazków.
 * aria-hidden – to dekoracja, czytnik ekranu ma ją pominąć.
 */
import styles from './Ornament.module.css';

export default function Ornament({ className = '' }) {
  return (
    <div className={`${styles.ornament} ${className}`} aria-hidden="true">
      <span className={styles.line} />
      <svg viewBox="0 0 120 32" className={styles.svg}>
        {/* środkowa rozeta */}
        <path d="M60 2 L66 16 L60 30 L54 16 Z" fill="var(--color-thread)" />
        <path d="M46 16 L60 11 L74 16 L60 21 Z" fill="var(--color-forest)" />
        <circle cx="60" cy="16" r="3" fill="var(--color-wax)" />
        {/* boczne listki */}
        <path d="M30 16 Q38 8 44 16 Q38 24 30 16 Z" fill="var(--color-forest-light)" />
        <path d="M90 16 Q82 8 76 16 Q82 24 90 16 Z" fill="var(--color-forest-light)" />
        <circle cx="22" cy="16" r="2.5" fill="var(--color-thread)" />
        <circle cx="98" cy="16" r="2.5" fill="var(--color-thread)" />
        <circle cx="12" cy="16" r="1.5" fill="var(--color-wax-dark)" />
        <circle cx="108" cy="16" r="1.5" fill="var(--color-wax-dark)" />
      </svg>
      <span className={styles.line} />
    </div>
  );
}
