import { Link } from 'react-router-dom';
import styles from './Logo.module.css';

// Logo: obrazek + nazwa, link do strony głównej
export default function Logo({ onClick }) {
  return (
    <Link to="/" className={styles.logo} onClick={onClick} aria-label="Szeptucha & Partnerzy – strona główna">
      {/* alt="" bo nazwę podaje aria-label linku */}
      <img src="/images/logo.png" alt="" className={styles.image} />

      <span className={styles.text}>
        <span className={styles.name}>Szeptucha &amp; Partnerzy</span>
        <span className={styles.region}>PODLASIE · KRAKÓW</span>
      </span>
    </Link>
  );
}
