/**
 * Stopka: marka, kolumny linków (z config/navigation.js) i pasek praw autorskich.
 */
import { Link } from 'react-router-dom';
import { FOOTER_NAV } from '../config/navigation.js';
import styles from './Footer.module.css';

// Rok liczony przy wczytaniu modułu – stopka nie wymaga ręcznej aktualizacji
const YEAR = new Date().getFullYear();

function FooterColumn({ title, text, links = [] }) {
  return (
    <div className={styles.column}>
      <span className={styles.heading}>{title}</span>
      {text && <span>{text}</span>}
      {links.map((link) => (
        <Link key={link.to} to={link.to} className={styles.link}>
          {link.label}
        </Link>
      ))}
    </div>
  );
}

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container-wide ${styles.columns}`}>
        <div className={styles.column}>
          <span className={styles.brand}>Szeptucha &amp; Partnerzy</span>
          <span className={styles.tagline}>PODLASIE · KRAKÓW · OD 1974</span>
        </div>

        {FOOTER_NAV.map((column) => (
          <FooterColumn key={column.title} {...column} />
        ))}
      </div>

      <div className={`container-wide ${styles.bottom}`}>
        <span>© 1974–{YEAR} SZEPTUCHA &amp; PARTNERZY SP. Z O.O.</span>
        <span>SYGN. ARCHIWUM: SP-KRK-74</span>
      </div>
    </footer>
  );
}
